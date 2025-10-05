const axios = require('axios');

async function getGoldPrice() {
  try {
    // GoldAPI.io - Ücretsiz 100 request/month
    // Kayıt ol: https://www.goldapi.io/
    // API Key al ve .env dosyasına ekle
    
    const response = await axios.get('https://www.goldapi.io/api/XAU/USD', {
      headers: {
        'x-access-token': process.env.GOLD_API_KEY || 'goldapi-demo-key',
        'Content-Type': 'application/json'
      }
    });
    
    // Ons başına fiyatı gram başına çevir (1 troy ons = 31.1035 gram)
    const pricePerOunce = response.data.price;
    const goldPricePerGram = pricePerOunce / 31.1035;
    
    console.log('Gold price fetched:', goldPricePerGram.toFixed(2), 'USD/gram');
    
    return parseFloat(goldPricePerGram.toFixed(2));
  } catch (error) {
    console.error('Error fetching gold price:', error.message);
    
    // Alternatif API dene: MetalpriceAPI.com
    try {
      const altResponse = await axios.get('https://api.metalpriceapi.com/v1/latest', {
        params: {
          api_key: process.env.METAL_API_KEY || 'demo',
          base: 'USD',
          currencies: 'XAU'
        }
      });
      
      // XAU troy ons başına USD
      const pricePerOunce = 1 / altResponse.data.rates.XAU;
      const goldPricePerGram = pricePerOunce / 31.1035;
      
      console.log('Gold price from alternative API:', goldPricePerGram.toFixed(2), 'USD/gram');
      return parseFloat(goldPricePerGram.toFixed(2));
    } catch (altError) {
      console.error('Alternative API also failed:', altError.message);
      
      // Fallback: Güncel yaklaşık altın fiyatı (Ekim 2024)
      const fallbackPrice = 70; // USD per gram
      console.log('Using fallback gold price:', fallbackPrice, 'USD/gram');
      return fallbackPrice;
    }
  }
}

module.exports = { getGoldPrice };