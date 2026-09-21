const Problem = require("../models/Problem");

const createProblem = async (req, res) => {
  try {
    const problem = await Problem.create({
      ...req.body,
      user: req.user.userId,
    });

    res.status(201).json(problem);
  } catch (error) {
    res.status(500).json({
      message: error.message,
    });
  }
};


const getProblems = async (req, res) => {
  try {
    const problems = await Problem.find({
      user: req.user.userId,
    }).sort({ createdAt: -1 });

    res.status(200).json(problems);
  } catch (error) {
    res.status(500).json({
      message: error.message,
    });
  }
};


const updateProblem = async (req, res) => {
  try {
    const problem = await Problem.findOneAndUpdate(
      {
        _id: req.params.id,
        user: req.user.userId,
      },
      req.body,
      { new: true }
    );

    if (!problem) {
      return res.status(404).json({
        message: "Problem not found",
      });
    }

    res.status(200).json(problem);
  } catch (error) {
    res.status(500).json({
      message: error.message,
    });
  }
};


const deleteProblem = async (req, res) => {
  try {
    const problem = await Problem.findOneAndDelete({
      _id: req.params.id,
      user: req.user.userId,
    });

    if (!problem) {
      return res.status(404).json({
        message: "Problem not found",
      });
    }

    res.status(200).json({
      message: "Problem deleted",
    });
  } catch (error) {
    res.status(500).json({
      message: error.message,
    });
  }
};

module.exports = {
  createProblem,
  getProblems,
  updateProblem,
  deleteProblem,
};

