import mongoose from "mongoose";
import md5 from "md5";

const UserSchema = new mongoose.Schema({
    name: {
        type: String,
        required: true,
        trim: true,
        minLength: [2, 'Name must be at least 2 characters']
    },
    email: {
        type: String,
        required: true,
        unique: true,
        trim: true,
        lowercase: true,
        match: [/^\w+([\.-]?\w+)*@\w+([\.-]?\w+)*(\.\w{2,3})+$/, 'Please enter a valid email']
    },
    password: {
        type: String,
        required: true,
        minLength: [6, 'Password must be at least 6 characters']
    },
    avatar: {
        type: String,
        default: function() {
            return `https://gravatar.com/avatar/${md5(this.email)}?d=mp`;
        }
    }
});

// Add a pre-save hook to update avatar if email changes
UserSchema.pre('save', function(next) {
    if (this.isModified('email')) {
        this.avatar = `https://gravatar.com/avatar/${md5(this.email)}?d=mp`;
    }
    next();
});

// Create and export the model
const User = mongoose.model('User', UserSchema);
export default User;