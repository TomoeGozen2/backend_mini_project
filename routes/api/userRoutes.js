import { Router } from 'express'
import User from '../../models/User.js'
const router = Router()
router.post('/register', async (req, res) => { 
     try {
    const { username, email, password } = req.body
        const user = await User.create({ username, email, password })
         res.status(201).json({ _id: user._id, username: user.username, email: user.email })
}   catch (err) {
    if (err.code === 11000) return res.status(400).json({ message: 'Email already in use' });
    res.status(400).json({ message: err.message });
  }

})
export default router
