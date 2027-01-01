import { BrowserRouter, Routes, Route } from "react-router-dom";

import Sidebar from "./components/Sidebar/Sidebar";

import Dashboard from "./pages/Dashboard";
import MyTasks from "./pages/MyTasks";
import Today from "./pages/Today";
import Upcoming from "./pages/Upcoming";
import Completed from "./pages/Completed";
import Calendar from "./pages/Calendar";
import Analytics from "./pages/Analytics";

import { TaskProvider } from "./context/TaskContext";

import "./App.css";

function App() {
  return (
    <BrowserRouter>
      <TaskProvider>
        <div className="app">
          <Sidebar />

          <Routes>
            <Route path="/" element={<Dashboard />} />
            <Route path="/tasks" element={<MyTasks />} />
            <Route path="/today" element={<Today />} />
            <Route path="/upcoming" element={<Upcoming />} />
            <Route path="/completed" element={<Completed />} />
            <Route path="/calendar" element={<Calendar />} />
            <Route path="/analytics" element={<Analytics />} />
          </Routes>
        </div>
      </TaskProvider>
    </BrowserRouter>
  );
}

export default App;
