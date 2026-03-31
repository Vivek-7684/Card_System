class AppError extends Error {

    statusCode:number;
    success:boolean;

    constructor(statusCode:number, message:string) {
        super(message);
        this.statusCode = statusCode;
        this.success = false;

        Error.captureStackTrace(this, this.constructor); //pass error instance and hide AppError
    }
}

module.exports = AppError;