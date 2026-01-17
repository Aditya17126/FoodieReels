const ImageKit = require("imagekit");

const imagekit = new ImageKit({
  publicKey   : process.env.IMAGEKIT_PUBLIC_KEY,
  privateKey  : process.env.IMAGEKIT_PRIVATE_KEY,
  urlEndpoint : process.env.IMAGEKIT_URL_ENDPOINT, 
  })
  
const uploadFile = async (file , fileName) =>{
   console.log(file , " " , fileName);

   const result = await imagekit.upload({
     file     : file ,    //required  
     fileName : fileName  //required
   })
    console.log("iside uploadfile ", result);
   return result; // Return the URL of the uploaded file 
}

module.exports = {
  uploadFile
}