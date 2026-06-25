import express from 'express';
import cors from 'cors';
import ConnectDB from './config/db.js';
import adminRouter from './routes/adminRoutes.js';

const app=express();
//Use Render assignement port
const PORT= process.env.PORT ||5000;
//connect to MongoDB
 ConnectDB();//Make sure  you st MoNGo_URI in Render Environment Variables
//Middleware
app.use(express.json());
app.use(cors({
    origin: '*'//Temporarily allow all origins

}));
app.use('/admin',adminRouter);
//Start Server
app.listen(PORT,() =>{
    console.log(`Server is running on port ${PORT}`);
});

