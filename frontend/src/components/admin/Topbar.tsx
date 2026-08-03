type TopbarProps = {
  setActivePage: (page: string) => void;
};

function Topbar({ setActivePage }: TopbarProps) {
  return (
    <header className="flex items-center justify-between border-b bg-white px-6 py-4 shadow-sm">
      <div>
        <h1 className="text-2xl font-bold text-slate-800">
          Admin Dashboard
        </h1>

        <p className="text-sm text-slate-500">
          Welcome back, Administrator
        </p>
      </div>

      <button
        onClick={() => setActivePage("settings")}
        className="rounded-xl bg-emerald-600 px-5 py-2.5 font-semibold text-white transition hover:bg-emerald-700"
      >
        Profile
      </button>
    </header>
  );
}

export default Topbar;