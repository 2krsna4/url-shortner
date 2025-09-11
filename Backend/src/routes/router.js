import express from 'express';
import router from 'express-promise-router';
import {createShortUrl,getUrlController} from '../controller/urlcontroller.js';
import { attachUser } from '../utility/attachUser.js';

const appRouter = router();

//attachUser is middleware but not like authmiddleware: beacuse it will add req.user if authicated, if not it will do nothing, but authmiddleware if not authnicated it will not go to next() it stop at that

appRouter.post('/',attachUser, createShortUrl);
// appRouter.get('/:id',getUrlController);
//by above: to make the router to only handle post request reason: because we don't want the api/shorten for shortul



export default appRouter;

