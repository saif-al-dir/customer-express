const express = require('express')
const router = express.Router()
const User = require("../models/customerSchema");
const userController = require("../controllers/userController");
const authController = require("../controllers/authControllers");

var { requireAuth } = require("../middleware/middleware")
var { checkIfUser } = require("../middleware/middleware")
const { check, validationResult } = require("express-validator");


router.get("*", checkIfUser)


// Level 2

router.get("/signout", authController.get_signout);


router.get("/login", authController.get_login);

router.get("/signup", authController.get_signup);

router.post("/signup",
    [
        check("email", "Please provide a valid email").isEmail(),
        check("password", "Password must be at least 8 characters with 1 upper case letter and 1 number").matches(/^(?=.*[a-z])(?=.*[A-Z])(?=.*[0-9])(?=.*[!@#\$%\^&\*])(?=.{8,})/),
    ], authController.post_signup);

router.post("/login", authController.post_login);

router.get("/", authController.get_welcome);


// Level 1
// GET Request
router.get('/home', requireAuth, userController.user_index_get);



router.get('/user/view.html', (req, res) => {
    res.render("user/view");
});

router.get('/edit/:id', requireAuth, userController.user_edit_get);

router.get("/view/:id", requireAuth, userController.user_view_get);



// DELETE request

router.delete("/edit/:id", userController.user_delete);

// Update data request

router.put("/edit/:id", userController.user_put);


// Search or query using POST request

router.post("/search", userController.user_search_post);










module.exports = router;