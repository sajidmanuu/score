import Match from "../models/Match.js";

export const createMatch = async (req, res) => {
  try {
    const match = await Match.create(req.body);
    res.status(201).json(match);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

export const getMatches = async (req, res) => {
  try {
    const matches = await Match.find().sort({ createdAt: -1 });
    res.json(matches);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

export const updateScore = async (req, res) => {
  try {
    const { runs, wicket } = req.body;

    const match = await Match.findById(req.params.id);

    match.scoreA += runs;

    if (wicket) {
      match.wicketsA += 1;
    }

    await match.save();

    res.json(match);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};