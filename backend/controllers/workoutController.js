const Workout = require("../models/Workout");

// ADD WORKOUT (REQ 1-5)
exports.addWorkout = async (req, res) => {
  const workout = await Workout.create({
    userId: req.user,
    workoutDate: req.body.workoutDate,
    duration: req.body.duration,
    exercises: req.body.exercises
  });

  res.json(workout);
};

// GET HISTORY (REQ 6-7)
exports.getWorkouts = async (req, res) => {
  const workouts = await Workout.find({ userId: req.user });
  res.json(workouts);
};

// UPDATE WORKOUT (REQ 11-13)
exports.updateWorkout = async (req, res) => {
  const workout = await Workout.findByIdAndUpdate(
    req.params.id,
    req.body,
    { new: true }
  );
  res.json(workout);
};

// DELETE WORKOUT (REQ 14-16)
exports.deleteWorkout = async (req, res) => {
  await Workout.findByIdAndDelete(req.params.id);
  res.json({ msg: "Deleted" });
};

// SUMMARY (REQ 17-19)
exports.getSummary = async (req, res) => {
  const { start, end } = req.query;

  const workouts = await Workout.find({
    userId: req.user,
    workoutDate: {
      $gte: new Date(start),
      $lte: new Date(end)
    }
  });

  const total = workouts.length;

  res.json({
    totalWorkouts: total,
    workouts
  });
};