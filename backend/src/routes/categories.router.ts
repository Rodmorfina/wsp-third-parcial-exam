import { Router } from "express";
import { CategoryController } from "../controllers/Categories.controller.ts";
import { paginationValidator } from "../validators/pagination.ts";
import { createCategoryValidator, categoryIdValidator } from "../validators/category.ts";
import { validate } from "../middlewares/validateData.ts";


export class CategoryRoutes {
    static get router(): Router {
        const router = Router();
        const categoryController = new CategoryController();

        router.get('/', paginationValidator, validate, categoryController.getCategories);
        router.post('/', createCategoryValidator, validate, categoryController.createCategory);

        return router;
    }
}