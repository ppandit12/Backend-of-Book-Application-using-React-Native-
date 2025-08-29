import mongoose from 'mongoose';
import bcrypt from 'bcryptjs';
import jwt from 'jsonwebtoken';

const userSchema = new mongoose.Schema({
    name: {
        type: String,
        required: true
    },
    email: {
        type: String,
        required: true,
        unique: true
    },
    password: {
        type: String,
        required: true
    },
    profileImage: {
        type: String,
        required: true
    }
},{ timestamps: true });



userSchema.pre('save', async function (next){
    if(this.isModified('password')){
        this.password = await bcrypt.hash(this.password, 10);
    }
    next();

})

userSchema.methods.comparePassword = async function (candidatePassword){
    return await bcrypt.compare(candidatePassword, this.password);
}


userSchema.methods.generateAuthToken = async function (){
    return jwt.sign
    (
        { 
            id: this._id,
            email: this.email,
            name: this.name
         }, 
        process.env.JWT_SECRET, 
    { expiresIn: '1h' }
);
}

const User =  mongoose.model('User', userSchema);

export default User;
