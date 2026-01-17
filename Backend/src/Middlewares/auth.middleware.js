const foodPartnerModel = require('../Models/foodpartner.model.js')
const jwt              = require("jsonwebtoken");
const userModel        = require("../Models/user.models.js")

const authFoodPartnerMiddleware = async (req , res , next) =>{
   const token = req.cookies.token;

   if(!token){
      return res.status(401).json({
        message : "Please login first",
      })
    }
   try {
     const decoded     = jwt.verify(token , process.env.JWT_SECRET);
     const foodPartner = await foodPartnerModel.findById(decoded.id);
     req.foodPartner   = foodPartner
     next()

   } catch (error) {
      return res.status(401).json({
         message : "Invalid Token"
      })
   }
}

const authUserMiddleware = async (req, res ,next) =>{
  const token = req.cookies.token;
  if(!token){
    return res.status(401).json({
      message : "Please login first"
    })
  }
  try {
    const decoded = jwt.verify(token , process.env.JWT_SECRET);
    const user    = await userModel.findById(decoded.id);
    req.user      = user;

    next();
  } catch (error) {
     return res.status(401).json({
         message : "Invalid Token"
      })
  }
}
  
module.exports = {
   authFoodPartnerMiddleware,
   authUserMiddleware,
}
