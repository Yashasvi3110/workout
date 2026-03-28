const router = require("express").Router();
const auth = require("../middleware/auth");
const User = require("../models/User");

// GET PROFILE
router.get("/", auth, async (req,res)=>{
  const user = await User.findById(req.user.id);
  res.json(user);
});

// UPDATE PROFILE
router.put("/", auth, async (req,res)=>{
  const updated = await User.findByIdAndUpdate(
    req.user.id,
    req.body,
    {new:true}
  );
  res.json(updated);
});

module.exports = router;