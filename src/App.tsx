import {
  BrowserRouter as Router,
  Routes,
  Route,
  Navigate,
} from "react-router-dom";
import "./App.css";
import Layout from "./components/Layout";
import Homepage from "./components/pages/Homepage";
import Basic from "./components/pages/tier/Basic";
import Business from "./components/pages/tier/Business";
import Entrepreneur from "./components/pages/tier/Entrepreneur";
import Login from "./components/pages/LoginPage";

function App() {
  return (
    <Router>
      <Routes>
        <Route element={<Layout />}>
          <Route path="/" element={<Homepage />} />
        </Route>
        <Route path="/basic" element={<Basic />} />
        <Route path="/business" element={<Business />} />
        <Route path="/entrepreneur" element={<Entrepreneur />} />
        <Route path="/login" element={<Login />} />
        <Route path="*" element={<Navigate to="/" replace />} />
      </Routes>
    </Router>
  );
}

export default App;
