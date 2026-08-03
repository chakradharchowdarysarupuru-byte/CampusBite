import {
  QrCode,
  RefreshCw,
  ClipboardList,
} from "lucide-react";

type Props = {
  onScan: () => void;
  onRefresh: () => void;
};

function KitchenActions({
  onScan,
  onRefresh,
}: Props) {
  return (
    <div className="grid gap-5 md:grid-cols-3">

      <button
        onClick={onScan}
        className="flex items-center gap-4 rounded-3xl bg-gradient-to-r from-emerald-500 to-teal-500 p-6 text-left text-white shadow-lg transition hover:scale-105"
      >
        <QrCode size={32} />

        <div>
          <p className="font-bold">
            Scan QR
          </p>

          <p className="text-sm text-emerald-100">
            Complete Pickup
          </p>
        </div>
      </button>

      <button
        onClick={onRefresh}
        className="flex items-center gap-4 rounded-3xl bg-white p-6 shadow-lg transition hover:scale-105"
      >
        <RefreshCw size={32} />

        <div>
          <p className="font-bold">
            Refresh Orders
          </p>

          <p className="text-sm text-slate-500">
            Reload Kitchen
          </p>
        </div>
      </button>

      <div className="flex items-center gap-4 rounded-3xl bg-white p-6 shadow-lg">

        <ClipboardList size={32} />

        <div>

          <p className="font-bold">
            Live Kitchen
          </p>

          <p className="text-sm text-slate-500">
            Auto refresh every 5 sec
          </p>

        </div>

      </div>

    </div>
  );
}

export default KitchenActions;