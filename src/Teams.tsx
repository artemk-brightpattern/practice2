import { useState } from "react";

function Teams() {
  const [teamList, setTeamList] = useState([
    { name: "Team A", id: "1" },
    { name: "Team B", id: "2" },
  ]);
  const [selectedTeamId, setSelectedTeamId] = useState("1");

  return (
    <>
      <label>
        Pick a team:{" "}
        <select
          value={selectedTeamId}
          onChange={(e) => {
            setSelectedTeamId(e.target.value);
          }}
        >
          {teamList.map((team) => (
            <option key={team.id} value={team.id}>
              {team.name}
            </option>
          ))}
        </select>
      </label>
    </>
  );
}

export { Teams };
