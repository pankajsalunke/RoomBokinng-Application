import express from "express";
import cors from "cors";
import cookieParser from "cookie-parser";

const app = express();

app.use(express.json({limit: "16kb"}));
app.use(express.urlencoded({extended: true, limit: "16kb"}));
app.use(cookieParser());

app.use(
  cors({
    origin: "http://localhost:5173",
    credentials: true,
    methods: ["GET", "POST", "PUT", "PATCH", "DELETE"],
  }),
);

import authRouter from "./src/routes/userRoutes/userAuth.Routes.js";
import userRouter from "./src/routes//userRoutes/userDashboard.Routes.js";
import roomOpRouter from "./src/routes/userRoutes/room-op.routes.js";
import requestOpRouter from "./src/routes/userRoutes/room-request.routes.js";

import adminRouter from "./src/routes/adminRoutes/admin_routes.js";
import adminopRouter from "./src/routes/adminRoutes/admin-user-op.routes.js";
import adminDashRouter from "./src/routes/adminRoutes/admin-dash.routes.js"


app.use("/api/auth", authRouter);
app.use("/api/admin", adminRouter);

app.use("/api/user", userRouter);
app.use("/api/room", roomOpRouter);
app.use("/api/requests", requestOpRouter);

app.use("/api/admin", adminopRouter);
app.use("/api/admin",adminDashRouter)

export {app};
