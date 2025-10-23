const express = require('express');
const router = express.Router();
const User = require('../models/user.js');

// INDEX - Show all foods in user's pantry
router.get('/', async (req, res) => { 
  try {
    const user = await User.findById(req.session.user._id); 
    res.render('foods/index.ejs', { foods: user.pantry });
  } catch (error) {
    console.log(error);
    res.redirect('/');
  }
});

// NEW - Show form for adding new food item
router.get('/new', (req, res) => {
  res.render('foods/new.ejs', { user: req.session.user });
});

// CREATE - Add new food to pantry
router.post('/', async (req, res) => {
  try {
    const user = await User.findById(req.session.user._id);
    user.pantry.push(req.body);
    await user.save();
    res.redirect(`/users/${user._id}/foods`, {foods: user.pantry });
  } catch (error) {
    console.log(error);
    res.redirect('/');
  }
});

// SHOW - View single food item
router.get('/:itemId', async (req, res) => {
  try {
    const user = await User.findById(req.session.user._id);
    const food = user.pantry.id(req.params.itemId);
    res.render('foods/show.ejs', { user, food });
  } catch (error) {
    console.log(error);
    res.redirect(`/users/${req.session.user._id}/foods`);
  }
});

// EDIT - Show form for editing a food item
router.get('/:itemId/edit', async (req, res) => {
  try {
    const user = await User.findById(req.session.user._id);
    const food = user.pantry.id(req.params.itemId);
    if (!food) return res.redirect(`/users/${user._id}/foods`);
    res.render('foods/edit.ejs', { user, food });
  } catch (error) {
    console.log(error);
    res.redirect(`/users/${req.session.user._id}/foods`);
  }
});

// UPDATE - Apply edits to food
router.put('/:itemId', async (req, res) => {
  try {
    const user = await User.findById(req.session.user._id);
    const food = user.pantry.id(req.params.itemId);
    if (!food) return res.redirect(`/users/${user._id}/foods`);

    food.name = req.body.name;
    await user.save();
    res.redirect(`/users/${user._id}/foods`);
  } catch (error) {
    console.log(error);
    res.redirect(`/users/${req.session.user._id}/foods`);
  }
});

// DELETE - Remove food from pantry
router.delete('/:itemId', async (req, res) => {
  try {
    const user = await User.findById(req.session.user._id);
    const food = user.pantry.id(req.params.itemId);
    if (food) food.deleteOne();
    await user.save();
    res.redirect(`/users/${user._id}/foods`);
  } catch (error) {
    console.log(error);
    res.redirect(`/users/${req.session.user._id}/foods`);
  }
});

module.exports = router;
