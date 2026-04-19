const errorHandler = (err, req, res, next) => {
    let statusCode = err.statusCode || 500;
    let message = err.message || 'Server Error';

    console.error(`Error Type: ${err.name}`);

    if (err.name === 'CastError') {
        message = 'Resource not found: Invalid ID format';
        statusCode = 404;
    }

    if (err.code === 11000) {
        message = 'Duplicate field value entered: Please use another value';
        statusCode = 400;
    }

    if (err.name === 'ValidationError') {
        message = Object.values(err.errors).map(val => val.message).join(', ');
        statusCode = 400;
    }

    res.status(statusCode).json({
        success: false,
        error: message
    });
};

module.exports = errorHandler;