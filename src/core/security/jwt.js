import jwt from "jsonwebtoken";
import Config from "../../config/Config.js";

const JWT_SECRET = Config.JWT_SECRET;
const JWT_EXPIRATION = Config.JWT_EXPIRATION;

const revokedTokens = new Set();

export class JwtServices {
    static sign(payload) {
        return jwt.sign(payload, JWT_SECRET, { expiresIn: JWT_EXPIRATION });
    }

    static verifyToken(token) {
        if (revokedTokens.has(token)) {
            throw new Error("Token revocado");
        }
        try {
            return jwt.verify(token, JWT_SECRET);
        } catch (error) {
            throw new Error(error.message);
        }
    }

    static revokeToken(token) {
        revokedTokens.add(token);
    }

    static isRevoked(token) {
        return revokedTokens.has(token);
    }
}
