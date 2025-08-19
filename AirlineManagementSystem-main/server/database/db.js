import mongoose from "mongoose";


export const Connection = async(username, password) => {
    const URL=`mongodb+srv://${username}:${password}@ecommerce-web.oxgdr.mongodb.net/?retryWrites=true&w=majority&appName=ecommerce-web` ;
    try{
        await mongoose.connect(URL, {  
            useUnifiedTopology: true ,
            useNewUrlParser: true,
        //    serverSelectionTimeoutMS: 5000, // Adjust timeout to 5 seconds
            socketTimeoutMS: 45000,        // Allow more time for network issues
            serverSelectionTimeoutMS: 30000 
        
        });
        console.log('Database Connected Successfully');

    }catch (error){
        console.log('Error while connection with the database', error.message);

    }
    
}

export default Connection;