import { BrowserRouter, Routes, Route } from "react-router-dom";
import Home from "./pages/Home";
import Login from "./pages/Login";
import CreateAccount from "./pages/createAccount";
import ScoutproInfo from "./pages/scoutproInfo";
import ScoutProfile from "./pages/ScoutProfile";


function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Home />} />   {/* الصفحة الرئيسية */}
        <Route path="/Login" element={<Login />} />
         <Route path="/CreateAccount" element={<CreateAccount />} />
         <Route path="/ScoutproInfo" element={<ScoutproInfo />} />
         <Route path="/ScoutProfile" element={<ScoutProfile />} />
        
      </Routes>
    </BrowserRouter>
  );
}

export default App;

//<Route path="/CreateAccount" element={<CreateAccount />} />