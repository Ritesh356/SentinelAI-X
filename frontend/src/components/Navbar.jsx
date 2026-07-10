import { Bell, Search } from "lucide-react";

function Navbar() {
  return (
    <header className="h-20 border-b border-slate-800 flex items-center justify-between px-8 bg-slate-950">

      <h2 className="text-2xl font-semibold">
        Mission Control
      </h2>

      <div className="flex items-center gap-5">

        <Search />

        <Bell />

        <div className="w-11 h-11 rounded-full bg-blue-600"></div>

      </div>

    </header>
  );
}

export default Navbar;