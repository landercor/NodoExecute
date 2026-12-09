import { UserProfileRepositoryImpl } from '../infrastructure/persistence/repositories/UserProfileRepositoryImpl.js';
import { GetUserProfileCase } from '../use-case/GetUserProfileCase.js';
import { UpdateUserProfileCase } from '../use-case/UpdateUserProfileCase.js';

const userProfileRepository = new UserProfileRepositoryImpl();
const getUserProfileCase = new GetUserProfileCase(userProfileRepository);
const updateUserProfileCase = new UpdateUserProfileCase(userProfileRepository);

export const getProfile = async (req, res, next) => {
    try {
        const user = await getUserProfileCase.execute({ userId: req.user.userId });
        res.status(200).json({ message: 'Datos obtenidos correctamente', data: user });
    } catch (error) {
        next(error);
    }
};

export const updateProfile = async (req, res, next) => {
    try {
        const user = await updateUserProfileCase.execute(req.user.userId, req.validatedData);
        res.status(200).json({ message: 'Perfil actualizado correctamente', data: user });
    } catch (error) {
        next(error);
    }
};