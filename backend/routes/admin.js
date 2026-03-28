const router = require("express").Router();
const User = require("../models/User");
const Workout = require("../models/Workout");
const auth = require("../middleware/auth");

// ADMIN CHECK
const isAdmin = (req,res,next)=>{
  if(req.user.role !== "admin")
    return res.status(403).json({msg:"Access denied"});
  next();
};

// SYSTEM STATS
router.get("/stats", auth, isAdmin, async (req,res)=>{
  const users = await User.countDocuments();
  const workouts = await Workout.countDocuments();

  res.json({users, workouts});
});

// GET ALL USERS
router.get("/users", auth, isAdmin, async (req,res)=>{
  const users = await User.find();
  res.json(users);
});

module.exports = router;