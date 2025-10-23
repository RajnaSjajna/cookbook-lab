const dotenv = require('dotenv');
dotenv.config();

const express = require('express');
const app = express();
const mongoose = require('mongoose');
const methodOverride = require('method-override');
const morgan = require('morgan');
const session = require('express-session');
const path = require('path');

// ✅ Middleware
const isSignedIn = require('./middleware/is-signed-in.js');
const passUserToView = require('./middleware/pass-user-to-view.js');

// ✅ Controllers
const authController = require('./controllers/auth.js');
const foodsController = require('./controllers/foods.js');

// ✅ Port setup
const port = process.env.PORT ? process.env.PORT : '3000';

// ✅ Connect to MongoDB
mongoose.connect(process.env.MONGODB_URI);
mongoose.connection.on('connected', () => {
  console.log(`Connected to MongoDB ${mongoose.connection.name}.`);
});

// ✅ App setup
app.set('view engine', 'ejs');
app.set('views', path.join(__dirname, 'views'));

app.use(express.static(path.join(__dirname, 'public')));

app.use(express.urlencoded({ extended: false }));
app.use(methodOverride('_method'));
app.use(morgan('dev'));

app.use(
  session({
    secret: process.env.SESSION_SECRET,
    resave: false,
    saveUninitialized: true,
  })
);

// ✅ Middleware that passes user to all views
app.use(passUserToView);

// ✅ Routes
app.get('/', (req, res) => {
  res.render('index.ejs', { user: req.session.user });
});

app.get('/vip-lounge', (req, res) => {
  if (req.session.user) {
    res.send(`Welcome to the party ${req.session.user.username}.`);
  } else {
    res.send('Sorry, no guests allowed.');
  }
});

// ✅ Controllers with route protection
app.use('/auth', authController);
app.use(isSignedIn); // this protects all routes below
app.use('/users/:userId/foods', foodsController);

// ✅ Start server
app.listen(port, () => {
  console.log(`The express app is ready on port ${port}!`);
});