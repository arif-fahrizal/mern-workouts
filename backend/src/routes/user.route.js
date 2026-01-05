import express from "express"
import { signInUser, signUpUser } from "../controllers/user.controller.js"

const router = express.Router()

router.post("/signin", signInUser)      // Sign In Route
router.post("/signup", signUpUser)      // Sing Up Route

export default router