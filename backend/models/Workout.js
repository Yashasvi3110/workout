const mongoose = require("mongoose");

const workoutSchema = new mongoose.Schema({
  userId: { type: mongoose.Schema.Types.ObjectId, ref: "User" },
  date: Date,
  duration: Number,
  exercises: [
    {
      name: String,
      sets: Number,
      reps: Number
    }
  ]
}, { timestamps: true });

module.exports = mongoose.model("Workout", workoutSchema);