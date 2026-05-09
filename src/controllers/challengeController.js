const Challenge = require("../models/Challenge");

const createChallenge = async (req, res, next) => {
  try {
    const challenge = await Challenge.create({
      ...req.body,
      user: req.user._id
    });

    res.status(201).json({
      success: true,
      message: "Challenge created successfully",
      challenge
    });
  } catch (error) {
    next(error);
  }
};

const getChallenges = async (req, res, next) => {
  try {
    const { status, category, sortBy = "createdAt", order = "desc" } = req.query;
    const filters = { user: req.user._id };

    if (status) {
      filters.status = status;
    }

    if (category) {
      filters.category = category;
    }

    const sortOrder = order === "asc" ? 1 : -1;

    const challenges = await Challenge.find(filters).sort({ [sortBy]: sortOrder });

    res.status(200).json({
      success: true,
      count: challenges.length,
      challenges
    });
  } catch (error) {
    next(error);
  }
};

const getChallengeById = async (req, res, next) => {
  try {
    const challenge = await Challenge.findOne({
      _id: req.params.id,
      user: req.user._id
    });

    if (!challenge) {
      return res.status(404).json({
        success: false,
        message: "Challenge not found"
      });
    }

    res.status(200).json({
      success: true,
      challenge
    });
  } catch (error) {
    next(error);
  }
};

const updateChallenge = async (req, res, next) => {
  try {
    const challenge = await Challenge.findOneAndUpdate(
      {
        _id: req.params.id,
        user: req.user._id
      },
      req.body,
      {
        new: true,
        runValidators: true
      }
    );

    if (!challenge) {
      return res.status(404).json({
        success: false,
        message: "Challenge not found"
      });
    }

    res.status(200).json({
      success: true,
      message: "Challenge updated successfully",
      challenge
    });
  } catch (error) {
    next(error);
  }
};

const deleteChallenge = async (req, res, next) => {
  try {
    const challenge = await Challenge.findOneAndDelete({
      _id: req.params.id,
      user: req.user._id
    });

    if (!challenge) {
      return res.status(404).json({
        success: false,
        message: "Challenge not found"
      });
    }

    res.status(200).json({
      success: true,
      message: "Challenge deleted successfully"
    });
  } catch (error) {
    next(error);
  }
};

module.exports = {
  createChallenge,
  getChallenges,
  getChallengeById,
  updateChallenge,
  deleteChallenge
};
