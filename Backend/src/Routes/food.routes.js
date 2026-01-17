const express         = require('express');
const router          = express.Router();
const foodController  = require("../Controllers/food.controller.js");
const authMiddleware  = require("../Middlewares/auth.middleware.js")
const multer          = require('multer') ;

const upload = multer({
  storage : multer.memoryStorage(),
})

//& POST /api/food/[protected]
router.post('/' ,
  authMiddleware.authFoodPartnerMiddleware, 
  upload.single("video"),
  foodController.createFood); 

//& GET /api/food [protected] ==>this is api used get all the videos of for user so that it can scroll
router.get('/' , 
  authMiddleware.authUserMiddleware , 
  foodController.getFoodItems);

router.post('/like' , 
  authMiddleware.authUserMiddleware , 
  foodController.likeFood)
 
router.post('/save' , 
  authMiddleware.authUserMiddleware,
  foodController.saveFoodItem
)

router.get('/save' , 
  authMiddleware.authUserMiddleware,
  foodController.getsavedFoodItem
)
module.exports = router;  