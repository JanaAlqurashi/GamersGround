import { BrowserRouter, Routes, Route } from "react-router-dom";
import Home from "./pages/Home";
import Login from "./pages/Login";
import PlayerProfInfo from "./pages/PlayerProfInfo";
import SubmitTournament from "./pages/SubmitTournament";
import PlayerTournament from "./pages/PlayerTournament";

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Home />} />   {/* الصفحة الرئيسية */}
        <Route path="/Login" element={<Login />} />
         <Route path="/PlayerProfInfo" element={<PlayerProfInfo />} />
         <Route path="/PlayerTournament" element={<PlayerTournament />} />
         <Route path="/submitTournament" element={<SubmitTournament />} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;

//<Route path="/CreateAccount" element={<CreateAccount />} />