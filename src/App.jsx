import { HashRouter as Router, Routes, Route } from "react-router-dom";
import { InterviewProvider } from "./context/InterviewContext";
import Navbar from "./components/Navbar";
import Home from "./pages/Home";
import RoleSelect from "./pages/RoleSelect";
import Interview from "./pages/Interview";
import Results from "./pages/Results";

function App() {
  return (
    <InterviewProvider>
      <Router>
        <div className="min-h-screen text-text-primary font-[Inter]">
          <Navbar />
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/roles" element={<RoleSelect />} />
            <Route path="/interview" element={<Interview />} />
            <Route path="/results" element={<Results />} />
            <Route path="/features" element={<Home />} />
          </Routes>
        </div>
      </Router>
    </InterviewProvider>
  );
}

export default App;
