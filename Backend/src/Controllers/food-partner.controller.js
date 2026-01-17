const foodPartnerModel = require("../Models/foodpartner.model");
const foodModel = require("../Models/food.models");

const getFoodPartnerById = async (req,res) =>{
   
  const foodPartnerId = req.params.id;

  const foodPartner           = await foodPartnerModel.findById(foodPartnerId);
  const foodItemByFoodPartner = await foodModel.find({foodPartner : foodPartnerId});
  
  console.log("Inside the getFoodPArtnerBy ID " , foodItemByFoodPartner);

  if(!foodPartner){
    return res.status(400).json({
      message : "Food Partner not found"
    })
  }

  res.status(200).json({
    message : "Food Partner retrieved succesfully",
    foodPartner :{
      ...foodPartner.toObject(),
      foodItems : foodItemByFoodPartner
    }
  })
}

module.exports = {
  getFoodPartnerById
}