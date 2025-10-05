import express from "express";
const app = express();
import dotenv from "dotenv";
// dotenv.config();
import cookieParser from "cookie-parser";
import productRoutes from "./routes/products.js";
import { connectDatabase } from "./config/dbConnect.js";
import errorMiddleware from "./middlewares/error.js";
import authRoutes from "./routes/auth.js";
import orderRoutes from "./routes/order.js";
import paymentRoutes from "./routes/payment.js";

//handle Uncaught exceptions
process.on("uncaughtException" , (err)=>{
    console.log(`ERROR: ${err}`);
    console.log("Shutting down due to uncaught exception");
    process.exit(1);
});

dotenv.config({ path : "BackEnd/config/config.env"});
//connection to database
connectDatabase();
app.set("query parser", "extended");

app.use(express.json({
    limit:"10mb",
    verify : (req, res, buf) => {
        req.rawBody = buf.toString();
    }
}));
app.use(cookieParser());


//import all routes
app.use("/api",productRoutes);
app.use("/api",authRoutes);
app.use("/api",orderRoutes);
app.use("/api",paymentRoutes);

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