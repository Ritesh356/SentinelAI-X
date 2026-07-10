import { CloudSun } from "lucide-react";

function WeatherWidget() {
  return (
    <div className="bg-slate-900 border border-slate-800 rounded-2xl p-6">
      <div className="flex justify-between items-center">

        <div>

          <h2 className="text-xl font-bold">
            Weather
          </h2>

          <p className="text-gray-400 mt-2">
            Industrial Zone
          </p>

          <h1 className="text-5xl font-bold mt-6">
            32°C
          </h1>

          <p className="text-green-400 mt-2">
            Clear Sky
          </p>

        </div>

        <CloudSun
          size={70}
          className="text-yellow-400"
        />

      </div>
    </div>
  );
}

export default WeatherWidget;