import express from "express";
import dbConnection  from "./database/dbConnection.js";
import jobRouter from "./routes/jobRoutes.js";
import userRouter from "./routes/userRoutes.js";
import applicationRouter from "./routes/applicationRoutes.js";
import { config } from "dotenv";
import cors from "cors";
import { errorMiddleware } from "./middlewares/error.js";
import cookieParser from "cookie-parser";


const app = express();
if (!process.env.VERCEL) config({ path: "./config/config.env" });


app.disable("x-powered-by");
if (process.env.FRONTEND_URL) app.use(cors({origin:process.env.FRONTEND_URL, credentials:true}));
app.use((req,res,next)=>{
  res.set("Cache-Control","no-store");
  if (process.env.VERCEL && req.headers.origin && req.headers.origin !== "https://" + req.headers.host)
    return res.status(403).json({message:"Origin not allowed."});
  next();
});
app.use(cookieParser());
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

app.use(async (req,res,next)=>{
  if (!process.env.JWT_SECRET_KEY || process.env.JWT_SECRET_KEY.length < 32 || !process.env.DB_URL)
    return res.status(503).json({message:"Server configuration incomplete."});
  try { await dbConnection(); }
  catch { return res.status(503).json({message:"Database temporarily unavailable."}); }
  next();
});
app.use("/api/v1/user", userRouter);
app.use("/api/v1/job", jobRouter);
app.use("/api/v1/application", applicationRouter);

app.use(errorMiddleware);
export default app;
