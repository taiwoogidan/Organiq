import jwt from "jsonwebtoken";
import env from "../config/env.js";
export const verifyJWT = async (data) => {
  try {
    const decoded = jwt.verify(data, env.JWT_REFRESH_SECRET, {
      algorithms: ["HS256"],
      issuer: env.ISSUER,
    });
    console.log(decoded);
    return decoded;
  } catch (error) {
    console.error(error.message);
    error.statusCode = 401;
    throw error;
  }
};
