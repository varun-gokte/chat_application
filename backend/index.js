import express from "express";
import { connectDB } from "./db.js";
import cors from "cors";
import { verifyJwt } from "./middleware/auth.js";
import http from 'http';

import authRouter from "./routes/authRoutes.js";
import chatRouter from "./routes/chatRoutes.js";
import usersRouter from "./routes/usersRoutes.js";
import messageRouter from "./routes/messageRoutes.js";
import { initSocket } from "./socket.js";

const app = express();
const port = 3000;

app.use (cors({
  origin: "*"// process.env.FRONTEND_URL
}))
app.use(express.json());

await connectDB();

app.post("/health", (req, res) => {
  res.status(200).json({ status: "ok" });
});

app.use("/api/user", authRouter)

app.use("/api/users", verifyJwt, usersRouter)

app.use("/api/chats", verifyJwt, chatRouter)

app.use("/api/messages", verifyJwt, messageRouter)

const server = http.createServer(app);

initSocket(server);

server.listen(port,'0.0.0.0',()=>console.log("Server is running"))