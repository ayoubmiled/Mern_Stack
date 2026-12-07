const mongoose = require('mongoose');

// [S4] User schema for authentication (name, email, password, role, age)
// [S3 Exercise 1] optional profile fields: bio (maxlength) + phone (regex)
const userSchema = new mongoose.Schema(
  {
    name: {
      type: String,
      required: [true, 'Le nom est obligatoire'],
      trim: true
    },
    email: {
      type: String,
      required: [true, "L'email est obligatoire"],
      unique: true, // creates a unique index -> duplicate = 409 Conflict
      lowercase: true,
      trim: true,
      match: [/^[^\s@]+@[^\s@]+\.[^\s@]+$/, "Format d'email invalide"]
    },
    // WARNING: this field stores ONLY the bcrypt hash ($2a$10$...), never plain text
    password: {
      type: String,
      required: [true, 'Le mot de passe est obligatoire'],
      minlength: [6, 'Le mot de passe doit comporter au moins 6 caracteres']
    },
    role: {
      type: String,
      enum: {
        values: ['user', 'admin'],
        message: "{VALUE} n'est pas un role autorise"
      },
      default: 'user'
    },
    age: {
      type: Number,
      min: [4, "L'age minimum autorise est de 4 ans"]
    },
    // [S3 Exercise 1] advanced schema validators
    bio: {
      type: String,
      maxlength: [200, 'Bio cannot exceed 200 characters']
    },
    phone: {
      type: String,
      match: [/^\d{8}$/, '8-digit phone number required']
    }
  },
  { timestamps: true } // adds createdAt / updatedAt automatically
);

module.exports = mongoose.model('User', userSchema);
