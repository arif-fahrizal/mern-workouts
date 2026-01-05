import User from "../models/user.schema.js"
import { errorResponse, successResponse } from "../utils/responseHelper.js"
import { createToken } from "../utils/createToken.js"

// Sign In Controller
export const signInUser = async (req, res) => {
  const { email, password } = req.body

  try {
    const user = await User.signin(email, password)
    const token = createToken(user._id)

    successResponse(res, 200, "", { email, token })
  } catch (error) {
    console.error("")
    return errorResponse(res, 400, "Failed to Sign In", error);
  }
}

// Sign Up Controller
export const signUpUser = async (req, res) => {
  const { email, password } = req.body

  try {
    const user = await User.signup(email, password)
    const token = createToken(user._id)

    successResponse(res, 201, "", { email, token })
  } catch (error) {
    console.error("")
    return errorResponse(res, 400, "Failed to Sign Up", error);
  }
}