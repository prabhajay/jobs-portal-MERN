const Job = require("../models/Job");

// Create a new job
exports.createJob = async (req, res) => {
  try {
    const { title, description, company, location, salary, skillsRequired } = req.body;

    const job = await Job.create({
      title,
      description,
      company,
      location,
      salary,
      skillsRequired,
      postedBy: req.user.id // From authMiddleware
    });

    res.status(201).json({ message: "Job created successfully", job });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

// Get all jobs

exports.getJobs = async (req, res) => {
  try {

    const { keyword, location, company, page = 1, limit = 10, sort } = req.query;

    let query = {};

    // Search by title
    if (keyword) {
      query.title = { $regex: keyword, $options: "i" };
    }

    // Filter by location
    if (location) {
      query.location = { $regex: location, $options: "i" };
    }

    // Filter by company
    if (company) {
      query.company = { $regex: company, $options: "i" };
    }

    // Pagination
    const skip = (page - 1) * limit;

    let jobsQuery = Job.find(query).skip(skip).limit(Number(limit));

    // Sorting
    if (sort) {
      jobsQuery = jobsQuery.sort(sort);
    }

    const jobs = await jobsQuery;

    const totalJobs = await Job.countDocuments(query);

    res.json({
      totalJobs,
      currentPage: Number(page),
      totalPages: Math.ceil(totalJobs / limit),
      jobs
    });

  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

exports.getJobById = async (req, res) => {
  try {
    const job = await Job.findById(req.params.id);
    if (!job) return res.status(404).json({ message: "Job not found" });
    res.json(job);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

// Update a job
exports.updateJob = async (req, res) => {
  try {
    const jobId = req.params.id;
    const { title, description, company, location, salary, skillsRequired } = req.body;

    const job = await Job.findById(jobId);
    if (!job) return res.status(404).json({ message: "Job not found" });

    // Only the user who posted or admin can update
    if (job.postedBy.toString() !== req.user.id && req.user.role !== "admin") {
      return res.status(403).json({ message: "Not authorized to update this job" });
    }

    // Update fields if provided
    job.title = title || job.title;
    job.description = description || job.description;
    job.company = company || job.company;
    job.location = location || job.location;
    job.salary = salary || job.salary;
    job.skillsRequired = skillsRequired || job.skillsRequired;

    const updatedJob = await job.save();

    res.json({ message: "Job updated successfully", job: updatedJob });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

exports.deleteJob = async (req, res) => {
  try {
    const job = await Job.findByIdAndDelete(req.params.id);
    if (!job) return res.status(404).json({ message: "Job not found" });
    res.json({ message: "Job deleted" });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};