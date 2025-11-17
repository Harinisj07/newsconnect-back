const mongoose = require("mongoose");

const SubmissionSchema = new mongoose.Schema({
  userId: { type: mongoose.Schema.Types.ObjectId, ref: "User" },
  title: String,
  content: String,
  fileUrl: String,
  date: { type: Date, default: Date.now }
});

module.exports = mongoose.model("Submission", SubmissionSchema);
