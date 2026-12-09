/**
 * Controlador de autenticación (capa de presentación).
 * Recibe req/res, llama a los casos de uso y devuelve respuestas HTTP.
 */
import { RegisterUserUseCase } from '../../application/use-cases/RegisterUserUseCase.js';
import { LoginUserUseCase } from '../../application/use-cases/LoginUserUseCase.js';
import { UserRepositoryImpl } from '../../infrastructure/persistence/repositories/UserRepositoryImpl.js';
import { JwtServices } from '../../../../core/security/jwt.js';

const userRepository = new UserRepositoryImpl();
const registerUserUseCase = new RegisterUserUseCase({ userRepository });
const loginUserUseCase = new LoginUserUseCase({ userRepository });

export const register = async (req, res, next) => {
    console.log('[SYS-001]: [AUTH]: ', 'Registrando usuario');
    try {
        const user = await registerUserUseCase.execute(req.body);
        const token = JwtServices.sign({ userId: user.id, email: user.email, role: user.role });
        res.status(201).json({ message: 'Usuario registrado con éxito', token, user });
    } catch (error) {
        next(error);
    }
};

export const login = async (req, res, next) => {
    try {
        const user = await loginUserUseCase.execute(req.body);
        const token = JwtServices.sign({ userId: user.id, email: user.email, role: user.role });
        res.status(200).json({ message: 'Sesión iniciada con éxito', token, user });
    } catch (error) {
        next(error);
    }
};

export const logout = (req, res) => {
    console.log('[SYS-001]: [AUTH]: ', 'Cerrando sesión');
    const authHeader = req.headers['authorization'];
    const token = authHeader && authHeader.split(' ')[1];
    if (token) {
        JwtServices.revokeToken(token);
    }
    req.session.destroy((err) => {
        if (err) {
            return res.status(500).json({ error: 'Error al cerrar sesión' });
        }
        res.clearCookie('connect.sid', {
            path: '/',
            httpOnly: true,
            secure: process.env.NODE_ENV === 'production',
            sameSite: 'lax',
        });
        res.status(200).json({ message: 'Sesión cerrada con éxito' });
    });
};

export const profile = (req, res) => {
    res.status(200).json({ user: req.user });
};
