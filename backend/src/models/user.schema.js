import mongoose from "mongoose";
import bcrypt from "bcrypt"
import validator from "validator"

const userSchema = new mongoose.Schema({
  email: { type: String, required: true, unique: true },
  password: { type: String, required: true }
})

// Static Sign In Method
userSchema.statics.signin = async function (email, password) {
  if (!email || !password) throw Error("All fields must be filled")
  
  const user = await this.findOne({ email })
  
  if (!user) throw Error("Email not found")

  const isMatch = await bcrypt.compare(password, user.password)

  if (!isMatch) throw Error("Incorrect Password")
  
  return user
}

// Static Sign Up Method
userSchema.statics.signup = async function (email, password) {
  if (!email || !password) throw Error("All fields must be filled")
  if (!validator.isEmail(email)) throw Error("Email is not valid")
  if (!validator.isStrongPassword(password)) throw Error("Password not strong enough")

  const isEmailExist = await this.findOne({ email })

  if (isEmailExist) throw Error("Email already in use")
  
  const salt = await bcrypt.genSalt(10)
  const hash = await bcrypt.hash(password, salt)
  const user = await this.create({ email, password: hash })
  
  return user
}

export default mongoose.model("User", userSchema)