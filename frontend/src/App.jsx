import { BrowserRouter, Routes, Route } from "react-router-dom";

import Dashboard from "./pages/Dashboard/Dashboard";
import Workers from "./pages/Workers/Workers";
import DigitalTwin from "./pages/DigitalTwin/DigitalTwin";
import Simulation from "./pages/Simulation/Simulation";
import Reports from "./pages/Reports/Reports";
import Copilot from "./pages/Copilot/Copilot";
import Settings from "./pages/Settings/Settings";
import AICopilot from "./pages/AICopilot/AICopilot";

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Dashboard />} />
        <Route path="/workers" element={<Workers />} />
        <Route path="/digital-twin" element={<DigitalTwin />} />
        <Route path="/simulation" element={<Simulation />} />
        <Route path="/reports" element={<Reports />} />
        <Route path="/settings" element={<Settings />} />
        <Route path="/workers" element={<Workers />} />
        <Route path="/digital-twin" element={<DigitalTwin />} />
        <Route path="/copilot" element={<Copilot />} />
        <Route path="/ai-copilot" element={<AICopilot />} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;