const express           = require('express')
const cookieParser      = require('cookie-parser');
const authRoutes        = require('./Routes/auth.routes'); 
const foodRoutes        = require("./Routes/food.routes.js");
const app               = express();
const cors              = require('cors');
const foodPartnerRoutes = require('./Routes/food-partner.routes.js')

app.use(cors({
  origin      : "http://localhost:5173",
  credentials : true 
}))
app.use(express.json()); //this is middleware
app.use(cookieParser()); // this will be used a middleware

app.get('/' ,(req, res)=>{
  res.send("Hello aditya Billionaire how are you")
})

app.use('/api/auth' , authRoutes);
app.use('/api/food' , foodRoutes);
app.use('/api/food-partner' , foodPartnerRoutes);
 
module.exports = app;