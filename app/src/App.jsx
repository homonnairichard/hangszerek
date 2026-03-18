import { Routes, Route } from "react-router-dom";
import Home from "./pages/Home";
import UjHangszerek from "./pages/UjHangszerek";
import Hangszerek from "./pages/Hangszerek";

function App() {
  return (
    <Routes>
      <Route path="/" element={<Home />} />
      <Route path="/instruments/:id" element={<Hangszerek />} />
      <Route path="/uj-hangszer" element={<UjHangszerek />} />
    </Routes>
  );
}

export default App;