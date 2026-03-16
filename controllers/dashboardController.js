const Job = require("../models/Job");
const Application = require("../models/Application");

exports.getEmployerDashboard = async (req,res)=>{

  try{

    const jobs = await Job.find({ postedBy: req.user.id });

    const jobIds = jobs.map(job => job._id);

    const applications = await Application.find({
      job: { $in: jobIds }
    });

    res.json({
      totalJobs: jobs.length,
      totalApplications: applications.length,
      jobs
    });

  }catch(error){
    res.status(500).json({message:error.message});
  }

}