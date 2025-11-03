import express from 'express';
import { createJob, getAllJobs, getJobById, updateJob, deleteJob, searchJobs, getAllJobsByEmployer, getAllJobsAdmin } from '../controllers/jobController.js';
import { protect } from '../middlewares/authMiddleware.js';


const JobRouter = express.Router();

JobRouter.post('/', protect, createJob);
JobRouter.get('/', getAllJobs);
JobRouter.get('/employer', protect, getAllJobsByEmployer);
JobRouter.get('/search-data', searchJobs);
JobRouter.get('/:id', getJobById);
JobRouter.put('/:id', updateJob);
JobRouter.delete('/:id', protect, deleteJob);
JobRouter.get("/admin/jobs", getAllJobsAdmin);
JobRouter.delete("/admin/job/:id", deleteJob);


export default JobRouter;