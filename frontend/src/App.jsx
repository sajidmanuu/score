import { useEffect, useState } from "react";
import axios from "axios";
import Dashboard from "./components/Dashboard";

const API = "http://localhost:5000/api/matches";

export default function App() {
  const [matches, setMatches] = useState([]);
  const [teamA, setTeamA] = useState("");
  const [teamB, setTeamB] = useState("");

  const fetchMatches = async () => {
    const res = await axios.get(API);
    setMatches(res.data);
  };

  useEffect(() => {
    fetchMatches();
  }, []);

  const createMatch = async () => {
    if (!teamA || !teamB) return;

    await axios.post(API, {
      teamA,
      teamB
    });

    setTeamA("");
    setTeamB("");
    fetchMatches();
  };

  return (
    <div style={{ padding: 20, fontFamily: "Arial" }}>
      <h1>Cricbuzz Style Score Dashboard</h1>

      <div style={{ marginBottom: 20 }}>
        <input
          placeholder="Team A"
          value={teamA}
          onChange={(e) => setTeamA(e.target.value)}
        />

        <input
          placeholder="Team B"
          value={teamB}
          onChange={(e) => setTeamB(e.target.value)}
          style={{ marginLeft: 10 }}
        />

        <button onClick={createMatch} style={{ marginLeft: 10 }}>
          Create Match
        </button>
      </div>

      <Dashboard matches={matches} refresh={fetchMatches} />
    </div>
  );
}