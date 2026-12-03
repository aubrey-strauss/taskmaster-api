const router = require("express").Router();
const { Project } = require("../../models");
const { authMiddleware } = require("../../utils/auth");

// Apply authMiddleware to all routes in this file
router.use(authMiddleware);

// GET /api/projects - Get all projects for logged-in user
router.get("/", async (req, res) => {
  try {
    const projects = await Project.find({ user: req.user._id }); // only projects this user owns
    res.json(projects);
  } catch (err) {
    res.status(500).json(err);
  }
});

// POST /api/projects - Create a new project
router.post("/", async (req, res) => {
  try {
    const project = await Project.create({
      ...req.body,
      user: req.user._id, // owner comes from the login token, not the request
    });
    res.status(201).json(project);
  } catch (err) {
    res.status(400).json(err);
  }
});

// GET /api/projects/:id - Get one project (owner only)
router.get("/:id", async (req, res) => {
  try {
    const project = await Project.findById(req.params.id);
    if (!project) {
      return res
        .status(404)
        .json({ message: "No project found with this id!" });
    }
    // stop anyone who isn't the owner
    if (project.user.toString() !== req.user._id) {
      return res
        .status(403)
        .json({ message: "User is not authorized to view this project." });
    }
    res.json(project);
  } catch (err) {
    console.log(err);
    res.status(500).json(err);
  }
});

// PUT /api/projects/:id - Update a project
router.put("/:id", async (req, res) => {
  try {
    // This needs an authorization check
    const project = await Project.findById(req.params.id); //looks at the project without changing it. The old code updated first and asked questions later,

    if (!project) {
      return res
        .status(404)
        .json({ message: "No project found with this id!" });
    }
    // stop anyone who isn't the owner
    if (project.user.toString() !== req.user._id) {
      // ownership check
      return res
        .status(403)
        .json({ message: "User is not authorized to update this project." });
    }
    const updatedProject = await Project.findByIdAndUpdate(
      req.params.id,
      req.body,
      {
        new: true,
      },
    );
    res.json(updatedProject);
  } catch (err) {
    console.log(err); // print the real error in the Terminal
    res.status(500).json(err);
  }
});

// DELETE /api/projects/:id - Delete a project (owner only)
router.delete("/:id", async (req, res) => {
  try {
    // find project first to check who owns it
    const project = await Project.findById(req.params.id);

    if (!project) {
      return res
        .status(404)
        .json({ message: "No project found with this id!" });
    }

    // stop anyone who isn't the owner
    if (project.user.toString() !== req.user._id) {
      return res
        .status(403)
        .json({ message: "User is not authorized to delete this project." });
    }

    await Project.findByIdAndDelete(req.params.id);
    res.json({ message: "Project deleted!" });
  } catch (err) {
    console.log(err); // print the real error in the terminal
    res.status(500).json(err);
  }
});
module.exports = router;
