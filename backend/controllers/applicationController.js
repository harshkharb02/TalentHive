import { catchAsyncErrors } from "../middlewares/catchAsyncError.js";
import ErrorHandler from "../middlewares/error.js";
import { Application } from "../models/applicationSchema.js";
import { Job } from "../models/jobSchema.js";


export const postApplication = catchAsyncErrors(async (req, res, next) => {
  const { role } = req.user;
  if (role === "Employer") {
    return next(
      new ErrorHandler("Employer not allowed to access this resource.", 400)
    );
  }
  if (!req.files || Object.keys(req.files).length === 0) {
    return next(new ErrorHandler("Resume File Required!", 400));
  }

  const { resume } = req.files;
  if (!resume?.data?.length || resume.truncated) return next(new ErrorHandler("Upload a résumé of up to 3 MB."));
  const bytes=resume.data;
  const extension=bytes.subarray(0,5).toString()==="%PDF-" ? "pdf"
    : bytes.subarray(0,8).toString("hex")==="89504e470d0a1a0a" ? "png"
    : bytes.subarray(0,3).toString("hex")==="ffd8ff" ? "jpg" : null;
  if (!extension) return next(new ErrorHandler("Please upload a PDF, PNG or JPEG."));
  const { name, email, coverLetter, phone, address, jobId } = req.body;
  const applicantID = {
    user: req.user._id,
    role: "Job Seeker",
  };
  if (!jobId) {
    return next(new ErrorHandler("Job not found!", 404));
  }
  const jobDetails = await Job.findById(jobId);
  if (!jobDetails || jobDetails.expired) {
    return next(new ErrorHandler("Job not found!", 404));
  }

  const employerID = {
    user: jobDetails.postedBy,
    role: "Employer",
  };
  if (
    !name ||
    !email ||
    !coverLetter ||
    !phone ||
    !address ||
    !applicantID ||
    !employerID ||
    !resume
  ) {
    return next(new ErrorHandler("Please fill all fields.", 400));
  }
  const application = await Application.create({
    name,
    email,
    coverLetter,
    phone,
    address,
    applicantID,
    employerID,
    job: jobDetails._id, jobTitle: jobDetails.title, resume: bytes, extension,
  });
  res.status(200).json({
    success: true,
    message: "Application Submitted!",
    id: application._id,
  });
});

export const employerGetAllApplications = catchAsyncErrors(
  async (req, res, next) => {
    const { role } = req.user;
    if (role === "Job Seeker") {
      return next(
        new ErrorHandler("Job Seeker not allowed to access this resource.", 400)
      );
    }
    const { _id } = req.user;
    const applications = await Application.find({ "employerID.user": _id });
    res.status(200).json({
      success: true,
      applications,
    });
  }
);

export const jobseekerGetAllApplications = catchAsyncErrors(
  async (req, res, next) => {
    const { role } = req.user;
    if (role === "Employer") {
      return next(
        new ErrorHandler("Employer not allowed to access this resource.", 400)
      );
    }
    const { _id } = req.user;
    const applications = await Application.find({ "applicantID.user": _id });
    res.status(200).json({
      success: true,
      applications,
    });
  }
);

export const jobseekerDeleteApplication = catchAsyncErrors(
  async (req, res, next) => {
    const { role } = req.user;
    if (role === "Employer") {
      return next(
        new ErrorHandler("Employer not allowed to access this resource.", 400)
      );
    }
    const { id } = req.params;
    const application = await Application.findOne({_id:id,"applicantID.user":req.user._id});
    if (!application) {
      return next(new ErrorHandler("Application not found!", 404));
    }
    await application.deleteOne();
    res.status(200).json({
      success: true,
      message: "Application Deleted!",
    });
  }
);


export const downloadResume = catchAsyncErrors(async (req,res,next)=>{
  const doc = await Application.findOne({
    _id:req.params.id,
    $or:[{"applicantID.user":req.user._id},{"employerID.user":req.user._id}]
  }).select("+resume");
  if (!doc?.resume || !doc.extension) return next(new ErrorHandler("Résumé unavailable.",404));
  res.set("X-Content-Type-Options","nosniff");
  res.attachment("resume."+doc.extension).type("application/octet-stream").send(doc.resume);
});
