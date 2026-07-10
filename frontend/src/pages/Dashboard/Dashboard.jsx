import MainLayout from "../../layouts/MainLayout";

import StatsCard from "../../components/dashboard/StatsCard";
import RiskGauge from "../../components/dashboard/RiskGauge";
import LiveChart from "../../components/dashboard/LiveChart";
import PlantMap from "../../components/plant/PlantMap"; // ✅ Fixed Path
import IncidentTimeline from "../../components/dashboard/IncidentTimeline";
import AICopilot from "../../components/dashboard/AICopilot";
import SystemHealth from "../../components/dashboard/SystemHealth";
import SimulationPanel from "../../components/dashboard/SimulationPanel";
import NotificationPanel from "../../components/dashboard/NotificationPanel";
import QuickActions from "../../components/dashboard/QuickActions";
import WeatherWidget from "../../components/dashboard/WeatherWidget";
import CCTVGrid from "../../components/dashboard/CCTVGrid";
import SensorPanel from "../../components/dashboard/SensorPanel"; // ✅ Added
import MachineHealthPanel from "../../components/dashboard/MachineHealthPanel"; // ✅ Added
import AIPredictionPanel from "../../components/ai/AIPredictionPanel";

import { TriangleAlert, Users, Cpu, Bell } from "lucide-react";

function Dashboard() {
  return (
    <MainLayout>
      <div className="space-y-8">
        {/* Heading */}

        <div>
          <h1 className="text-5xl font-bold text-white">Mission Control</h1>

          <p className="text-slate-400 mt-2">
            AI Powered Industrial Safety Intelligence Platform
          </p>
        </div>

        {/* Stats */}

        <div className="grid gap-6 md:grid-cols-2 xl:grid-cols-4">
          <StatsCard
            title="Current Risk"
            value={86}
            unit="%"
            color="text-red-500"
            subtitle="High Risk"
            icon={<TriangleAlert size={28} />}
          />

          <StatsCard
            title="Workers"
            value={148}
            color="text-green-400"
            subtitle="12 Active"
            icon={<Users size={28} />}
          />

          <StatsCard
            title="Sensors"
            value={512}
            color="text-cyan-400"
            subtitle="Realtime"
            icon={<Cpu size={28} />}
          />

          <StatsCard
            title="Alerts"
            value={6}
            color="text-yellow-400"
            subtitle="2 Critical"
            icon={<Bell size={28} />}
          />
        </div>

        {/* Risk + AI */}

        <div className="grid lg:grid-cols-3 gap-6">
          <RiskGauge />

          <div className="lg:col-span-2 bg-slate-900 rounded-2xl border border-slate-800 p-6">
            <h2 className="text-2xl font-bold mb-5">AI Decision Engine</h2>

            <div className="space-y-4">
              <Status text="Checking Gas Sensors..." />

              <Status text="Checking Worker Locations..." />

              <Status text="Checking Equipment Health..." />

              <Status text="Checking Active Work Permits..." />

              <Status text="Compound Risk Detected" danger />
            </div>
          </div>
        </div>

        {/* Live Chart */}

        <LiveChart />

        {/* Plant */}

        <PlantMap />

        {/* Sensor + AI */}

        <div className="grid lg:grid-cols-3 gap-6">
          <SensorPanel />

          <MachineHealthPanel />

          <AIPredictionPanel />
        </div>

        {/* Notifications */}

        <div className="grid lg:grid-cols-2 gap-6">
          <NotificationPanel />

          <QuickActions />
        </div>

        {/* Weather */}

        <div className="grid lg:grid-cols-2 gap-6">
          <WeatherWidget />

          <CCTVGrid />
        </div>

        {/* Timeline */}

        <IncidentTimeline />

        {/* System */}

        <SystemHealth />

        {/* Simulation */}

        <SimulationPanel />

        {/* AI */}

        <AICopilot />
      </div>
    </MainLayout>
  );
}

function Status({ text, danger = false }) {
  return (
    <div
      className={`rounded-xl border p-4 ${
        danger
          ? "border-red-500 bg-red-500/10 text-red-400"
          : "border-green-500 bg-green-500/10 text-green-400"
      }`}
    >
      {text}
    </div>
  );
}

export default Dashboard;
