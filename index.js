import express from 'express';
import mongoose from 'mongoose';
import dotenv from 'dotenv';
import postRouter from './Routes/postRouter.js'
import uploadsRouter from './Routes/uploadsRouter.js'
import authRouter from './Routes/authRouter.js'

dotenv.config();

const app = express();
const PORT = process.env.PORT || 5000;

app.use(express.json());
app.use('/api/uploads', express.static('./uploads'));
app.use('/api/posts', postRouter);
app.use('/api/uploads', uploadsRouter);
app.use('/api/auth', authRouter);


const start = async (req, res) => {
    await mongoose.connect(process.env.DB_URL).then( console.log("MongoDB is OK!") );
    app.listen(PORT, () => { console.log(`server started on port: ${PORT}`) });
}

start();