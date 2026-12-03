import 'dotenv/config'
import mongoose from 'mongoose'

const connectDB = async() => {
    try{
        await mongoose.connect(process.env.MONGO_URI)
        console.log('MongoDB is connected')
    } catch(error){
        console.error('MongoDB didnt work', error.message)
    }
}
export default connectDB