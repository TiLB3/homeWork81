import express from "express";
import linksRouter from "./routers/links";
import mongoose from "mongoose";
import cors from "cors";

const app = express();
const port = 8000;

app.use(cors());
app.use(express.json());
app.use("/links", linksRouter)

const run = async () => {
  await mongoose.connect("mongodb://localhost/links");

  app.listen(port, () => {
    console.log(`App listening on port ${port}`);
  })

  process.on("exit", () => {
    mongoose.disconnect();
  })
}

run().catch(err => console.log(err));
