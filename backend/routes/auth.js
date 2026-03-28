const router = require("express").Router();
const User = require("../models/User");
const bcrypt = require("bcryptjs");
const jwt = require("jsonwebtoken");

// REGISTER
router.post("/register", async (req,res)=>{
  const {username,email,password} = req.body;

  const hashed = await bcrypt.hash(password,10);

  const user = await User.create({
    username,email,password:hashed
  });

  res.json(user);
});

// LOGIN
router.post("/login", async (req,res)=>{
  const {email,password} = req.body;

  const user = await User.findOne({email});
  if(!user) return res.status(400).json({msg:"User not found"});

  const match = await bcrypt.compare(password,user.password);
  if(!match) return res.status(400).json({msg:"Wrong password"});

  const token = jwt.sign(
    {id:user._id, role:user.role},
    "secret",
    {expiresIn:"1d"}
  );

  res.json({token,user});
});

module.exports = router;