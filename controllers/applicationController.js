const Application = require("../models/Application");

exports.applyJob = async (req, res) => {
  try {

    const { jobId } = req.body;

    const application = await Application.create({
      job: jobId,
      user: req.user.id
    });

    res.status(201).json({
      message: "Job applied successfully",
      application
    });

  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

exports.getMyApplications = async (req, res) => {
  try {

    const applications = await Application.find({
      user: req.user.id
    }).populate("job");

    res.json(applications);

  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

exports.getJobApplications = async (req, res) => {
  try {

    const applications = await Application.find({
      job: req.params.jobId
    }).populate("user", "name email");

    res.json(applications);

  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};