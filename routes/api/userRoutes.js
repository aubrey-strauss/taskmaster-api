const router = require("express").Router();
const { User } = require("../../models");
const { signToken } = require("../../utils/auth");

// POST /api/users/register - Create a new user
router.post("/register", async (req, res) => {
  try {
    const user = await User.create(req.body);
    const token = signToken(user);
    res.status(201).json({ token, user });
  } catch (err) {
    if (err.code === 11000) {
      // MongoDB's duplicate-key error, thrown when a value breaks a unique: true rule
      return res
        .status(400)
        .json({ message: "That email or username is already in use." });
    }
    res.status(400).json(err);
  }
});

// POST /api/users/login - Authenticate a user and return a token
router.post("/login", async (req, res) => {
  try {
  } catch (err) {
    console.log(err);
    res.status(500).json(err);
  }
  const user = await User.findOne({ email: req.body.email });
  // user enumeration: figuring out which emails have accounts from different error messages. The same message for both cases blocks it
  if (!user) {
    return res.status(400).json({ message: "Incorrect email or password." }); // don't specify which one is wrong for security reasons
  }

  const correctPw = await user.isCorrectPassword(req.body.password);

  if (!correctPw) {
    return res.status(400).json({ message: "Incorrect email or password." });
  }

  const token = signToken(user);
  res.json({ token, user });
});

module.exports = router;
