const mongoose = require("mongoose");

const challengeSchema = new mongoose.Schema(
  {
    title: {
      type: String,
      required: [true, "Title is required"],
      minlength: [3, "Title must be at least 3 characters"],
      trim: true
    },
    description: {
      type: String,
      required: [true, "Description is required"],
      minlength: [10, "Description must be at least 10 characters"],
      trim: true
    },
    category: {
      type: String,
      required: [true, "Category is required"],
      enum: ["steps", "workout", "cycling", "running", "yoga", "health"]
    },
    target: {
      type: Number,
      required: [true, "Target is required"],
      min: [1, "Target must be at least 1"]
    },
    progress: {
      type: Number,
      default: 0,
      min: [0, "Progress cannot be negative"]
    },
    status: {
      type: String,
      enum: ["active", "completed"],
      default: "active"
    },
    startDate: {
      type: Date,
      required: [true, "Start date is required"]
    },
    endDate: {
      type: Date,
      required: [true, "End date is required"]
    },
    user: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
      required: true
    }
  },
  {
    timestamps: true
  }
);

module.exports = mongoose.model("Challenge", challengeSchema);
