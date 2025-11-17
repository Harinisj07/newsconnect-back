const Submission = require("../models/Submission");

exports.uploadFile = async (req, res) => {
  try {
    const { title, content } = req.body;

    const submission = new Submission({
      userId: req.body.userId || "000000000000000000000000",
      title,
      content,
      fileUrl: req.file ? req.file.path : null
    });

    await submission.save();

    res.json({ message: "File Uploaded Successfully" });
  } catch (err) {
    res.status(500).json({ error: "Upload Failed" });
  }
};
