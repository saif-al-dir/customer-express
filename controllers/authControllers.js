const AuthUser = require("../models/authUser");
const bcrypt = require("bcrypt");
var jwt = require("jsonwebtoken");
const { check, validationResult } = require("express-validator");




const get_welcome = (req, res) => {
    res.render("welcome");

}

const get_signout = (req, res) => {
    res.cookie("jwt", "", { maxAge: 1 });
    res.redirect("/")
}

const get_login = (req, res) => {
    res.render("auth/login");
}

const get_signup = (req, res) => {
    res.render("auth/signup");
}


const post_signup = async (req, res) => {
    try {
        // check validation (email and password)
        const objError = validationResult(req);
        if (objError.errors.length > 0) {
            return res.json({ arrValidationError: objError.errors }); // console.log("invalid Email or invalid Password");
        }

        // check if the email exists in DB
        const isCurrntEmail = await AuthUser.findOne({ email: req.body.email })
        if (isCurrntEmail) {
            return res.json({ existEmail: objError.errors }); // console.log("Email already exist");
        }

        // if validation above is OK, then create newUser & login
        const newUser = await AuthUser.create(req.body);
        var token = jwt.sign({ id: newUser._id }, process.env.JWT_SECRET_KEY);
        res.cookie("jwt", token, { httpOnly: true, maxAge: 86400000 });
        // with res.json we dont use res.redirect or res.render
        // we use instead res.json({ id: newUser._id })
        res.json({ id: newUser._id })

    } catch (error) {
        console.log(error);
    }
}


const post_login = async (req, res) => {
    try {
        const loginUser = await AuthUser.findOne({ email: req.body.email });
        if (loginUser == null) {
            res.json({ notFoundEmail: "Please write a correct email, or try to sign up" })
        } else {
            const match = await bcrypt.compare(req.body.password, loginUser.password);
            if (match) {
                console.log("correct email & password");

                var token = jwt.sign({ id: loginUser._id }, process.env.JWT_SECRET_KEY);
                res.cookie("jwt", token, { httpOnly: true, maxAge: 86400000 });
                res.json({ id: loginUser.id })

            } else {
                res.json({ passwordError: `incorrect password for ${req.body.email}` })
            }
        }
    } catch (error) {
        console.log(error);
    }
}

module.exports = {
    get_signout,
    get_login,
    get_signup,
    post_signup,
    post_login,
    get_welcome

}