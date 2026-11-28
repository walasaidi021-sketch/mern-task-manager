const mongoose = require("mongoose");

const taskSchema = new mongoose.Schema(
  {
    title: {
      type: String,
      required: [true, "Le titre est obligatoire"],
      trim: true, // enlève les espaces au début et à la fin
    },
    completed: {
      type: Boolean,
      default: false,
    },
  },
  { timestamps: true } // ajoute automatiquement createdAt et updatedAt
);

module.exports = mongoose.model("Task", taskSchema);