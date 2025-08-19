

 import { products } from "./constants/data.js";
 import Product from './model/product-schema.js';
 
 const defaultData = async () => {
   try {
     if (!products || products.length === 0) {
       throw new Error('❌ No product data to insert');
     }
 
     // ⚠️ Clear the existing products before inserting new ones
     await Product.deleteMany({});
     console.log('🗑️ Existing products deleted');
 
     await Product.insertMany(products);
     console.log('✅ Default products inserted successfully');
   } catch (error) {
     console.error('❌ Error while inserting default data:', error.message);
     
   }
 };
 



 export default defaultData;
 