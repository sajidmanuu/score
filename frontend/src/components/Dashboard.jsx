import axios from "axios";

export default function Dashboard({ matches, refresh }) {

  const addRuns = async (id, runs) => {
    await axios.put(`http://localhost:5000/api/matches/${id}/score`, {
      runs,
      wicket: false
    });

    refresh();
  };

  const addWicket = async (id) => {
    await axios.put(`http://localhost:5000/api/matches/${id}/score`, {
      runs: 0,
      wicket: true
    });

    refresh();
  };

  return (
    <div>
      {matches.map((match) => (
        <div
          key={match._id}
          style={{
            border: "1px solid #ccc",
            padding: 20,
            marginBottom: 15,
            borderRadius: 10
          }}
        >
          <h2>{match.teamA} vs {match.teamB}</h2>

          <h3>
            {match.scoreA}/{match.wicketsA}
          </h3>

          <button onClick={() => addRuns(match._id, 1)}>+1</button>
          <button onClick={() => addRuns(match._id, 4)} style={{ marginLeft: 10 }}>
            +4
          </button>
          <button onClick={() => addRuns(match._id, 6)} style={{ marginLeft: 10 }}>
            +6
          </button>

          <button onClick={() => addWicket(match._id)} style={{ marginLeft: 10 }}>
            Wicket
          </button>
        </div>
      ))}
    </div>
  );
}