const AppError = require("./AppError");

const Error = async (err, req, res, next) => {

    if (err instanceof AppError) {
        return res.status(err.statusCode).json({message: err.message})
    }

    res.status(500).json({message: "Internal Error", error: err.message})
}

module.exports = Error;