const mongoose = require('mongoose');

// Define embedded Food schema
const foodSchema = new mongoose.Schema({
  name: {
    type: String,
    required: true,
  },
});

// Define User schema with embedded pantry (array of foods)
const userSchema = new mongoose.Schema({
  username: {
    type: String,
    required: true,
    unique: true,
  },
  password: {
    type: String,
    required: true,
  },
  pantry: [foodSchema], // embedded array of food items
});

const User = mongoose.model('User', userSchema);
module.exports = User;
