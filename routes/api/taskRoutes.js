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
      return res
        .status(403)
        .json({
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

module.exports = router;
