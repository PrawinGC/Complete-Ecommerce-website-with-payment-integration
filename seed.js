const mongoose = require("mongoose");
const bcrypt = require("bcryptjs");
const User = require("./models/User");
const Product = require("./models/Product");

// MongoDB connection
const MONGODB_URI =
  process.env.MONGODB_URI ||
  "mongodb+srv://gcprawin:Prawin%401723@cluster1.v4t9ae1.mongodb.net/?retryWrites=true&w=majority&appName=Cluster1"
;

async function seedDatabase() {
  try {
    await mongoose.connect(MONGODB_URI);
    console.log("Connected to MongoDB");

    // await User.deleteMany({});
    // await Product.deleteMany({});
    console.log("Cleared existing data");

    // Create admin user
    const adminPassword = await bcrypt.hash("admin123", 10);
    const admin = new User({
      userName: "admin",
      email: "admin@example.com",
      password: adminPassword,
      role: "admin",
    });
    await admin.save();
    console.log("Admin user created");

    // Create sample products
    const products = [
      {
        image: "https://example.com/product1.jpg",
        title: "Wireless Headphones",
        description: "Premium wireless headphones with noise cancellation",
        category: "Electronics",
        brand: "Sony",
        price: 199.99,
        salePrice: 179.99,
        totalStock: 50,
        averageReview: 4.5,
      },
      {
        image: "https://example.com/product2.jpg",
        title: "Smart Watch",
        description: "Feature-packed smartwatch with health tracking",
        category: "Electronics",
        brand: "Apple",
        price: 299.99,
        salePrice: 279.99,
        totalStock: 30,
        averageReview: 4.8,
      },
      {
        image: "https://example.com/product3.jpg",
        title: "Laptop Bag",
        description: "Premium leather laptop bag with multiple compartments",
        category: "Accessories",
        brand: "Samsonite",
        price: 79.99,
        salePrice: 69.99,
        totalStock: 40,
        averageReview: 4.3,
      },
      {
        image: "https://example.com/product4.jpg",
        title: "Gaming Mouse",
        description: "High-performance gaming mouse with RGB lighting",
        category: "Electronics",
        brand: "Logitech",
        price: 49.99,
        salePrice: 44.99,
        totalStock: 60,
        averageReview: 4.7,
      },
      {
        image: "https://example.com/product5.jpg",
        title: "Smartphone",
        description: "Latest flagship smartphone with 5G",
        category: "Electronics",
        brand: "Samsung",
        price: 799.99,
        salePrice: 749.99,
        totalStock: 25,
        averageReview: 4.9,
      },
      {
        image: "https://example.com/product6.jpg",
        title: "Wireless Keyboard",
        description: "Bluetooth keyboard with long battery life",
        category: "Electronics",
        brand: "Microsoft",
        price: 69.99,
        salePrice: 59.99,
        totalStock: 45,
        averageReview: 4.6,
      },
      {
        image: "https://example.com/product7.jpg",
        title: "External Hard Drive",
        description: "2TB portable hard drive with USB 3.0",
        category: "Electronics",
        brand: "Seagate",
        price: 89.99,
        salePrice: 79.99,
        totalStock: 35,
        averageReview: 4.4,
      },
      {
        image: "https://example.com/product8.jpg",
        title: "Camera",
        description: "DSLR camera with 24MP sensor",
        category: "Electronics",
        brand: "Canon",
        price: 1299.99,
        salePrice: 1199.99,
        totalStock: 15,
        averageReview: 4.8,
      },
      {
        image: "https://example.com/product9.jpg",
        title: "Tablet",
        description: "10-inch tablet with 128GB storage",
        category: "Electronics",
        brand: "Google",
        price: 399.99,
        salePrice: 349.99,
        totalStock: 20,
        averageReview: 4.7,
      },
      {
        image: "https://example.com/product10.jpg",
        title: "Gaming Chair",
        description: "Ergonomic gaming chair with adjustable settings",
        category: "Furniture",
        brand: "DXRacer",
        price: 299.99,
        salePrice: 269.99,
        totalStock: 25,
        averageReview: 4.6,
      },
    ];

    // Create products
    const createdProducts = await Product.insertMany(products);
    console.log(`Created ${createdProducts.length} products`);

    console.log("Seeding completed successfully!");
  } catch (error) {
    console.error("Error seeding database:", error);
  } finally {
    mongoose.connection.close();
  }
}

seedDatabase();
