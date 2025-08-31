import React from "react";

const blogs = [
  {
    date: "Apr 18, 2024",
    title: "CM Fixed Income: Exiting Banking & PSU",
    snippet: "We are increasing the duration of the portfolio...",
    link: "#"
  },
  {
    date: "Apr 05, 2024",
    title: "Craftsman Automation: Growth Amid Headwinds",
    snippet: "Craftsman excels in making automotive components...",
    link: "#"
  },
  {
    date: "Apr 03, 2024",
    title: "Focused Way of Investing",
    snippet: "FY24 brought us a 42% gain, setting the tone for FY25...",
    link: "#"
  }
];

export default function Home() {
  return (
    <div className="p-6">
      <h1 className="text-2xl font-semibold mb-6">Latest Posts</h1>

      <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
        {blogs.map((b, i) => (
          <div
            key={i}
            className="p-6 border rounded-2xl shadow hover:shadow-md transition"
          >
            <p className="text-sm text-gray-500 mb-1">{b.date}</p>
            <h2 className="text-lg font-bold text-gray-800 mb-2">{b.title}</h2>
            <p className="text-gray-600 mb-3">{b.snippet}</p>
            <a href={b.link} className="text-blue-600 font-medium">
              Read full post →
            </a>
          </div>
        ))}
      </div>
    </div>
  );
}
