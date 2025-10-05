const fs = require('fs');
const path = require('path');
const { getGoldPrice } = require('../services/goldPriceService');

// Load products from JSON
const productsPath = path.join(__dirname, '../data/products.json');
const productsData = JSON.parse(fs.readFileSync(productsPath, 'utf-8'));

// Get all products with calculated prices
async function getAllProducts(req, res) {
  try {
    const goldPrice = await getGoldPrice();
    
    // Query parameters for filtering
    const { minPrice, maxPrice, minPopularity, maxPopularity } = req.query;
    
    // Calculate price for each product
    let products = productsData.map(product => {
      const calculatedPrice = (product.popularityScore + 1) * product.weight * goldPrice;
      
      return {
        ...product,
        price: parseFloat(calculatedPrice.toFixed(2)),
        popularityOutOfFive: parseFloat(((product.popularityScore * 5).toFixed(1)))
      };
    });
    
    // Apply filters if provided
    if (minPrice) {
      products = products.filter(p => p.price >= parseFloat(minPrice));
    }
    if (maxPrice) {
      products = products.filter(p => p.price <= parseFloat(maxPrice));
    }
    if (minPopularity) {
      products = products.filter(p => p.popularityScore >= parseFloat(minPopularity));
    }
    if (maxPopularity) {
      products = products.filter(p => p.popularityScore <= parseFloat(maxPopularity));
    }
    
    res.json({
      success: true,
      goldPrice: goldPrice,
      count: products.length,
      products: products
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: 'Error fetching products',
      error: error.message
    });
  }
}

// Get single product by index
async function getProductById(req, res) {
  try {
    const { id } = req.params;
    const goldPrice = await getGoldPrice();
    
    const product = productsData[parseInt(id)];
    
    if (!product) {
      return res.status(404).json({
        success: false,
        message: 'Product not found'
      });
    }
    
    const calculatedPrice = (product.popularityScore + 1) * product.weight * goldPrice;
    
    res.json({
      success: true,
      product: {
        ...product,
        price: parseFloat(calculatedPrice.toFixed(2)),
        popularityOutOfFive: parseFloat(((product.popularityScore * 5).toFixed(1)))
      }
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: 'Error fetching product',
      error: error.message
    });
  }
}

module.exports = {
  getAllProducts,
  getProductById
};