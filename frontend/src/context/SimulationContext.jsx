import { createContext, useContext, useState } from "react";
import { scenarios } from "../data/scenarios";

const SimulationContext = createContext(null);

export function SimulationProvider({ children }) {
  const [scenario, setScenario] = useState(scenarios.normal);

  return (
    <SimulationContext.Provider value={{ scenario, setScenario }}>
      {children}
    </SimulationContext.Provider>
  );
}

export function useSimulation() {
  const context = useContext(SimulationContext);

  if (!context) {
    throw new Error("useSimulation must be used inside SimulationProvider");
  }

  return context;
}
