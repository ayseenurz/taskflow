import { BrowserRouter, Routes, Route } from "react-router-dom";

import Sidebar from "./components/Sidebar/Sidebar";
import Dashboard from "./pages/Dashboard";

import "./App.css";

function App() {
  return (
    <BrowserRouter>
      <div className="app">
        <Sidebar />

        <Routes>
          <Route path="/" element={<Dashboard />} />
          <Route path="/tasks" element={<h1>My Tasks</h1>} />
          <Route path="/today" element={<h1>Today</h1>} />
          <Route path="/upcoming" element={<h1>Upcoming</h1>} />
          <Route path="/completed" element={<h1>Completed</h1>} />
        </Routes>
      </div>
    </BrowserRouter>
  );
}

export default App;