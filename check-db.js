import mongoose from 'mongoose';

await mongoose.connect('mongodb://localhost:27017/billing_system');

const collections = await mongoose.connection.db.listCollections().toArray();
console.log('All collections:', collections.map(c => c.name));

const sellers = await mongoose.connection.db.collection('sellers').find().toArray();
console.log('\nSellers count:', sellers.length);
if (sellers.length > 0) {
  console.log('Sellers:', JSON.stringify(sellers, null, 2));
}

const buyers = await mongoose.connection.db.collection('buyers').find().toArray();
console.log('\nBuyers count:', buyers.length);

await mongoose.connection.close();
