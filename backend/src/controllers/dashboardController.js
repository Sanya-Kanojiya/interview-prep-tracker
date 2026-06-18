const Task = require("../models/Task");

const getDashboardStats = async (req, res) => {
  try {
    const totalTasks = await Task.countDocuments({
      user: req.user.userId,
    });

    const completedTasks = await Task.countDocuments({
      user: req.user.userId,
      status: "completed",
    });

    const pendingTasks = await Task.countDocuments({
      user: req.user.userId,
      status: "pending",
    });

    const completionPercentage =
      totalTasks === 0
        ? 0
        : Math.round((completedTasks / totalTasks) * 100);

    res.status(200).json({
      totalTasks,
      completedTasks,
      pendingTasks,
      completionPercentage,
    });
  } catch (error) {
    res.status(500).json({
      message: error.message,
    });
  }
};

module.exports = {
  getDashboardStats,
};