const express = require("express");
const router = express.Router();

const {createOpt,signUp,login}  = require("../controllers/auth");

router.post("/create-otp",createOpt);
router.post("/signUp",signUp);
router.post("/login",login);



module.exports = router;