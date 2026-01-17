require('dotenv').config();
const app           = require('./src/app'); 
const connectionDB  = require('./src/DB/db.js');

connectionDB();

const PORT = 3000;
app.listen(PORT , () =>{
  console.log(`Server is running on port http://localhost:${PORT}/`);
})


