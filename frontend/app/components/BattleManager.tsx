"use client";
import { useState } from "react";
import { useStore } from "jotai";
import { agentStateFamily } from "../state/agents";
import ConfidenceChart from "./ConfidenceChart";

export default function BattleManager() {
  const [agentsInBattle, setAgentsInBattle] = useState<string[]>([]);
  const [progress, setProgress] = useState(0);
  const [isUploading, setIsUploading] = useState(false);
  
  // NEW: State to hold the file before uploading, and to lock voting
  const [selectedFile, setSelectedFile] = useState<File | null>(null);
  const [hasVoted, setHasVoted] = useState(false);
  
  const store = useStore();

  const handleStartBattle = async () => {
    if (!selectedFile) return;
    
    setIsUploading(true);
    setProgress(0);
    setAgentsInBattle([]); 
    setHasVoted(false); // Reset voting for new battle

    const formData = new FormData();
    formData.append("file", selectedFile);
    
    const res = await fetch(`${process.env.NEXT_PUBLIC_BACKEND}/upload`, {
      method: "POST",
      body: formData,
    });
    
    const data = await res.json();
    startBattleStream(data.summary);
  };

  const startBattleStream = (summary: string) => {
    const eventSource = new EventSource(
      `${process.env.NEXT_PUBLIC_BACKEND}/battle?data_summary=${encodeURIComponent(summary)}`
    );

    const totalAgents = 3;

    eventSource.addEventListener("result", (event: any) => {
      const parsed = JSON.parse(event.data);
      
      setAgentsInBattle((prev) => {
        const next = Array.from(new Set([...prev, parsed.agent]));
        setProgress((next.length / totalAgents) * 100);
        if (next.length === totalAgents) setIsUploading(false);
        return next;
      });
      
      const finalConf = parsed.confidence;
      const history = [finalConf * 0.8, finalConf * 0.85, finalConf * 0.95, finalConf];
      
      store.set(agentStateFamily(parsed.agent), {
        advice: parsed.advice,
        confidenceHistory: history,
        progress: 100
      });
    });

    eventSource.onerror = () => {
      setIsUploading(false);
      eventSource.close();
    };
  };

  // Voting function
  const handleVote = async (agent: string) => {
    if (hasVoted) return; // Prevent multiple votes
    
    try {
      await fetch(`${process.env.NEXT_PUBLIC_BACKEND}/vote`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ agent: agent }),
      });
      setHasVoted(true);
      alert(`Successfully voted for the ${agent} agent!`);
    } catch (error) {
      console.error("Failed to vote", error);
    }
  };

  return (
    <div className="space-y-8" style={{ display: "flex", flexDirection: "column", gap: "2rem" }}>
      
      {/* --- UI SECTION --- */}
      <div>
        <div style={{ display: "flex", gap: "1rem", alignItems: "center" }}>
          <input 
            type="file" 
            accept=".csv" 
            onChange={(e) => e.target.files && setSelectedFile(e.target.files[0])} 
          />
          
          <button 
            onClick={handleStartBattle}
            disabled={!selectedFile || isUploading}
            style={{
              padding: "10px 20px",
              backgroundColor: !selectedFile || isUploading ? "#ccc" : "#0070f3",
              color: "white",
              border: "none",
              borderRadius: "5px",
              cursor: !selectedFile || isUploading ? "not-allowed" : "pointer"
            }}
          >
            {isUploading ? 'Analyzing...' : 'Start Battle'}
          </button>
        </div>

        {/* Progress Bar */}
        {(progress > 0 || isUploading) && (
          <div style={{ width: "100%", backgroundColor: "#eee", height: "10px", marginTop: "1rem", borderRadius: "5px" }}>
            <div style={{ width: `${Math.max(progress, 5)}%`, backgroundColor: "#0070f3", height: "100%", borderRadius: "5px", transition: "width 0.5s" }}></div>
          </div>
        )}
      </div>

      {/* --- CHARTS SECTION --- */}
      <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(300px, 1fr))", gap: "2rem" }}>
        {agentsInBattle.map((agent) => (
          <ConfidenceChart 
            key={agent} 
            agent={agent} 
            onVote={handleVote} 
            hasVoted={hasVoted} 
          />
        ))}
      </div>
    </div>
  );
}