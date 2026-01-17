const foodModel      = require('../Models/food.models');
const likeModel      = require('../Models/likes.model');
const saveModel      = require('../Models/save.model');
const storageService = require('../Services/storage.service');
const {v4 : uuid}    = require("uuid"); 

const createFood = async (req, res) =>{
   
  console.log("Reque sfood partner ",req.foodPartner); // this is havin
  console.log("Request body",req.body);
  console.log("REquested file ",req.file);

  const fileUploadResult = await storageService.uploadFile(req.file.buffer,uuid());
   
  console.log(fileUploadResult);
 
  const foodItem = await foodModel.create({
    name        : req.body.name,
    video       : fileUploadResult.url,
    description : req.body.description,
    foodPartner : req.foodPartner._id
  })

  res.status(201).json({
    message  : "Food Item Created succesfully",
    food     :  foodItem
  });
}

 const getFoodItems = async (req, res) =>{
   const foodItems = await foodModel.find({});
   res.status(200).json({
    message : "food items fetched succesfully",
     foodItems
   })
 }
 
 const likeFood = async (req, res) =>{
    const { foodId } = req.body;
    const user       = req.user;
   
    const isAlreadyLiked = await likeModel.findOne({
      user : user._id,
      food : foodId
    })

     if(isAlreadyLiked){
        await likeModel.deleteOne({
          user : user._id,
          food : foodId
        });

        await foodModel.findByIdAndUpdate(foodId , {
          $inc : {
            likeCount : -1
          }
        })
       
        return res.status(200).json({
          message : "Food unliked succesfully"
        })
     }
     
    const like = await likeModel.create({
      user : req.user._id,
      food : foodId
    })
    
    await foodModel.findByIdAndUpdate(foodId ,{
      $inc :{
        likeCount : 1   
      }
    })

    res.status(201).json({
      message : "Food liked successfully",
      like
    })
 }
    
 const saveFoodItem = async (req ,res) =>{
    const { foodId } = req.body;
    const user       = req.user;

   const isAlreadySaved  = await saveModel.findOne({
    user : user._id,
    food : foodId
   })
    
   if(isAlreadySaved){
      await saveModel.deleteOne({
        user : user._id,
        food : foodId
      })

      await foodModel.findByIdAndUpdate(foodId , {
        $inc : {
          savesCount : -1
        }
      })  
     
      return res.status(200).json({
        message : "Food unsaved succesfully"
      })
   }
  
   const save = await saveModel.create({
    user : user._id,
    food : foodId
   })

   await foodModel.findByIdAndUpdate(foodId , {
    $inc : {
      savesCount : 1
    }
   })


    res.status(201).json({
    message : "Food saved successfully",
    save
   })   

 }
 
 const getsavedFoodItem = async (req,res) =>{
  const user = req.user;
  
   const savedFoods = await saveModel.find({user : user._id}).populate("food");
   
   console.log("Inside the getsaved food iteme backend" , savedFoods);

   if(!savedFoods || savedFoods.length === 0){
    return res.status(404).json({
      message : "No saved foods found "
    })
   }

   res.status(200).json({
    message : "Saved foods fetched succesfully",
    savedFoods
   })
}

module.exports = {
  createFood, 
  getFoodItems,
  likeFood,
  saveFoodItem,
  getsavedFoodItem
} 