import express from "express"
import path from "path"
import fileUpload from "express-fileupload"
import { fileURLToPath } from "url";

import connectDB from "./src/config/db.js"

import productRoutes from "./src/routes/productRoutes.js"
import userRoutes from "./src/routes/userRoutes.js"

const __filename = fileURLToPath(import.meta.url)
const __dirname  = path.dirname(__filename)

process.on("uncaughtException", e => console.log("CRASH:", e))
process.on("unhandledRejection", e => console.log("REJECT:", e))

const app = express()

connectDB()

app.use((req, res, next) => {
    console.log(req.method, req.url)
    next()
})

app.use(express.json())
app.use(fileUpload({}))
app.use(express.static(path.resolve(__dirname, "fronted")))
app.use('/uploads' , express.static(path.resolve(__dirname,"uploads")))

app.use("/api/product" , productRoutes)
app.use("/api/user" , userRoutes)

const PORT = 3000

app.listen(PORT, ()=>{
    console.log("Сервер успешно запущен на порту: " + PORT);
})


