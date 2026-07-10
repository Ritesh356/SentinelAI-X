import MainLayout from "../../layouts/MainLayout";
import PlantMap from "../../components/plant/PlantMap";
import SensorPanel from "../../components/plant/SensorPanel";
import AIPredictionPanel from "../../components/ai/AIPredictionPanel";
import MachineHealthPanel from "../../components/plant/MachineHealthPanel";

function DigitalTwin() {
  return (
    <MainLayout>
      <div className="space-y-8">
        <div>
          <h1 className="text-4xl font-bold">Digital Twin</h1>

          <p className="text-slate-400 mt-2">
            Real-time Industrial Plant Visualization
          </p>
        </div>

        <div className="grid lg:grid-cols-3 gap-8">
          <div className="lg:col-span-2">
            <PlantMap />
          </div>

          <div className="space-y-8">
            <SensorPanel />

            <MachineHealthPanel />

            <AIPredictionPanel />
          </div>
        </div>
      </div>
    </MainLayout>
  );
}

export default DigitalTwin;
