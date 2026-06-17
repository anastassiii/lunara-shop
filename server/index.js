import "dotenv/config";

import express from "express";
import cors from "cors";

import productsRouter from "./src/routes/products.routes.js";


const app = express();


app.use(cors());
app.use(express.json());


app.use(
 "/api/products",
 productsRouter
);


app.listen(3000,()=>{
 console.log(
 "Server running http://localhost:3000"
 );
});