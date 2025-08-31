import React, { useEffect, useState } from "react";
import { loadPortfolioData } from "../data/portfolioData";
import {
  LineChart,
  Line,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  Legend,
  ResponsiveContainer,
  BarChart,
  Bar
} from "recharts";

const Portfolio = () => {
  const [data, setData] = useState([]);

  useEffect(() => {
    loadPortfolioData().then((d) => {
      console.log("Processed Portfolio Data:", d.slice(0, 20)); // Debug first 20 rows
      setData(d);
    });
  }, []);

  if (data.length === 0) {
    return <p className="text-center mt-10">Loading portfolio data...</p>;
  }

  return (
    <div className="p-6 space-y-10">
      <h1 className="text-3xl font-bold text-center">Portfolio Statistics</h1>

      {/* === Trading Returns Table === */}
      <div className="bg-white shadow-lg rounded-2xl p-4 overflow-x-auto">
        <h2 className="text-xl font-semibold mb-4">Monthly Returns</h2>
        <table className="table-auto w-full border-collapse border">
          <thead>
            <tr className="bg-gray-200">
              <th className="border p-2">Date</th>
              <th className="border p-2">NAV</th>
              <th className="border p-2">Return %</th>
              <th className="border p-2">Drawdown %</th>
            </tr>
          </thead>
          <tbody>
            {data.slice(0, 20).map((row, idx) => (
              <tr key={idx} className="text-center">
                <td className="border p-2">{row.Date}</td>
                <td className="border p-2">{row.NAV.toFixed(2)}</td>
                <td
                  className={`border p-2 ${
                    row.Return >= 0 ? "text-green-600" : "text-red-600"
                  }`}
                >
                  {row.Return.toFixed(2)}%
                </td>
                <td className="border p-2 text-red-600">
                  {row.Drawdown.toFixed(2)}%
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {/* === Equity Curve Chart === */}
      <div className="bg-white shadow-lg rounded-2xl p-4">
        <h2 className="text-xl font-semibold mb-4">Equity Curve</h2>
        <ResponsiveContainer width="100%" height={400}>
          <LineChart data={data}>
            <CartesianGrid strokeDasharray="3 3" />
            <XAxis dataKey="Date" hide />
            <YAxis />
            <Tooltip />
            <Legend />
            <Line type="monotone" dataKey="NAV" stroke="#2563eb" dot={false} />
          </LineChart>
        </ResponsiveContainer>
      </div>

      {/* === Drawdown Chart === */}
      <div className="bg-white shadow-lg rounded-2xl p-4">
        <h2 className="text-xl font-semibold mb-4">Drawdown</h2>
        <ResponsiveContainer width="100%" height={400}>
          <BarChart data={data}>
            <CartesianGrid strokeDasharray="3 3" />
            <XAxis dataKey="Date" hide />
            <YAxis />
            <Tooltip />
            <Bar dataKey="Drawdown" fill="#dc2626" />
          </BarChart>
        </ResponsiveContainer>
      </div>
    </div>
  );
};

export default Portfolio;
