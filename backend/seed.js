require('dotenv').config();
const mongoose = require('mongoose');
const { Hub } = require('./models');
(async () => {
  await mongoose.connect(process.env.MONGO_URI);
  await Hub.deleteMany({});
  await Hub.insertMany([
    { name: 'Ahmedabad Central', city: 'Ahmedabad', pincode: '380001' },
    { name: 'Anand Hub', city: 'Anand', pincode: '388001' },
    { name: 'Surat Hub', city: 'Surat', pincode: '395003', isOperational: false }
  ]);
  console.log('Seeded 3 hubs');
  await mongoose.disconnect();
})();
