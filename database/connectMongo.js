const mongoose = require("mongoose");

const connectDB = async ()=>{
    try{
        await mongoose.connect(process.env.MONGODB_URI);
        console.log("mongoDB connected SUCCESSFULLY!!");
    } catch(err){
        console.error (" An error occured while trying to connect to mongoDB", err);
        process.exit(1);
    }
};

module.exports = connectDB;