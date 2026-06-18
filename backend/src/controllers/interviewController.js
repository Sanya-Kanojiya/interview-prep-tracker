const Interview = require("../models/Interview");

// CREATE
const createInterview = async (req, res) => {
  try {
    const interview = await Interview.create({
      ...req.body,
      user: req.user.userId,
    });

    res.status(201).json(interview);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

//get interview

const getInterviews = async (req, res) => {
  try {
    const interviews = await Interview.find({
      user: req.user.userId,
    }).sort({ date: 1 });

    res.status(200).json(interviews);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

//updateInterview
const updateInterview = async (req, res) => {
  try {
    const interview = await Interview.findOneAndUpdate(
      {
        _id: req.params.id,
        user: req.user.userId,
      },
      req.body,
      { new: true }
    );

    res.status(200).json(interview);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

//deleteInterview
const deleteInterview = async (req, res) => {
  try {
    await Interview.findOneAndDelete({
      _id: req.params.id,
      user: req.user.userId,
    });

    res.status(200).json({
      message: "Interview deleted",
    });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

module.exports = {
  createInterview,
  getInterviews,
  updateInterview,
  deleteInterview,
};