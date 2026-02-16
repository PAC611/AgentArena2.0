from langgraph.graph import StateGraph
from typing import TypedDict
import asyncio
from .agents import run_agent

class AgentState(TypedDict):
    data_summary: str
    results: dict

async def conservative_node(state: AgentState):
    result = await run_agent("conservative", state["data_summary"])
    state["results"]["conservative"] = result
    return state

async def aggressive_node(state: AgentState):
    result = await run_agent("aggressive", state["data_summary"])
    state["results"]["aggressive"] = result
    return state

async def balanced_node(state: AgentState):
    result = await run_agent("balanced", state["data_summary"])
    state["results"]["balanced"] = result
    return state

def build_graph():
    builder = StateGraph(AgentState)

    builder.add_node("conservative", conservative_node)
    builder.add_node("aggressive", aggressive_node)
    builder.add_node("balanced", balanced_node)

    builder.set_entry_point("conservative")
    builder.add_edge("conservative", "aggressive")
    builder.add_edge("aggressive", "balanced")

    builder.set_finish_point("balanced")

    return builder.compile()
