import jwt from "jsonwebtoken";
import env from "../config/env.js";
import crypto from "node:crypto";

const generateJWT = async (id) => {
  try {
    const accessToken = jwt.sign({ userId: id }, env.JWT_ACCESS_SECRET, {
      expiresIn: "1m",
      algorithm: "HS256",
      issuer: env.ISSUER,
      jwtid: crypto.randomUUID(),
    });
    const refreshToken = jwt.sign({ userId: id }, env.JWT_REFRESH_SECRET, {
      expiresIn: "7d",
      algorithm: "HS256",
      issuer: env.ISSUER,
      jwtid: crypto.randomUUID(),
    });
    return { accessToken, refreshToken };
  } catch (error) {
    console.error(error);
  }
};
export default generateJWT;
