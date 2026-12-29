import Category from "../models/Category.js";

class CategoryController {
  async CreateCategory(req, res) {
    try {
      const { name, slug } = req.body;

      if (!name) {
        return res.status(400).json({ message: "Название категории обязательно" });
      }

      const categorySlug = (slug || name)
        .toLowerCase()
        .trim()
        .replace(/\s+/g, "-");

      const existing = await Category.findOne({
        $or: [{ name }, { slug: categorySlug }]
      });

      if (existing) {
        return res
          .status(400)
          .json({ message: "Такая категория уже существует" });
      }

      const category = await Category.create({ name, slug: categorySlug });
      res.status(201).json(category);
    } catch (err) {
      res
        .status(500)
        .json({ message: "Ошибка при создании категории: " + err });
    }
  }

  async GetAll(req, res) {
    try {
      const categories = await Category.find();
      res.status(200).json(categories);
    } catch (err) {
      res
        .status(500)
        .json({ message: "Ошибка при получении категории: " + err });
    }
  }
}

export default new CategoryController();
