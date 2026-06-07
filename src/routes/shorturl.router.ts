import express from 'express';
import { redirectshortenURL, shortenURL } from '../controllers/shorturl.controller';

const route = express.Router();

route.post("/createShortURL", shortenURL);
route.get("/:code", redirectshortenURL);

export default route;