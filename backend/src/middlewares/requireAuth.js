import jwt from "jsonwebtoken"
import User from "../models/user.schema.js"

export const requireAuth = async (req, res, next) => { 
  try {

  // Verify Authentication
  const { authorization } = req.headers

  // 1. Check authorization header
  if (!authorization) {
    return res.status(401).json({ error: "Authorization token required!" })
  }
  
   // 2. Extract token (format: "Bearer <token>")
  if (!authorization.startsWith('Bearer ')) {
    return res.status(401).json({ error: "Invalid authorization format. Use: Bearer <token>" })
  }
  
  const token = authorization?.split(' ')[1]
  
  if (!token) {
    return res.status(401).json({ error: "Token not found" })
  }

  const { _id } = jwt.verify(token, process.env.JWT_SECRET)
    
  const user = await User.findById(_id).select('_id')
  
  if (!user) {
    return res.status(401).json({ error: "User not found" })
  }

  req.user = user

  next()
  } catch (error) {
    console.error(error)
    res.status(401).json({ error: "Request is not authorized!" })
  }
}