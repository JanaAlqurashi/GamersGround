import { BrowserRouter, Routes, Route } from "react-router-dom";
import Home from "./pages/Home";
import Login from "./pages/Login";

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Home />} />   {/* الصفحة الرئيسية */}
        <Route path="/Login" element={<Login />} />
        
      </Routes>
    </BrowserRouter>
  );
}

export default App;

//<Route path="/CreateAccount" element={<CreateAccount />} />