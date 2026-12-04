
import jwt from "jsonwebtoken";
import env from "../config/env.js";
import Organization from "../models/Organization.js";

export const authMiddleware = async (req, res, next) => {
  try {
    const accessToken = req.cookies.accessToken;

    if (!accessToken) {
      const error = new Error("Missing access token");
      error.statusCode = 401;
      throw error;
    }

    const decoded = jwt.verify(accessToken, env.JWT_ACCESS_SECRET, {
      algorithms: ["HS256"],
      issuer: env.ISSUER,
    });

    const user = await Organization.findById(decoded.userId);

    if (!user) {
      const error = new Error("Organization not found");
      error.statusCode = 401;
      throw error;
    }

    req.user = user;

    return next();
  } catch (error) {
    console.error("Authentication error:", error.message);

    const statusCode =
      error.name === "TokenExpiredError" ||
      error.name === "JsonWebTokenError" ||
      error.name === "NotBeforeError"
        ? 401
        : error.statusCode || 500;

    return res.status(statusCode).json({
      success: false,
      message: error.message || "Authorization error",
    });
  }
};
