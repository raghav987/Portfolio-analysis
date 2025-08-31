import React from "react";

export default function TradingReturnsTable({ data }) {
  if (!data || data.length === 0) return <p>No data available</p>;

  const years = [...new Set(data.map(d => d.Year))];
  const months = [
    "Jan","Feb","Mar","Apr","May","Jun",
    "Jul","Aug","Sep","Oct","Nov","Dec"
  ];

  return (
    <div className="p-4 border rounded-2xl shadow mb-6">
      <h2 className="text-lg font-semibold mb-4">Monthly Returns (%)</h2>
      <table className="w-full text-center border-collapse">
        <thead>
          <tr className="bg-gray-100">
            <th className="p-2 border">Year</th>
            {months.map(m => (
              <th key={m} className="p-2 border">{m}</th>
            ))}
          </tr>
        </thead>
        <tbody>
          {years.map(year => (
            <tr key={year}>
              <td className="p-2 border font-semibold">{year}</td>
              {months.map(month => {
                const cell = data.find(d => d.Year === year && d.Month === month);
                const value = cell ? Number(cell.Return).toFixed(2) : "";
                const bg =
                  value > 0 ? "bg-green-100 text-green-700" :
                  value < 0 ? "bg-red-100 text-red-700" : "";
                return (
                  <td key={month} className={`p-2 border ${bg}`}>
                    {value ? `${value}%` : "-"}
                  </td>
                );
              })}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
