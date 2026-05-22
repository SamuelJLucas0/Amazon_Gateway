import jwt from "jsonwebtoken";

const JWT_SECRET = process.env.JWT_SECRET ?? "local-secret";

export interface JwtPayLoad{
    userId: string;
    role: string
}

export const verifyAccessToken = (token: string): JwtPayLoad => {
    return jwt.verify(token, JWT_SECRET) as JwtPayLoad;
}