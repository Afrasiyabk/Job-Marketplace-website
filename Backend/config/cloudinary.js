import { v2 as cloudinary } from 'cloudinary';

// Replace these with your actual Cloudinary credentials
cloudinary.config({
  cloud_name: "daup4dsyd",  // Replace with your cloud name
  api_key: "722928634483162",     // Replace with your actual API key
  api_secret: "OwVNXIyfvkD7L5Pcs6p1QFrWOgo"   // Replace with your actual API secret
});

console.log('Cloudinary configured with:', {
  cloud_name: cloudinary.config().cloud_name,
  api_key: cloudinary.config().api_key ? '***' + cloudinary.config().api_key.slice(-4) : 'MISSING'
});

export default cloudinary;