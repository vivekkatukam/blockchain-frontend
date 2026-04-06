import { BrowserRouter, Routes, Route } from "react-router-dom";
import Navbar from "./components/Navbar";
import Home from "./pages/Home";
import Register from "./pages/Register";
import Verify from "./pages/Verify";
import Chain from "./pages/Chain";
import Identities from "./pages/Identities";

function App() {
  return (
    <BrowserRouter>
      <Navbar />
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/register" element={<Register />} />
        <Route path="/verify" element={<Verify />} />
        <Route path="/chain" element={<Chain />} />
        <Route path="/identities" element={<Identities />} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;