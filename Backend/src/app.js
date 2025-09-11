import express from 'express';
import {nanoid} from 'nanoid';
import dotenv from 'dotenv';
import connectToMongo from './config/mongoconfig.js';
import ShortUrl from './model/shorturlmodel.js';
import appRouter from './routes/router.js';
import authRouter from './routes/authRouter.js';
import cors from "cors";
import { getUrlController } from './controller/urlcontroller.js';
import { attachUser } from './utility/attachUser.js';
import cookieParser from 'cookie-parser';

dotenv.config();
const app = express();
app.use(cors());
app.use(express.json());
app.use(express.urlencoded({extended: true}));
app.use(cookieParser())

app.use('/api/shorten',appRouter);
app.use('/api/auth',authRouter);
app.get('/:id',getUrlController);
// app.get('/:id', async (req, res) => {
//     const {id} = req.params;
//     // console.log(`Received request for short URL: ${id}`);
//     const url = await ShortUrl.findOne({shortUrl: id});
//     // console.log('Query Result:', url);
//     if (!url) {
//         return res.status(404).json({error: 'URL not found'});
//     }else{
//         return res.redirect(url.fullUrl);
//     }
// });


app.listen(3000, () => {
    console.log('Server is running on http://localhost:3000');
    connectToMongo();
});


