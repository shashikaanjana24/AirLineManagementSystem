
//import { request, response } from 'express';
// import Product from '../model/product-schema.js';



// export const getProducts =  async(request, response) => {
//     try{
//       // const product = await Product.find({ id : ' product1'});
//       const product = await Product.find({ id: 'product1' });

//        //response.statuse(200).jason(product)
//        response.status(200).json(product);





//     } catch (error){
//        // response.status(500).jason({message: error.message});
//        response.status(500).json({ message: error.message });



//     }

// }

// export const getProductById = async(request, response)=> {

//     try{
//         const id = request.params.id;
//         const product = await Product.findOne({ 'id': id })

//         response.status(200).jason(product);

//     }catch(error){
//         //response.status(500).jason({message:  error.message})
//         response.status(500).json({ message: error.message });

//     }
// }


import { request, response } from 'express';
import Product from '../model/product-schema.js';

export const getProducts = async (request, response) => {
    try {
        const product = await Product.find({ id: 'product1' });
        response.status(200).json(product);
    } catch (error) {
        response.status(500).json({ message: error.message });
    }
};

export const getProductById = async (request, response) => {
    try {
        const id = request.params.id;
        const product = await Product.findOne({ id: id });
        response.status(200).json(product);
    } catch (error) {
        response.status(500).json({ message: error.message });
    }
};
