import { Request, Response } from "express";
import CustomError from "../../helpers/CustomError";
import ApiResponse from "../../utils/apiResponse";
import { asyncHandler } from "../../utils/asyncHandler";
import { userService } from "./user.service";

export const getalluser = asyncHandler(async (req, res) => {
  const { users, meta } = await userService.getAllUsers(req);
  ApiResponse.sendSuccess(res, 200, "Users fetched successfully", users, meta);
});

export const getSingleUser = asyncHandler(async (req, res) => {
  const { userId } = req.params as { userId: string };
  const user = await userService.getUser(userId);
  ApiResponse.sendSuccess(res, 200, "User fetched successfully", user);
});

export const getmyprofile = asyncHandler(async (req, res) => {
  const user = await userService.getMyProfile(req);
  ApiResponse.sendSuccess(res, 200, "Profile fetched successfully", user);
});

export const updateUser = asyncHandler(async (req: Request, res: Response) => {
  const result = await userService.updateUser(req);
  ApiResponse.sendSuccess(res, 200, "User updated successfully", {
    email: result.email,
    firstName: result.firstName,
    lastName: result.lastName,
    phone: result.phone,
    address: result.address,
    company: result.company,
    location: result.location,
    profileImage: result.profileImage,
  });
});

export const updateStatus = asyncHandler(async (req: Request, res: Response) => {
  const result = await userService.updateStatus(req);
  ApiResponse.sendSuccess(res, 200, "User status updated successfully", result);
});

export const updateUserByAdmin = asyncHandler(
  async (req: Request, res: Response) => {
    const result = await userService.updateUserByAdmin(req);
    ApiResponse.sendSuccess(res, 200, "User updated successfully", result);
  },
);

export const updatePassword = asyncHandler(
  async (req: Request, res: Response) => {
    if (!req.user?.email) throw new CustomError(401, "Unauthorized");
    await userService.updatePassword(req);
    ApiResponse.sendSuccess(res, 200, "Password changed successfully");
  },
);
