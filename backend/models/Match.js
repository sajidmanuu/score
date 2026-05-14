import mongoose from "mongoose";

const playerSchema = new mongoose.Schema({
  name: String,
  runs: { type: Number, default: 0 },
  balls: { type: Number, default: 0 }
});

const matchSchema = new mongoose.Schema({
  teamA: String,
  teamB: String,
  scoreA: { type: Number, default: 0 },
  wicketsA: { type: Number, default: 0 },
  oversA: { type: Number, default: 0 },
  players: [playerSchema]
}, { timestamps: true });

export default mongoose.model("Match", matchSchema);