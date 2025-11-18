const isAdmin = (req, res, next) => {
    try {
        if(req.user && (req.user.role === 1 || req.user.role === 2)){
            next()
        }else{
            const error = new Error("Permission Denied");
            error.statusCode = 403;
            throw error;
        }
    } catch (error) {
        next(error)
    }
}
module.exports = isAdmin;