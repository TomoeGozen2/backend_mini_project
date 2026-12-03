import jwt from 'jsonwebtoken'

export const signToken = (user) => {
     return jwt.sign(
    { _id: user._id, username: user.username, email: user.email }, // What we store inside the token
    process.env.JWT_SECRET, // The secret key from .env that signs it
    { expiresIn: '2h' } // The token stops working after 2 hours
  );
};
export const authMiddleware = (req, res, next) => {
    const header = req.headers.authorization
     if (!header || !header.startsWith('Bearer ')) { // No header, or it's the wrong shape
    return res.status(401).json({ message: 'No token provided' });
     
  }
  const token = header.split(' ')[1];
   try {
    req.user = jwt.verify(token, process.env.JWT_SECRET); // Check the signature and expiry
    next(); // Token is good, so let the request go on to the route
  } catch (err) {
    return res.status(401).json({ message: 'Invalid or expired token' }); // Token is bad, so stop
  }
};
