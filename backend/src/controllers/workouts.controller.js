import mongoose from "mongoose"
import Workout from "../models/workouts.schema.js"
import { errorResponse, successResponse } from "../utils/responseHelper.js";

// ✅ Get all workouts
export const getAllWorkouts = async (req, res) => {
  const user_id = req.user._id
  const { search, minReps, maxReps, minLoad, maxLoad, page = 1, limit = 10 } = req.query

  try {
    const filter = { user_id }
    
    const sort = { createdAt: -1 }

    const pageNum = Math.max(1, parseInt(page));
    const limitNum = Math.min(50, Math.max(1, parseInt(limit))); // Max 50 per page
    const skip = (pageNum - 1) * limitNum;

    // Filter by title
    if (search && search.trim() !== "") filter.title = { $regex: search.trim(), $options: "i" }

    // Filter by reps range
    if (minReps || maxReps) {
      filter.reps = {};
      if (minReps) filter.reps.$gte = Number(minReps);
      if (maxReps) filter.reps.$lte = Number(maxReps);
    }
    
    // Filter by load range  
    if (minLoad || maxLoad) {
      filter.load = {};
      if (minLoad) filter.load.$gte = Number(minLoad);
      if (maxLoad) filter.load.$lte = Number(maxLoad);
    }

    // Get total count
    const totalData = await Workout.countDocuments(filter);

    // Get total pages
    const totalPages = Math.ceil(totalData / limitNum);

    const workouts = await Workout.find(filter).sort(sort).skip(skip).limit(limit)
    
    successResponse(res, 200, "Workouts retrieved successfully", {
      workouts,
      pagination: {
        page: pageNum,
        limit: limitNum,
        totalPages,
        totalData
      }
    })
  } catch (error) {
    console.error("Get all workouts error:", error);
    return errorResponse(res, 500, "Failed to retrieve workouts", error);
  }
};

// ✅ Get workout by ID
export const getWorkoutById = async (req, res) => {
  const { id } = req.params;

  try {
    // Validate ObjectId
    if (!mongoose.Types.ObjectId.isValid(id)) {
      return errorResponse(res, 400, "Invalid workout ID format");
    }

    const workout = await Workout.findById(id);
    
    if (!workout) {
      return errorResponse(res, 404, "Workout not found");
    }
    
    return successResponse(res, 200, "Workout retrieved successfully", workout);
  } catch (error) {
    console.error("Get workout by ID error:", error);
    return errorResponse(res, 500, "Failed to retrieve workout", error);
  }
};

// ✅ Create workout
export const createWorkout = async (req, res) => {
  const { title, reps, load } = req.body;

  try {
    // Validation
    if (!title || !reps || !load) {
      return errorResponse(res, 400, "Please provide title, reps, and load");
    }

    if (typeof reps !== 'number' || reps <= 0) {
      return errorResponse(res, 400, "Reps must be a positive number");
    }

    if (typeof load !== 'number' || load < 0) {
      return errorResponse(res, 400, "Load must be a non-negative number");
    }

    const user_id = req.user._id
    const workout = await Workout.create({ title, reps, load, user_id });
    
    return successResponse(res, 201, "Workout created successfully", workout);
  } catch (error) {
    console.error("Create workout error:", error);
    
    // Handle duplicate or validation errors
    if (error.code === 11000) {
      return errorResponse(res, 409, "Workout with this title already exists");
    }
    
    if (error.name === 'ValidationError') {
      return errorResponse(res, 400, error.message);
    }
    
    return errorResponse(res, 500, "Failed to create workout", error);
  }
};

// ✅ Update workout
export const updateWorkout = async (req, res) => {
  const { id } = req.params;
  const { title, reps, load } = req.body;

  try {
    // Validate ObjectId
    if (!mongoose.Types.ObjectId.isValid(id)) {
      return errorResponse(res, 400, "Invalid workout ID format");
    }

    // Validation for update data
    const updateData = {};
    if (title !== undefined) updateData.title = title;
    if (reps !== undefined) {
      if (typeof reps !== 'number' || reps <= 0) {
        return errorResponse(res, 400, "Reps must be a positive number");
      }
      updateData.reps = reps;
    }
    if (load !== undefined) {
      if (typeof load !== 'number' || load < 0) {
        return errorResponse(res, 400, "Load must be a non-negative number");
      }
      updateData.load = load;
    }

    // Check if there's data to update
    if (Object.keys(updateData).length === 0) {
      return errorResponse(res, 400, "No data provided for update");
    }

    const workout = await Workout.findByIdAndUpdate(id, updateData, { new: true, runValidators: true });

    if (!workout) {
      return errorResponse(res, 404, "Workout not found");
    }

    return successResponse(res, 200, "Workout updated successfully", workout);
  } catch (error) {
    console.error("Update workout error:", error);
    
    if (error.name === 'ValidationError') {
      return errorResponse(res, 400, error.message);
    }
    
    if (error.code === 11000) {
      return errorResponse(res, 409, "Workout with this title already exists");
    }
    
    return errorResponse(res, 500, "Failed to update workout", error);
  }
};

// ✅ Delete workout
export const deleteWorkout = async (req, res) => {
  const { id } = req.params;

  try {
    // Validate ObjectId
    if (!mongoose.Types.ObjectId.isValid(id)) {
      return errorResponse(res, 400, "Invalid workout ID format");
    }

    const workout = await Workout.findByIdAndDelete(id);

    if (!workout) {
      return errorResponse(res, 404, "Workout not found");
    }

    return successResponse(res, 200, "Workout deleted successfully", workout);
  } catch (error) {
    console.error("Delete workout error:", error);
    return errorResponse(res, 500, "Failed to delete workout", error);
  }
};