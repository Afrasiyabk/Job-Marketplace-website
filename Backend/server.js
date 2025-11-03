import express from 'express';
import cors from 'cors';
import dotenv from 'dotenv';
import connectDB from './config/database.js';
import authRoutes from './routes/authRoutes.js';
import JobRouter from './routes/JobRoutes.js';
import companyrouter from './routes/companyRoutes.js';
import applicationRoutes from './routes/applicationRoutes.js'
import aiRoutes from "./routes/aiRoutes.js";
import adminRoutes from "./routes/adminRoutes.js";

dotenv.config();
const app = express();

// Connect to database
connectDB();

app.use(cors());
app.use(express.json());

// Routes
app.use("/api/admin", adminRoutes);
app.use("/api/ai", aiRoutes);
app.use('/api/auth', authRoutes);
app.use('/api/jobs', JobRouter);
app.use('/api/company', companyrouter);
app.use("/api/applications", applicationRoutes);

app.get('/', (req, res) => {
  res.send('Job Marketplace API is running...');
});

const PORT = 3000;

app.listen(PORT, () => {
  console.log(`Server is running on port ${PORT}`);
});
