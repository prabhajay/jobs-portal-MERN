/*const mongoose=require('mongoose')
module.exports= ()=>{
    const {DB_USERNAME,
        DB_PASSWORD, 
        DB_NAME}=process.env
const uri= `mongodb://${DB_USERNAME}:${DB_PASSWORD}@ac-vweoecf-shard-00-00.z348xrw.mongodb.net:27017,ac-vweoecf-shard-00-01.z348xrw.mongodb.net:27017,ac-vweoecf-shard-00-02.z348xrw.mongodb.net:27017/${DB_NAME}?ssl=true&replicaSet=atlas-lenq00-shard-0&authSource=admin&appName=Cluster0`
//const uri=`mongodb+srv://${DB_USERNAME}:${DB_PASSWORD}@cluster0.z348xrw.mongodb.net/${DB_NAME}?appName=Cluster0`
mongoose.connect(uri).catch(err=>{
    console.error(err)})
}
mongoose.connection.on('open',()=>{
    console.log('Mongoose connected successfully')
})*/
// config/db.js
const mongoose = require("mongoose");

const connectDB = async () => {
  try {
    const { DB_USERNAME, DB_PASSWORD, DB_NAME } = process.env;
    const uri = `mongodb://admin:admin@ac-vweoecf-shard-00-00.z348xrw.mongodb.net:27017,ac-vweoecf-shard-00-01.z348xrw.mongodb.net:27017,ac-vweoecf-shard-00-02.z348xrw.mongodb.net:27017/${DB_NAME}?ssl=true&replicaSet=atlas-lenq00-shard-0&authSource=admin&appName=Cluster0`;

    await mongoose.connect(uri); // await ensures connection before routes start
    console.log("MongoDB connected successfully");
  } catch (err) {
    console.error("MongoDB connection failed:", err.message);
    process.exit(1);
  }
};

module.exports = connectDB;