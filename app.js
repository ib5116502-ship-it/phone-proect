import express from "express";
import path from "path";
import http from "http";
import { Server } from "socket.io";
import fileUpload from "express-fileupload";
import { fileURLToPath } from "url";

import connectDB from "./src/config/db.js";

import productRoutes from "./src/routes/productRoutes.js";
import userRoutes from "./src/routes/userRoutes.js";

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

process.on("uncaughtException", (e) => console.log("CRASH:", e));
process.on("unhandledRejection", (e) => console.log("REJECT:", e));

const app = express();
// обворачиваем express в HTTP
const server = http.createServer(app);
// тут настраиваем Socket
const io = new Server(server, {
  cors: { origin: "*" }, // тут разрешаем все взаимовсвязь с локалной разработкой
});
// тут передаем статические файлы из папки (например HTTP файлы)
app.use(express.static(path.join(__dirname, "public")));

io.on("connection", (socket) => {
  console.log("Подключился клиент", socket.id);

  
socket.on("Чат", (msg) => {
  console.log("Сообщение: ", msg);
  io.emit("Чат Сообщений", msg);
});

socket.on("disconnect", () => {
  console.log("Отключился клиент", socket.id);
});

});


connectDB();

app.use((req, res, next) => {
  console.log(req.method, req.url);
  next();
});

app.use(express.json());
app.use(fileUpload({}));
app.use(express.static(path.resolve(__dirname, "fronted")));
app.use("/uploads", express.static(path.resolve(__dirname, "uploads")));

app.use("/api/product", productRoutes);
app.use("/api/user", userRoutes);

const PORT = 3000;

server.listen(PORT, () => {
  console.log("Сервер успешно запущен на порту: " + PORT);
});
