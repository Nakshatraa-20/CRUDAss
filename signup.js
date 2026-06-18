const express = require("express")
const db = require("./data")
const router = express.Router()

router.post("/", (req, res) => {

  const username = req.body.username;
  const password = req.body.password;
  const email = req.body.email;

  const existingUser = db.users.find(
    user => user.email === email
  );

  if (existingUser) {
    return res.status(400).json({
      success: false,
      message: "Email already exists"
    });
  }

  const newUser = {
    id: db.users.length + 1,
    username,
    password,
    email,
    token: null,
    bookings: []
  };

  db.users.push(newUser);

  res.status(201).json({
    success: true,
    message: "User created successfully",
    userId: newUser.id
  });

});


module.exports = router
