const { Schema, model } = require("mongoose");

const projectSchema = new Schema({
  // NEW: projectSchema (was noteSchema)
  name: {
    // NEW: name (was title)
    type: String,
    required: true,
    trim: true,
  },
  description: {
    // NEW: description (was content)
    type: String,
    trim: true, // NEW: optional now, so a project can have just a name
  },
  createdAt: {
    type: Date,
    default: Date.now,
  },
  // the user who owns this project
  user: {
    type: Schema.Types.ObjectId,
    ref: "User", // ref: tells Mongoose which model an ObjectId points to, so it knows user means "a User's id"
    required: true,
  },
});

const Project = model("Project", projectSchema); // NEW: Project

module.exports = Project; // NEW: Project
