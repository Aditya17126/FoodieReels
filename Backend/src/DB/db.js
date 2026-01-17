const mongoose = require('mongoose');

function connectionDB(){
   mongoose.connect(process.env.MONGODB_URI)
   .then(()=>{
    console.log('MongoDb Connected');
   })
   .catch((error)=>{
     console.log("MongoDB connection error :",error);
   })
}

module.exports = connectionDB;