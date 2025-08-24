import express from "express";
import router from "./routers/currentMarketPrice.js";
import cors from "cors";
import dotenv from "dotenv";
dotenv.config();

const app = express();

const port = process.env.PORT || 5000;

app.use(express.json());
app.use(express.urlencoded({ extended: true }));
app.use(cors());

app.use("/api", router);

app.listen(port, () => console.log(`listening at port: ${port}`));
