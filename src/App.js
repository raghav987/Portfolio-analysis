import { BrowserRouter as Router, Routes, Route, Link } from "react-router-dom";
import Home from "./pages/Home";
import Portfolio from "./pages/Portfolio";

function App() {
  return (
    <Router>
      <div className="flex">
        <aside className="w-60 h-screen bg-gray-100 p-4">
          <h2 className="text-xl font-bold mb-6">Capitalmind</h2>
          <nav className="flex flex-col gap-3">
            <Link to="/">Home</Link>
            <Link to="/portfolio">Portfolios</Link>
          </nav>
        </aside>
        <main className="flex-1 p-6">
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/portfolio" element={<Portfolio />} />
          </Routes>
        </main>
      </div>
    </Router>
  );
}

export default App;
