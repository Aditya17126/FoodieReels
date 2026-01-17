const express = require('express');
const authController = require("../Controllers/auth.controller");


const router = express.Router();
//* USER auth API
router.post('/user/register' , authController.registerUser);
router.post('/user/login'    , authController.loginUser);
router.get('/user/logout'    , authController.logoutUser);

//* FOOD PARTNER AUTH API
router.post('/food-partner/register' , authController.registerFoodPartner);
router.post('/food-partner/login'    , authController.loginFoodPartner);
router.get('/food-partner/logout'    , authController.logoutFoodPartner);

module.exports = router;
