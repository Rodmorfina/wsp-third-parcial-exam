import  type { Request, Response } from "express";
import { Category } from "../models";
import { CreateCategoryDTO } from "../dtos/Categories/CreateCategoryDto";
import { CategoryResponseDTO } from "../dtos/Categories/CategoryResponse";

export class CategoryController {
  public async getCategories(req:Request, res: Response) {
    try {
      const limit = Number(req.query.limit ?? 10);
      const page = Number(req.query.page ?? 1);

      //can't get here because the validators SHOULD stop that shit, but, whatever
      if (limit < 1) return res.status(400).json({message:'invalid limit'})
      if (page < 1) return res.status(400).json({message:'invalid page'})

      const offset = (page - 1) * limit;
      const categories = await Category.findAll({ limit, offset });
      const count = await Category.count();

      res.status(200).json({
        data: categories.map(c =>{CategoryResponseDTO.create(c)}),
        page,
        limit,
        count
      });
    }
    catch (error) {
      res.status(500).json({ message: "internal server error" });
    }
  }

  public async createCategory(req: Request, res: Response) {
    try {
      const {name, description} = req.body;

      //can't get here because the validators SHOULD stop that shit, but, whatever
      if (!name) return res.status(400).json({message: 'the name field is missing'})
      if (!description) return res.status(400).json({message: 'the description field is missing'})

      const dto = CreateCategoryDTO.create({name, description});

      const sameName = Category.findAll({
        where: {
            isActive: true,
            name: name
        }
      })
      if (sameName !== undefined){
        return res.status(409).json({ message: `field with name ${name} alredy exists`})
      }

      const category = await Category.create({...dto});

      res.status(201).json({ message: "category created", category });
    }
    catch (error) {
      res.status(500).json({ message: "internal server error" });
    }
  }
}
