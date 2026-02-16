agent_memory = {
    "conservative": {"votes": 0, "success_rate": 0.5},
    "aggressive": {"votes": 0, "success_rate": 0.5},
    "balanced": {"votes": 0, "success_rate": 0.5},
}

def record_vote(agent):
    agent_memory[agent]["votes"] += 1
    return agent_memory[agent]
