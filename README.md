# Express TypeScript API Boilerplate

A reusable REST API starter with Express, TypeScript, MongoDB, JWT authentication, Zod validation, centralized errors, file uploads, email helpers, and a modular folder structure.

## Features

- Express 5 API with `/api/v1` routing
- MongoDB and Mongoose database setup
- User and auth module under `src/modules/usersAuth`
- JWT access and refresh tokens
- Local email/password auth with OTP verification and password reset
- Optional Google and Apple login support
- Zod request validation middleware
- Role-based auth middleware
- Global error handling and consistent API responses
- Multer and Cloudinary helpers for profile image upload
- Module generator script

## Folder Structure

```text
src/
  config/          Environment configuration
  database/        MongoDB connection
  helpers/         Error, email, and cloud helpers
  middleware/      Auth, validation, rate limit, uploads, not-found
  modules/
    usersAuth/     Auth and user feature module
  routes/          Central API router
  tempaletes/      Email and server templates
  types/           Express request type augmentation
  utils/           Shared utility functions
  app.ts           Express app setup
  server.ts        Server entry point
```

## Setup

```bash
npm install
cp .env.example .env
npm run dev
```

## Environment

Create `.env` from `.env.example` and fill in the values you need.

```env
NODE_ENV=development
PORT=5000
MONGO_URI=mongodb://127.0.0.1:27017/api-boilerplate
FRONTEND_URL=http://localhost:3000
ADMIN_EMAILS=admin@example.com

BCRYPT_SALT_ROUNDS=10
ACCESS_TOKEN_SECRET=change-me
ACCESS_TOKEN_EXPIRES=15m
REFRESH_TOKEN_SECRET=change-me-too
REFRESH_TOKEN_EXPIRES=7d
PASSWORD_RESET_TOKEN_SECRET=change-me-reset
PASSWORD_RESET_TOKEN_EXPIRE=10m

HOST_MAIL=
APP_PASSWORD=
APP_NAME=API Boilerplate

CLOUDINARY_CLOUD_NAME=
CLOUDINARY_API_KEY=
CLOUDINARY_API_SECRET=
CLOUDINARY_FOLDER=api-boilerplate

GOOGLE_CLIENT_ID=
GOOGLE_IOS_CLIENT_ID=
GOOGLE_ANDROID_CLIENT_ID=
APPLE_CLIENT_ID=

RATE_LIMIT_WINDOW=15m
RATE_LIMIT_MAX=100
RATE_LIMIT_DELAY=50
```

## Scripts

| Command | Description |
| --- | --- |
| `npm run dev` | Start development server |
| `npm run build` | Compile TypeScript to `dist/` |
| `npm run start` | Run compiled server |
| `npm run lint` | Type-check without emitting files |
| `npm run makemodule` | Generate a new module scaffold |

## Base Routes

- `GET /api/v1/ping`
- `POST /api/v1/auth/register-user`
- `POST /api/v1/auth/login`
- `POST /api/v1/auth/logout`
- `POST /api/v1/auth/verify-account`
- `POST /api/v1/auth/forget-password`
- `POST /api/v1/auth/verify-otp`
- `POST /api/v1/auth/reset-password/:token`
- `POST /api/v1/auth/generate-access-token`
- `GET /api/v1/user/get-my-profile`
- `PATCH /api/v1/user/update-user`
- `PATCH /api/v1/user/update-password`
