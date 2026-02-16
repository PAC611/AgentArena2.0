import { atom } from "jotai"
import { atomFamily } from "jotai/utils"

export const agentStateFamily = atomFamily((agent: string) =>
  atom({
    advice: "",
    confidenceHistory: [] as number[], // Array for the line chart
    progress: 0,
  })
)