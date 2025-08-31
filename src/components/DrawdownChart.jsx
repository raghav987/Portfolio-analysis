import React from "react";
import { AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from "recharts";

export default function DrawdownChart({ data }) {
  if (!data || data.length === 0) return <p>No data available</p>;

  return (
    <div className="p-4 border rounded-2xl shadow">
      <h2 className="text-lg font-semibold mb-4">Drawdown</h2>
      <ResponsiveContainer width="100%" height={300}>
        <AreaChart data={data}>
          <CartesianGrid strokeDasharray="3 3" />
          <XAxis dataKey="Date" tick={{ fontSize: 12 }} />
          <YAxis />
          <Tooltip />
          <Area
            type="monotone"
            dataKey="Drawdown"
            fill="#fca5a5"
            stroke="#dc2626"
          />
        </AreaChart>
      </ResponsiveContainer>
    </div>
  );
}
