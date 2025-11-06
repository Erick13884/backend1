import mongoose from "mongoose"

async function conectarBD(){
    try{
        const respuestaMongo = await mongoose.connect("mongodb+srv://root:root@cluster0.oqlvsxq.mongodb.net/?retryWrites=true&w=majority&appName=backend1") // 
        //mongoose.conect("mongodb://localhost:27017/backend1") // Este es para trabajar de manera local con el servidor
        console.log("Conexion con MongoDB Atlas")
    }
    catch(err){
        console.log("Error " + err)
    }
}

export default conectarBD

