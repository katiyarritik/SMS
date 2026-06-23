import { BrowserRouter, Routes, Route } from "react-router-dom";


import Navbar from "./components/Navbar";


import Home from "./pages/Home";
import Dashboard from "./pages/Dashboard";
import Students from "./pages/Students";
import Attendance from "./pages/Attendance";
import Results from "./pages/Results";
import About from "./pages/About";
import Contact from "./pages/Contact";


function App() {
  return (
    <BrowserRouter>

      <Navbar />

      <Routes>

        <Route path="/" element={<Home/>} />

        <Route
          path="/dashboard"
          element={<Dashboard />}
        />

        <Route
          path="/students"
          element={<Students />}
        />

        <Route
          path="/attendance"
          element={<Attendance />}
        />

        <Route
          path="/results"
          element={<Results />}
        />

        <Route
          path="/about"
          element={<About />}
        />

          <Route
          path="/contact"
          element={<Contact />}
        />

        

      </Routes>

    </BrowserRouter>
  );
}

export default App;