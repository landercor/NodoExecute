import { JwtServices } from "../../../core/security/jwt.js";

export const authenticateToken = (req, res, next) => {
    const authHeader = req.headers['authorization'];
    const token = authHeader && authHeader.split(' ')[1];

    if (!token) {
        return res.status(401).json({ error: 'Token de acceso no proporcionado' });
    }
    try {
        const decoded = JwtServices.verifyToken(token);
        req.user = decoded;
        req.token = token;
        next();
    } catch (err) {
        return res.status(403).json({ error: "Token invalido o expirado" });
    }
};
