const Product = require("../models/product");

// Create Product
exports.createProduct = async (req, res) => {
  try {
    const { name, description, price, category, stock } = req.body;
    const images = req.files ? req.files.map((f) => f.path) : [];

    const product = await Product.create({
        name,
        description,
        price,
        category,
        stock,
        images,
        seller: req.body.seller,
    });

    res.status(201).json({ message: "Product created", data: product });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// Get All Products + Search + Filter
exports.getAllProducts = async (req, res) => {
  try {
    const { search, category, minPrice, maxPrice, page = 1, limit = 10 } = req.query;

    let filter = { isActive: true };

    if (search) {
        filter.$text = { $search: search };
    }

    if (category) {
        filter.category = category;
    }

    if (minPrice || maxPrice) {
        filter.price = {};
        if (minPrice) filter.price.$gte = Number(minPrice);
        if (maxPrice) filter.price.$lte = Number(maxPrice);
    }

    const skip = (page - 1) * limit;

    const products = await Product.find(filter)
        .populate("category", "name")
        // .populate("seller", "name email")
        .skip(skip)
        .limit(Number(limit))
        .sort({ createdAt: -1 });

    const total = await Product.countDocuments(filter);

    res.status(200).json({
      data: products,
      pagination: {
        total,
        page: Number(page),
        totalPages: Math.ceil(total / limit),
      },
    });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// Get Single Product
exports.getProductById = async (req, res) => {
  try {
    const product = await Product.findById(req.params.id)
      .populate("category", "name")
    //   .populate("seller", "name email");

    if (!product) return res.status(404).json({ message: "Product not found" });
    res.status(200).json({ data: product });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// Update Product
exports.updateProduct = async (req, res) => {
  try {
    const updates = { ...req.body };
    if (req.files && req.files.length > 0) {
        updates.images = req.files.map((f) => f.path);
    }

    const product = await Product.findByIdAndUpdate(req.params.id, updates, {
        new: true,
    });
    if (!product) return res.status(404).json({ message: "Product not found" });
    res.status(200).json({ message: "Product updated", data: product });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// Delete Product
exports.deleteProduct = async (req, res) => {
  try {
    const product = await Product.findByIdAndUpdate(
        req.params.id,
        { isActive: false },
        { new: true }
    );
    if (!product) return res.status(404).json({ message: "Product not found" });
    res.status(200).json({ message: "Product deleted" });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// Update Stock
exports.updateStock = async (req, res) => {
  try {
    const { stock } = req.body;
    const product = await Product.findByIdAndUpdate(
        req.params.id,
        { stock },
        { new: true }
    );
    if (!product) return res.status(404).json({ message: "Product not found" });
    res.status(200).json({ message: "Stock updated", data: product });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};