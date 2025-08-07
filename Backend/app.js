import express from "express";
const app = express();
import dotenv from "dotenv";
// dotenv.config();
import cookieParser from "cookie-parser";
import productRoutes from "./routes/products.js";
import { connectDatabase } from "./config/dbConnect.js";
import errorMiddleware from "./middlewares/error.js";
import authRoutes from "./routes/auth.js";

//handle Uncaught exceptions
process.on("uncaughtException" , (err)=>{
    console.log(`ERROR: ${err}`);
    console.log("Shutting down due to uncaught exception");
    process.exit(1);
});

dotenv.config({ path : "BackEnd/config/config.env"});
//connection to database
connectDatabase();

app.use(express.json());
app.use(cookieParser());


//import all routes
app.use("/api",productRoutes);
app.use("/api",authRoutes);

//using error middleware
app.use(errorMiddleware);

const server = app.listen(process.env.PORT , ()=>{
    console.log(`server started running on port : ${process.env.PORT} in ${process.env.NODE_ENV} mode.`);
})

//handle unhandle promise rejection
process.on("unhandledRejection" ,(err)=>{
    console.log(`ERROR: ${err}`);
    console.log("Shutting down server due to unhandled promise rejection");
    server.close(()=>{
        process.exit(1);
    });
});