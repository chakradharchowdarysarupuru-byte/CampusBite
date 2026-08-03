import { useEffect, useState } from "react";

type Settings = {
  collegeName: string;
  canteenName: string;
  openingTime: string;
  closingTime: string;
};

function SettingsPage() {
  const [settings, setSettings] = useState<Settings>({
    collegeName: "",
    canteenName: "",
    openingTime: "",
    closingTime: "",
  });

  const [saving, setSaving] = useState(false);

  useEffect(() => {
    const fetchSettings = async () => {
      try {
        const response = await fetch(
          "http://localhost:5000/api/settings"
        );

        const data = await response.json();

        if (data.success) {
          setSettings(data.settings);
        }
      } catch (error) {
        console.error(error);
      }
    };

    fetchSettings();
  }, []);

  const saveSettings = async () => {
    try {
      setSaving(true);

      const response = await fetch(
        "http://localhost:5000/api/settings",
        {
          method: "PUT",
          headers: {
            "Content-Type": "application/json",
          },
          body: JSON.stringify(settings),
        }
      );

      const data = await response.json();

      if (data.success) {
        alert("✅ Settings saved successfully!");
      }
    } catch (error) {
      console.error(error);
      alert("❌ Failed to save settings.");
    } finally {
      setSaving(false);
    }
  };

  return (
    <div>

      <h1 className="mb-8 text-3xl font-bold text-slate-800">
        Settings
      </h1>

      <div className="space-y-6">

        <div className="rounded-2xl bg-white p-6 shadow">

          <h2 className="text-xl font-bold">
            College Information
          </h2>

          <div className="mt-5 grid gap-4 md:grid-cols-2">

            <input
              type="text"
              value={settings.collegeName}
              onChange={(e) =>
                setSettings({
                  ...settings,
                  collegeName: e.target.value,
                })
              }
              className="rounded-lg border p-3"
            />

            <input
              type="text"
              value={settings.canteenName}
              onChange={(e) =>
                setSettings({
                  ...settings,
                  canteenName: e.target.value,
                })
              }
              className="rounded-lg border p-3"
            />

          </div>

        </div>

        <div className="rounded-2xl bg-white p-6 shadow">

          <h2 className="text-xl font-bold">
            Business Hours
          </h2>

          <div className="mt-5 grid gap-4 md:grid-cols-2">

            <input
              type="time"
              value={settings.openingTime}
              onChange={(e) =>
                setSettings({
                  ...settings,
                  openingTime: e.target.value,
                })
              }
              className="rounded-lg border p-3"
            />

            <input
              type="time"
              value={settings.closingTime}
              onChange={(e) =>
                setSettings({
                  ...settings,
                  closingTime: e.target.value,
                })
              }
              className="rounded-lg border p-3"
            />

          </div>

        </div>

        <div className="rounded-2xl bg-white p-6 shadow">

          <button
            onClick={saveSettings}
            disabled={saving}
            className="rounded-lg bg-emerald-500 px-6 py-3 font-semibold text-white transition hover:bg-emerald-600 disabled:opacity-50"
          >
            {saving ? "Saving..." : "Save Settings"}
          </button>

        </div>

      </div>

    </div>
  );
}

export default SettingsPage;