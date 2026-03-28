const router = require("express").Router();
const Workout = require("../models/Workout");
const auth = require("../middleware/auth");

// ADD WORKOUT
router.post("/", auth, async (req,res)=>{
  const workout = await Workout.create({
    userId: req.user.id,
    ...req.body
  });
  res.json(workout);
});

// GET USER WORKOUTS
router.get("/", auth, async (req,res)=>{
  const data = await Workout.find({userId:req.user.id});
  res.json(data);
});

// DELETE
router.delete("/:id", auth, async (req,res)=>{
  await Workout.findByIdAndDelete(req.params.id);
  res.json({msg:"Deleted"});
});

// UPDATE
router.put("/:id", auth, async (req,res)=>{
  const updated = await Workout.findByIdAndUpdate(
    req.params.id,
    req.body,
    {new:true}
  );
  res.json(updated);
});

module.exports = router;