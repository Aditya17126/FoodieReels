const userModel = require("../Models/user.models.js");
const foodPartnerModel = require("../Models/foodpartner.model.js")
const  bcrypt   = require('bcrypt');
const jwt       = require('jsonwebtoken');


const registerUser = async (req, res) => {
  
  const {fullName , email , password } = req.body;
  const isUserAlreadyExisted = await userModel.findOne({email});

  if(isUserAlreadyExisted){
    return res.status(400).json({
      message : "User already existed",
    })
  }
  
  const hashedPassword = await bcrypt.hash(password , 10);
 
  const user = await userModel.create({
    fullName ,
     email , 
     password : hashedPassword
  })  

  const token = jwt.sign({
    id : user._id,
  },process.env.JWT_SECRET)

  res.cookie("token" , token)

  res.status(201).json({
    message : "User registered successfully",
    user :{
      _id      : user._id,
      email    : user.email,
      fullName : user.fullName
    }
  })
}

const loginUser = async (req, res) =>{
  
  const { email , password } = req.body;
  // console.log("Enteree user validation" , email ,password);
  
  const user = await userModel.findOne({email})


  if(!user){
    return res.status(400).json({
      message: "Invalid email or password"
    })
  }

  const isPasswordValid = await bcrypt.compare(password , user.password);

  if(!isPasswordValid){
    return res.status(400).json({
      message : "Invalid email or password"
    })
  }

  const token = jwt.sign({
    id : user._id,
  } , process.env.JWT_SECRET)

  res.cookie("token" , token);

  res.status(200).json({
    message : "User logged in successfully",
    user :{
      _id : user._id,
      email : user.email,
      fullName : user.fullName
    }
  })
}

const logoutUser = async (req ,res) =>{
  res.clearCookie('token');

  res.status(200).json({
    message: "User Logout succesfully"
  })
}

const registerFoodPartner = async (req,res) =>{
  const {name , email , password , contactName , phone , address} = req.body;

  const isAccountAlreadyExists = await foodPartnerModel.findOne({email})

  if(isAccountAlreadyExists){
    return res.status(400).json({
      message : "Food Partner account already exists"
    })
  }
   const hashedPassword = await bcrypt.hash(password , 10);
   const foodPartner    = await foodPartnerModel.create({
    name ,
    email,
    password : hashedPassword,
    phone,
    address,
    contactName
   }) 
   
   const token = jwt.sign({
    id: foodPartner._id,
   },process.env.JWT_SECRET)

   res.cookie("token" , token);
   
   res.status(201).json({
      message     : "Food Partner registered successfully",
      
      foodPartner : {
        _id         : foodPartner._id,
        email       : foodPartner.email,
        name        : foodPartner.name,
        address     : foodPartner.address,
        contactName : foodPartner.contactName,
        phone       : foodPartner.phone,

      }
   })
}

const loginFoodPartner = async (req,res) =>{
  const {email , password} = req.body;
  
  const foodPartner  = await foodPartnerModel.findOne({email});
  if(!foodPartner){
    return res.status(400).json({
      message: "Invalid email or password"
    })
  }

  const isPasswordValid = await bcrypt.compare(password , foodPartner.password );
  console.log(foodPartner.password , password);

  if(!isPasswordValid){
    return res.status(400).json({
      message : "Invalid password  or email"
    })
  }

  const token = jwt.sign({
    id : foodPartner._id,
  } , process.env.JWT_SECRET);
  
  
  res.cookie("token" , token);
  res.status(200).json({
    message : "Food Partner logged in successfully",
    foodPartner :{
      _id : foodPartner._id,
      email : foodPartner.email,
      fullName : foodPartner.name
    }
  })

}

const logoutFoodPartner = async (req,res) =>{
  res.clearCookie('token');

  res.status(200).json({
    message : "Food Partner logged out successfuly"
  })
}
module.exports = {
  registerUser,
  loginUser,
  logoutUser,
  registerFoodPartner,
  loginFoodPartner,
  logoutFoodPartner
}