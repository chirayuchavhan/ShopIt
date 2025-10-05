import mongoose from "mongoose";
import products from "./data.js";
import Product from "../models/product.js";

const seedProducts = async () =>{
    try {
        await mongoose.connect("mongodb+srv://chirayuchavhan10_db_user:lACq7liV8498LihV@shopit.pmnztfr.mongodb.net/ShopIt?retryWrites=true&w=majority&appName=ShopIt");
        // await Product.deleteMany();
        // console.log("Products are deleted");
        await Product.insertMany(products);
        console.log("Products are added");

        process.exit();
    }catch(error){
        console.log(error.message);
        process.exit();
    }
}

seedProducts();