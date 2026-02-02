import { Request, Response } from "express";
import bcrypt from "bcrypt";
import { User } from "../user/user.model";
import { generateAccessToken, generateRefreshToken } from "../../utility/jwt";
import { successResponse, errorResponse } from "../../utility/response";
import { authResources } from "./auth.resource";

export const login = async (req: Request, res: Response) => {
  try {
    const { email, password, fcmToken } = req.body;

    const user = await User.findOne({ where: { email } });
    if (!user) {
      return errorResponse(res, "Invalid credentials", 401);
    }

    const isMatch = await bcrypt.compare(password, user.password);
    if (!isMatch) {
      return errorResponse(res, "Invalid credentials", 401);
    }

    const accessToken = generateAccessToken(user.id);
    const refreshToken = generateRefreshToken(user.id);

    await user.update({
      refresh_token: refreshToken,
      ...(fcmToken && { fcm_token: fcmToken }),
    });

    res.cookie("refreshToken", refreshToken, {
      httpOnly: true,
      secure: true,
      sameSite: "strict",
    });

    const authData = authResources(user, accessToken);
    return successResponse(res, authData, "Login successful", 200);
  } catch (error) {
    console.error(error);
    return errorResponse(res, "Login failed", 500);
  }
};

export const logout = async (req: Request, res: Response) => {
  try {
    res.clearCookie("refreshToken");
    return successResponse(res, null, "Logged out successfully");
  } catch (error) {
    console.error(error);
    return errorResponse(res, "Logout failed", 500);
  }
};
