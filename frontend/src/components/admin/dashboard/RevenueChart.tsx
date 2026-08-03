import {
  ResponsiveContainer,
  LineChart,
  Line,
  CartesianGrid,
  XAxis,
  YAxis,
  Tooltip,
} from "recharts";

import SectionCard from "../../ui/SectionCard";

const data = [
  { name: "Mon", revenue: 1200 },
  { name: "Tue", revenue: 2100 },
  { name: "Wed", revenue: 1700 },
  { name: "Thu", revenue: 2600 },
  { name: "Fri", revenue: 3200 },
  { name: "Sat", revenue: 4200 },
  { name: "Sun", revenue: 3800 },
];

function RevenueChart() {
  return (
    <SectionCard title="Revenue Analytics">
      <div className="h-80">
        <ResponsiveContainer width="100%" height="100%">
          <LineChart data={data}>
            <CartesianGrid strokeDasharray="3 3" />

            <XAxis dataKey="name" />

            <YAxis />

            <Tooltip />

            <Line
              type="monotone"
              dataKey="revenue"
              stroke="#10b981"
              strokeWidth={4}
            />
          </LineChart>
        </ResponsiveContainer>
      </div>
    </SectionCard>
  );
}

export default RevenueChart;