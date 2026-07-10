import MainLayout from "../../layouts/MainLayout";
import {
  FileText,
  Download,
  ShieldCheck,
  TriangleAlert,
} from "lucide-react";

function Reports() {
  return (
    <MainLayout>
      <div className="space-y-8">

        <div>
          <h1 className="text-4xl font-bold text-white">
            Reports & Analytics
          </h1>

          <p className="text-slate-400 mt-2">
            AI Generated Industrial Safety Reports
          </p>
        </div>

        <div className="grid lg:grid-cols-4 gap-6">

          <Card
            icon={<FileText size={30} />}
            title="Reports"
            value="124"
            color="text-cyan-400"
          />

          <Card
            icon={<ShieldCheck size={30} />}
            title="Compliance"
            value="96%"
            color="text-green-400"
          />

          <Card
            icon={<TriangleAlert size={30} />}
            title="Incidents"
            value="12"
            color="text-red-400"
          />

          <Card
            icon={<Download size={30} />}
            title="Downloads"
            value="53"
            color="text-yellow-400"
          />

        </div>

        <div className="bg-slate-900 rounded-2xl border border-slate-800 p-6">

          <h2 className="text-2xl font-bold mb-6">
            Recent Reports
          </h2>

          <table className="w-full">

            <thead>

              <tr className="text-slate-400 border-b border-slate-700">

                <th className="p-4 text-left">Date</th>

                <th className="p-4 text-left">Type</th>

                <th className="p-4 text-left">Status</th>

                <th className="p-4 text-left">Action</th>

              </tr>

            </thead>

            <tbody>

              <Row
                date="08 Jul 2026"
                type="Gas Leak"
                status="Completed"
              />

              <Row
                date="07 Jul 2026"
                type="Fire Drill"
                status="Completed"
              />

              <Row
                date="06 Jul 2026"
                type="Explosion"
                status="Pending"
              />

              <Row
                date="05 Jul 2026"
                type="Electrical Fault"
                status="Completed"
              />

            </tbody>

          </table>

        </div>

      </div>
    </MainLayout>
  );
}

function Card({ icon, title, value, color }) {
  return (
    <div className="bg-slate-900 border border-slate-800 rounded-2xl p-6">

      <div className={color}>
        {icon}
      </div>

      <h2 className="mt-4 text-slate-400">
        {title}
      </h2>

      <h1 className={`text-4xl font-bold mt-2 ${color}`}>
        {value}
      </h1>

    </div>
  );
}

function Row({ date, type, status }) {
  return (
    <tr className="border-b border-slate-800 hover:bg-slate-800 transition">

      <td className="p-4">{date}</td>

      <td className="p-4">{type}</td>

      <td className="p-4">{status}</td>

      <td className="p-4">

        <button className="bg-cyan-500 hover:bg-cyan-600 px-4 py-2 rounded-lg">

          Download

        </button>

      </td>

    </tr>
  );
}

export default Reports;