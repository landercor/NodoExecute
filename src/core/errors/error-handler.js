/**rutas inexistentes
 * @param {string} message
 * @param {number} statusCode
 * @param {string} method
 * @param {string} path
 */


export const notFoundHandler = (req, res, next) => {

    const error = new Error(
        ` Ruta no encontrada: ${req.method} ${req.originalUrl}`
    );
    error.status = 404;

    next(error);
}

export function errorHandler(err, req, res, next) {

    const pgCode = err.parent?.code || err.origingal?.code;

    if (pgCode === '23505') {
        return res.status(409).json({
            success: false, status: 409, message: 'El registro ya existe(conflicto de unicidad)'
        });
    }
    if (pgCode === '23503') {
        return res.status(400).json({
            success: false, status: 400, message: 'Referencia inválida: el registro relacionado no existe'
        });
    }
    if (pgCode === '23514') {
        return res.status(400).json({ success: false, status: 400, message: 'Los datos no cumplen las restricciones de validación' });
    }

    const statusCode = err.statusCode || err.status || 500;

    console.error('[SEG-01]: [ERROR handler] ', err);
    res.status(statusCode).json({
        success: false,
        status: statusCode,
        method: req.method,
        path: req.originalUrl,
        message:
            statusCode >= 500
                ? 'Error de servidor interno'
                : err.message
    });
}
