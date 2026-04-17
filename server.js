import express from 'express'
import dotenv from 'dotenv';
import mongoose from 'mongoose';
import router from './router/router.js';

const app = express()
app.use(express.json())
dotenv.config()
app.use("/auth", router)

async function start(){
    try{
        const PORT = process.env.PORT || 5000
        const db_URL = process.env.db_URL
        await mongoose.connect(db_URL)
        app.listen(5000, ()=>{
            console.log(`server start on http://localhost:${5000}`);
        })
    }
    catch(e){
        throw new Error(e)
    }
}
start()