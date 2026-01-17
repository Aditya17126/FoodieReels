const express               = require('express');
const foodPartnerController = require("../Controllers/food-partner.controller");
const authMiddleware        = require("../Middlewares/auth.middleware")

const router                = express.Router();

//& GET /api/food/food-partner/:id
router.get("/:id" , authMiddleware.authUserMiddleware , foodPartnerController.getFoodPartnerById)

module.exports = router;
  