const jwt = require("jsonwebtoken");
const {jwtSecret} = require("../config/keys")

const isAuth = async (req, res, next) => {
    try {
        const authorization = req.headers.authorization 
        ? req.headers.authorization.split(" ")
        : [];
        const token = authorization.length > 1 ? authorization[1] : null;

        if(token){
            const payload = jwt.verify(token, jwtSecret);

            if(payload){
                req.user = {
                    _id: payload._id,
                    name: payload.name,
                    email: payload.email,
                    role: payload.role
                }
                next()
            }else{
                const error = new Error("Unauthorized");
                error.statusCode = 401;
                throw error;
            }
        }else{
            const error = new Error("Token is required");
            error.statusCode = 400;
            throw error;
        }
    } catch (error) {
        next(error);
    }
};

module.exports = isAuth;