import { Schema, model } from 'mongoose'
import bcrypt from 'bcrypt'

const userSchema = new Schema({
    username: { type: String, required: true, trim: true },
     email: { type: String, required: true, unique: true, lowercase: true, trim: true },
     password: { type: String, required: true, minlength: 6 }
})
userSchema.pre('save', async function () {
    if (!this.isModified('password')){
        return;
    }
    this.password = await bcrypt.hash(this.password, 10)
    userSchema.methods.isCorrectPassword = function (password) { // A helper for login later
  return bcrypt.compare(password, this.password); // Compare typed password to the saved hash
};
})
const User = model('User', userSchema); // Turn the blueprint into a usable model
export default User;