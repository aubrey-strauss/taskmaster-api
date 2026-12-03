const router = require("express").Router();
const { Project, Task } = require("../../models");
const { authMiddleware } = require("../../utils/auth");

// POST /api/projects/:projectId/tasks - Create a task in a project (owner only)
router.post("/projects/:projectId/tasks", authMiddleware, async (req, res) => {
  try {
    const project = await Project.findById(req.params.projectId); // find parent project
    if (!project) {
      return res
        .status(404)
        .json({ message: "No project found with this id!" }); // no such project
    }
    if (project.user.toString() !== req.user._id) {
      // ownership check
      return res.status(403).json({
        message: "User is not authorized to add tasks to this project.",
      });
    }
    const task = await Task.create({
      ...req.body,
      project: req.params.projectId,
    });
    res.status(201).json(task);
  } catch (err) {
    // catch errors and close the route
    res.status(400).json(err);
  }
});

// GET /api/projects/:projectId/tasks - Get all tasks in a project (owner only)
router.get("/projects/:projectId/tasks", authMiddleware, async (req, res) => {
  try {
    const project = await Project.findById(req.params.projectId);
    if (!project) {
      return res
        .status(404)
        .json({ message: "No project found with this id!" });
    }
    if (project.user.toString() !== req.user._id) {
      return res.status(403).json({
        message: "User is not authorized to view tasks in this project.",
      });
    }
    const tasks = await Task.find({ project: req.params.projectId });
    res.status(200).json(tasks);
  } catch (err) {
    res.status(400).json(err);
  }
});
// PUT /api/tasks/:taskId - Update a task (owner of the parent project only)
router.put("/tasks/:taskId", authMiddleware, async (req, res) => {
  try {
    const task = await Task.findById(req.params.taskId);
    if (!task) {
      return res.status(404).json({ message: "No task found with this id!" });
    }
    const project = await Project.findById(task.project);
    if (!project) {
      return res
        .status(404)
        .json({ message: "No project found for this task!" });
    }
    if (project.user.toString() !== req.user._id) {
      // ownership check on parent project
      return res
        .status(403)
        .json({ message: "User is not authorized to update this task." });
    }
    const updatedTask = await Task.findByIdAndUpdate(
      req.params.taskId,
      req.body,
      {
        new: true,
        runValidators: true, // runValidators: true makes status enum check run on updates too
      },
    );
    res.json(updatedTask);
  } catch (err) {
    console.log(err);
    res.status(400).json(err);
  }
});

// DELETE /api/tasks/:taskId - Delete a task (owner of the parent project only)
router.delete("/tasks/:taskId", authMiddleware, async (req, res) => {
  try {
    const task = await Task.findById(req.params.taskId);
    if (!task) {
      return res.status(404).json({ message: "No task found with this id!" });
    }
    const project = await Project.findById(task.project);
    if (!project) {
      return res
        .status(404)
        .json({ message: "No project found for this task!" });
    }
    if (project.user.toString() !== req.user._id) {
      return res
        .status(403)
        .json({ message: "User is not authorized to delete this task." });
    }
    await Task.findByIdAndDelete(req.params.taskId);
    res.json({ message: "Task deleted successfully." });
  } catch (err) {
    console.log(err);
    res.status(400).json(err);
  }
});

module.exports = router;
