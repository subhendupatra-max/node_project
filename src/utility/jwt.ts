import jwt from "jsonwebtoken";

export const generateAccessToken = (userId: string | number) => 
    jwt.sign({ userId }, process.env.JWT_SECRET!, { expiresIn: "15m" }); 
/**
 * Generates a refresh token for the given user ID.
 * The token is signed with the REFRESH_SECRET environment variable
 * and is valid for 7 days.
 * @param {string|number} userId The user ID to generate the token for.
 */
export const generateRefreshToken = (userId: string | number) => 
    jwt.sign({ userId }, process.env.REFRESH_SECRET!, { expiresIn: "7d" });
