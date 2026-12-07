import env from "../config/env.js";
import {
  refreshTokenService,
  signinService,
  signoutService,
  signupService,
} from "../services/organizationAuth.service.js";
import { generateRefreshToken } from "../utils/generateRefreshToken.js";

export const signup = async (req, res) => {
  try {
    const user = await signupService(req.body);
    // console.log(user);
    res.status(200).json({
      success: true,
      message: "Signup successful",
    });
  } catch (error) {
    console.error(error);
    res.status(error.statusCode || 500).json({
      success: false,
      message: error.message || "Internal server error",
    });
  }
  // throw error;
};

export const signin = async (req, res) => {
  try {
    const isProduction = env.NODE_ENV;
    const { accessToken, refreshToken, userId } = await signinService(req.body);
    res.cookie("accessToken", accessToken, {
      httpOnly: true,
      secure: true,
      sameSite: isProduction ? "none" : "lax",
      maxAge: 1 * 60 * 1000,
    });
    res.cookie("refreshToken", refreshToken, {
      httpOnly: true,
      secure: true,
      sameSite: isProduction ? "none" : "lax",
      maxAge: 7 * 24 * 15 * 60 * 1000,
    });
    const runRefreshToken = await generateRefreshToken(refreshToken, userId);
    console.log(userId);
    res.status(200).json({
      success: true,
      message: "Login successful",
    });
  } catch (error) {
    console.error(error);
    res.status(error.statusCode || 500).json({
      success: false,
      message: error.message || "Internal server error",
    });
  }
  // throw error;
};

export const refresh = async (req, res) => {
  try {
    const isProduction = env.NODE_ENV;
    console.log(req.cookies.refreshToken);
    const { newAccessToken, newRefreshToken, user } = await refreshTokenService(
      req.cookies.refreshToken,
    );
    console.log(user);
    console.log(user._id);
    const userId = user.user;
    console.log("This is refresh token route");
    res.cookie("accessToken", newAccessToken, {
      httpOnly: true,
      secure: true,
      sameSite: isProduction ? "none" : "lax",
      maxAge: 1 * 60 * 1000,
    });
    const runRefreshToken = await generateRefreshToken(newRefreshToken, userId);
    res.cookie("refreshToken", newRefreshToken, {
      httpOnly: true,
      secure: true,
      sameSite: isProduction ? "none" : "lax",
      maxAge: 7 * 24 * 60 * 60 * 1000,
    });
    await user.deleteOne();
    res.status(200).json({
      success: true,
      message: "new access and refresh token generated",
    });
  } catch (error) {
    console.error(error);
    res.status(error.statusCode || 500).json({
      success: false,
      message: error.message || "Internal server error",
    });
  }
};

export const signout = async (req, res) => {
  try {
    const getCookies = await signoutService(req.cookies);
    const cookieOptions = {
      httpOnly: true,
      secure: true,
      sameSite: "none",
      path: "/",
    };
    res.clearCookie("accessToken", cookieOptions);
    res.clearCookie("refreshToken", cookieOptions);
    res.status(200).json({
      success: true,
      message: "Logout successful",
    });
  } catch (error) {
    console.error(error);
  }
};
