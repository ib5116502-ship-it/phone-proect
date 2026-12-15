import { Router } from "express";

import ProductController from "../controllers/ProductController.js";
import auth from "../middleware/auth.js";

const productRouter = Router();
productRouter.post("/courses" , ProductController.CreateProduct)
productRouter.get("/courses", ProductController.GetAll)
productRouter.get("/courses/:id", ProductController.GetAll)
productRouter.delete("/courses/:id", ProductController.Delete)
productRouter.patch("/courses/:id", ProductController.editProduct)


export default productRouter;
 


