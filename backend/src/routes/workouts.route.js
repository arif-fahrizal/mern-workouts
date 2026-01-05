import express from "express"
import { createWorkout, deleteWorkout, getAllWorkouts, getWorkoutById, updateWorkout } from "../controllers/workouts.controller.js"
import { requireAuth } from "../middlewares/requireAuth.js"

const router = express.Router()

router.use(requireAuth)       // Require Auth for all workout routes

router.route("/")
  .get(getAllWorkouts)        // Get All Workouts
  .post(createWorkout)        // Post a new Workout

router.route("/:id")
  .get(getWorkoutById)        // Get a single Workout
  .patch(updateWorkout)       // Patch a Workout
  .delete(deleteWorkout)      // Delete a Workout

export default router