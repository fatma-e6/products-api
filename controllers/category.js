const Category = require("../models/category");

// Create Category
exports.createCategory = async (req, res) => {
  try {
const { name, description } = req.body;
const image = req.file ? req.file.path : null;

    const existing = await Category.findOne({ name });
    if (existing) {
        return res.status(400).json({ message: "Category already exists" });
    }

    const category = await Category.create({ name, description, image });
    res.status(201).json({ message: "Category created", data: category });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// Get All Categories
exports.getAllCategories = async (req, res) => {
  try {
    const categories = await Category.find({ isActive: true });
    res.status(200).json({ data: categories });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// Get Single Category
exports.getCategoryById = async (req, res) => {
  try {
    const category = await Category.findById(req.params.id);
    if (!category) return res.status(404).json({ message: "Category not found" });
    res.status(200).json({ data: category });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// Update Category
exports.updateCategory = async (req, res) => {
  try {
    const updates = { ...req.body };
    if (req.file) updates.image = req.file.path;

    const category = await Category.findByIdAndUpdate(req.params.id, updates, {
        new: true,
    });
    if (!category) return res.status(404).json({ message: "Category not found" });
    res.status(200).json({ message: "Category updated", data: category });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// Delete Category
exports.deleteCategory = async (req, res) => {
  try {
    const category = await Category.findByIdAndUpdate(
        req.params.id,
        { isActive: false },
        { new: true }
    );
    if (!category) return res.status(404).json({ message: "Category not found" });
    res.status(200).json({ message: "Category deleted" });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};