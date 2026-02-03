import { BrowserRouter, Routes, Route } from "react-router-dom";
import Home from "./components/pages/Home.jsx";
import Rouming from "./components/pages/Rouming.jsx";
import Help from "./components/pages/Help.jsx"
import Buisness from "./components/pages/Buisness.jsx";
import Buisness from "./components/pages/Buisness.jsx";

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/rouming" element={<Rouming />} />
        <Route path="/help" element={<Help />}></Route>
      </Routes>
    </BrowserRouter>
  );
}

export default App;
