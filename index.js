
import 'dotenv/config';
import express from 'express'
import { MongoClient } from 'mongodb';
import connectDB from './config/connection.js'
import userRoutes from './routes/api/userRoutes.js'
import dns from 'node:dns';
dns.setServers(['1.1.1.1', '8.8.8.8']);
const app = express();
const port = 3000

app.use(express.json())
app.get('/', (req, res) => { 
  res.json({ message: 'Project Manager API is running' })
  app.use('/api/users', userRoutes)
});

app.listen(port, () => console.log("server running: 3000"))

await connectDB()

app.listen(port, () => { 
  console.log('Server running on http://localhost:' + port)
})