import { Request } from "express";
import { ParsedQs } from "qs";
import CustomError from "../../helpers/CustomError";
import { deleteCloudinary, uploadCloudinary } from "../../helpers/cloudinary";
import { paginationHelper } from "../../utils/pagination";
import { status, UpdateUserPayload } from "./user.interface";
import { userModel } from "./user.models";

const selectSafeUserFields =
  "-password -refreshToken -__v -verificationOtp -verificationOtpExpire -resetPassword -rememberMe";

const queryString = (
  value: string | ParsedQs | (string | ParsedQs)[] | undefined,
): string | undefined => (typeof value === "string" ? value : undefined);

export const userService = {
  async getAllUsers(req: Request) {
    const {
      role: roleParam,
      status: statusParam,
      search,
      from,
      to,
      sort,
      sortBy,
      page: pageParam,
      limit: limitParam,
    } = req.query;

    const { page, limit, skip } = paginationHelper(
      queryString(pageParam),
      queryString(limitParam),
    );
    const filter: Record<string, unknown> = {};

    if (typeof roleParam === "string" && roleParam !== "all") {
      filter.role = roleParam;
    }

    if (typeof statusParam === "string" && statusParam !== "all") {
      if (!Object.values(status).includes(statusParam as status)) {
        throw new CustomError(400, "Invalid status");
      }
      filter.status = statusParam;
    }

    if (typeof search === "string" && search.trim()) {
      filter.$or = [
        { firstName: { $regex: search, $options: "i" } },
        { lastName: { $regex: search, $options: "i" } },
        { email: { $regex: search, $options: "i" } },
      ];
    }

    if (from || to) {
      filter.createdAt = {};
      if (typeof from === "string") {
        (filter.createdAt as Record<string, Date>).$gte = new Date(from);
      }
      if (typeof to === "string") {
        const toDate = new Date(to);
        toDate.setHours(23, 59, 59, 999);
        (filter.createdAt as Record<string, Date>).$lte = toDate;
      }
    }

    const sortFields: Record<string, string> = {
      name: "firstName",
      email: "email",
      date: "createdAt",
      role: "role",
      status: "status",
    };
    const sortByValue = typeof sortBy === "string" ? sortBy : "date";
    const sortField = sortFields[sortByValue.toLowerCase()] ?? "createdAt";
    const sortOrder = sort === "ascending" ? 1 : -1;

    const [users, totalUsers] = await Promise.all([
      userModel
        .find(filter)
        .sort({ [sortField]: sortOrder })
        .skip(skip)
        .limit(limit)
        .select(selectSafeUserFields),
      userModel.countDocuments(filter),
    ]);

    return {
      users,
      meta: {
        page,
        limit,
        totalPages: Math.ceil(totalUsers / limit),
        total: totalUsers,
      },
    };
  },

  async getUser(userId: string) {
    const user = await userModel.findById(userId).select(selectSafeUserFields);
    if (!user) throw new CustomError(404, "User not found");
    return user;
  },

  async getMyProfile(req: Request) {
    const email = req.user?.email;
    if (!email) throw new CustomError(401, "Unauthorized");

    const user = await userModel.findOne({ email }).select(selectSafeUserFields);
    if (!user) throw new CustomError(404, "User not found");
    return user;
  },

  async updateUser(req: Request) {
    const { latitude, longitude, locationAddress, ...data } =
      req.body as UpdateUserPayload;
    const email = req.user?.email;
    const image = req.file as Express.Multer.File | undefined;

    if (!email) throw new CustomError(401, "Unauthorized");

    const updateData: Record<string, unknown> = { ...data };
    if (latitude !== undefined && longitude !== undefined) {
      updateData.location = {
        type: "Point",
        coordinates: [longitude, latitude],
        ...(locationAddress !== undefined ? { address: locationAddress } : {}),
      };
    } else if (locationAddress !== undefined) {
      updateData["location.address"] = locationAddress;
    }

    const user = await userModel.findOneAndUpdate(
      { email },
      { $set: updateData },
      { returnDocument: "after", runValidators: true },
    );
    if (!user) throw new CustomError(404, "User not found");

    if (image) {
      if (user.profileImage?.public_id) {
        await deleteCloudinary(user.profileImage.public_id);
      }
      user.profileImage = await uploadCloudinary(image.path);
      await user.save();
    }

    return user;
  },

  async updateStatus(req: Request) {
    const { userId } = req.params as { userId: string };
    const { status: newStatus } = req.body as { status: status };

    const user = await userModel
      .findByIdAndUpdate(
        userId,
        { status: newStatus },
        { returnDocument: "after", runValidators: true },
      )
      .select(selectSafeUserFields);

    if (!user) throw new CustomError(404, "User not found");
    return user;
  },

  async updateUserByAdmin(req: Request) {
    const { userId } = req.params;
    const user = await userModel
      .findByIdAndUpdate(
        userId,
        { $set: req.body },
        { returnDocument: "after", runValidators: true },
      )
      .select(selectSafeUserFields);

    if (!user) throw new CustomError(404, "User not found");
    return user;
  },

  async updatePassword(req: Request) {
    const email = req.user?.email;
    const { currentPassword, newPassword } = req.body as {
      currentPassword: string;
      newPassword: string;
    };

    if (!email) throw new CustomError(401, "Unauthorized");

    const user = await userModel.findOne({ email }).select("+password");
    if (!user) throw new CustomError(404, "User not found");

    await user.updatePassword(currentPassword, newPassword);
    await user.save();

    return true;
  },
};
