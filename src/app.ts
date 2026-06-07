import express from 'express';
import dotenv from 'dotenv';
import { connectMongo } from './config/mongo';
import cors from "cors";
import helmet from "helmet";
import morgan from "morgan";
import { shortenURL } from './controllers/shorturl.controller';
import route from './routes/shorturl.router';
dotenv.config();
async function start() {
    await connectMongo();
    const app = express();
    const PORT = process.env.port;
    
    app.use(express.json());
    app.use(express.urlencoded({ extended: true }));

    app.use(cors());
    app.use(helmet());
    app.use(morgan("dev"));

    app.get("/", async (req, res) => {
        return res.status(200).json({ message: "Server is running" });
    });

    app.use("/", route)

    app.listen(PORT, () => {
        console.log(`Server is running on port ${process.env.PORT}`);
    });
}

start();