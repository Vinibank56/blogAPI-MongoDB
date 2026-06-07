require("dotenv").config();
const express = require("express");
const cors = require("cors");
const connectDB = require("./database/connectMongo.js");
const requestLogger = require("./middlewares/logger.js");
const errorHandler = require("./middlewares/errorHandler.js");
const articleRoute = require("./routes/article.routes.js");



const app = express();
const PORT = process.env.PORT || 5000;
connectDB();

app.use(express.json());
app.use(cors("*"));

app.use(requestLogger);

app.use("/api", articleRoute);

app.use(errorHandler);

app.listen(PORT, ()=>{
    console.log(`server is started and running on PORT ${PORT}`);
});