//db se connect krne ka kaam
//connect express ka server and database
const mongoose = require("mongoose");
async function connectToDB() {
  try {
    await mongoose.connect(process.env.MONGO_URI);
    console.log("connected to database");
  } catch (err) {
    console.log(err);
  }
}
//agar kisi vajha se huaa server database se connect nhi hota hai to issliye humne try catch ka use kiya hai concerninng error ko display krane ke liye

module.exports = connectToDB;


//user kaise dikhega and login logout dikhega in models

