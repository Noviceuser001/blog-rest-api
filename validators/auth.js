const {check} = require("express-validator");
const validateEmail = require("./validateEmail");
const mongoose = require("mongoose");
const signupValidator = [
    check("name").notEmpty().withMessage("Name is Required!"),

    check("email")
    .isEmail()
    .withMessage("Invalid Email")
    .notEmpty()
    .withMessage("Email is Required!"),
    
    check("password")
    .isLength({min: 6})
    .withMessage("Password should be 6 characters long")
    .notEmpty()
    .withMessage("Password is Required!")
]; 

const signinValidator = [
    check("email")
    .isEmail()
    .withMessage("Invalid Email")
    .notEmpty()
    .withMessage("Email is required"),
    
    check("password").notEmpty().withMessage("Password is required")

];

const emailValidator = [
    check("email")
    .isEmail()
    .withMessage("Invalid Email")
    .notEmpty()
    .withMessage("Email is required" )
];

const verifyUserValidator = [
    check("email")
    .isEmail()
    .withMessage("Invalid Email")
    .notEmpty()
    .withMessage("Email is required" ),
    check("code").notEmpty().withMessage("Code is Required!")
];

const recoverPasswordValidator = [
    check("email")
    .isEmail()
    .withMessage("Invalid Email")
    .notEmpty()
    .withMessage("Email is required" ),
    check("code").notEmpty().withMessage("Code is Required!"),

    check("password")
    .isLength({min: 6})
    .withMessage("Password should be 6 characters long")
    .notEmpty()
    .withMessage("Password is Required!"),
];

const changePasswordValidator = [
    check("oldPassword")
    .notEmpty()
    .withMessage("Old Password is required"),

    check("newPassword")
    .notEmpty()
    .withMessage("New Password is required")

];

const updateProfileValidator = [
    check("email").custom(async (email) => {
        if(email){
            const isValidEmail = validateEmail(email);
            if(!isValidEmail){
                throw "Invalid Email"
            }
        }
    }),

    check("profilePic").custom(async () => {
        if(profilePic && mongoose.Types.ObjectId.isValid(profilePic)){
            throw "Invalid Profile Picture";
        }
    })
]
module.exports = { signupValidator, signinValidator, emailValidator, verifyUserValidator, recoverPasswordValidator,changePasswordValidator,updateProfileValidator, }; 