const express = require("express");

const {
  createChallenge,
  getChallenges,
  getChallengeById,
  updateChallenge,
  deleteChallenge
} = require("../controllers/challengeController");
const protect = require("../middleware/authMiddleware");
const { validateChallenge } = require("../middleware/validateMiddleware");

const router = express.Router();

router.use(protect);

router.route("/")
  .post(validateChallenge, createChallenge)
  .get(getChallenges);

router.route("/:id")
  .get(getChallengeById)
  .put(updateChallenge)
  .patch(updateChallenge)
  .delete(deleteChallenge);

module.exports = router;
