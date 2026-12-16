import express from 'express';
import { createAllStudent, getAllStudent } from '../controllers/studentController.js';

const studentRouter = express.Router()

studentRouter.get("/",getAllStudent);

studentRouter.post("/",createAllStudent)

export default studentRouter;
