import MainLayout from "../../layouts/MainLayout";

function Settings() {
  return (
    <MainLayout>
      <div className="space-y-8">

        <div>
          <h1 className="text-4xl font-bold text-white">
            Settings
          </h1>

          <p className="text-slate-400 mt-2">
            Configure your SentinelAI-X platform.
          </p>
        </div>

        <div className="bg-slate-900 border border-slate-800 rounded-2xl p-8 space-y-6">

          <div>
            <label className="block mb-2">Plant Name</label>
            <input
              className="w-full bg-slate-950 border border-slate-700 rounded-xl p-3"
              defaultValue="ABC Manufacturing Plant"
            />
          </div>

          <div>
            <label className="block mb-2">
              AI Prediction Interval
            </label>

            <select className="w-full bg-slate-950 border border-slate-700 rounded-xl p-3">
              <option>5 Seconds</option>
              <option>10 Seconds</option>
              <option>30 Seconds</option>
            </select>
          </div>

          <button className="bg-cyan-500 hover:bg-cyan-600 px-8 py-3 rounded-xl">
            Save Settings
          </button>

        </div>

      </div>
    </MainLayout>
  );
}

export default Settings;