"use client";

import { useAtomValue } from "jotai";
import { agentStateFamily } from "../state/agents";
import { Line } from "react-chartjs-2";
import {
  Chart as ChartJS,
  CategoryScale,
  LinearScale,
  PointElement,
  LineElement,
  Title,
  Tooltip,
  Legend,
} from "chart.js";

ChartJS.register(CategoryScale, LinearScale, PointElement, LineElement, Title, Tooltip, Legend);

// Props for voting
interface ChartProps {
  agent: string;
  onVote: (agent: string) => void;
  hasVoted: boolean;
}

export default function ConfidenceChart({ agent, onVote, hasVoted }: ChartProps) {
  const agentState = useAtomValue(agentStateFamily(agent));
  const labels = agentState.confidenceHistory.map((_, i) => `It ${i + 1}`);

  return (
    <div style={{ border: "1px solid #ccc", borderRadius: "8px", padding: "16px", display: "flex", flexDirection: "column", height: "450px" }}>
      <h3 style={{ textTransform: "capitalize", margin: "0 0 10px 0" }}>{agent} Agent</h3>
      
      {/* Constrained Graph Container */}
      <div style={{ height: "200px", position: "relative" }}>
        <Line
          options={{
            responsive: true,
            maintainAspectRatio: false, 
            plugins: { legend: { display: false } }
          }}
          data={{
            labels: labels,
            datasets: [{
              label: "Confidence",
              data: agentState.confidenceHistory,
              borderColor: "rgb(59, 130, 246)",
              tension: 0.3,
            }],
          }}
        />
      </div>

      {/* Scrollable Advice Container */}
      <div style={{ flexGrow: 1, overflowY: "auto", marginTop: "15px", paddingTop: "10px", borderTop: "1px solid #eee", fontSize: "14px" }}>
        <strong>Advice:</strong> <br/>
        {agentState.advice}
      </div>

      {/* Vote Button */}
      <button 
        onClick={() => onVote(agent)}
        disabled={hasVoted}
        style={{
          marginTop: "15px",
          padding: "10px",
          backgroundColor: hasVoted ? "#e0e0e0" : "#10b981", // Green if active, gray if voted
          color: hasVoted ? "#888" : "white",
          border: "none",
          borderRadius: "5px",
          cursor: hasVoted ? "not-allowed" : "pointer",
          fontWeight: "bold"
        }}
      >
        {hasVoted ? "Vote Cast" : `Vote for ${agent}`}
      </button>
    </div>
  );
}