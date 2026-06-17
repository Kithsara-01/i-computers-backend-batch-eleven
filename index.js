import express from 'express';
import mongoose from 'mongoose';
import userRouter from './routers/userRouter.js';
import jwt from "jsonwebtoken"; 
import authenticate from './middlewares/authenticate.js';
import productRouter from './routers/productRouter.js';


const mongoDBURI = "mongodb+srv://admin:1234@cluster0.htojfrs.mongodb.net/?appName=Cluster0" ;
mongoose.connect(mongoDBURI).then(
    ()=>{
        console.log("MongoDB connected successfully.")
    }
) ;


const app = express();


app.use(express.json());  // middleware

app.use(authenticate);  // authentication middleware 



app.use("/users", userRouter); ///usrs kiyala http req awoth eka userRouter ekata yawanawa  // plug kirma
app.use("/products", productRouter) ;  // plug kirima


app.listen(3000, ()=>{
    console.log("Server is running on port 3000 successfully")
});