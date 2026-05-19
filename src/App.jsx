import { BrowserRouter, Routes, Route } from "react-router-dom";
import Home from "./pages/Home";
import Login from "./pages/Login";
import PlayerProfInfo from "./pages/PlayerProfInfo";
import PlayerProfile from "./pages/PlayerProfile";
import SubmitTournament from "./pages/SubmitTournament";
import PlayerTournament from "./pages/PlayerTournament";
import CreateAccount from "./pages/CreateAccount";
import ScoutproInfo from "./pages/ScoutproInfo";
import ScoutProfile from "./pages/ScoutProfile";
import ChangePassword from "./pages/ChangePassword";
import TournamentCalendar from "./pages/tournamentCalendar";
import EditAccount from "./pages/EditAccount";
import SearchPage from "./pages/SearchPage";
import Notification from "./pages/Notification";
import FollowingPage from "./pages/FollowingPage";
import AddTournament from "./pages/AddTournament";
function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Home />} />   {/* الصفحة الرئيسية */}
        <Route path="/Login" element={<Login />} />
         <Route path="/PlayerProfInfo" element={<PlayerProfInfo />} />
         <Route path="/PlayerTournament" element={<PlayerTournament />} />
         <Route path="/submitTournament" element={<SubmitTournament />} />
         <Route path="/PlayerProfile" element={<PlayerProfile />} />
         <Route path="/CreateAccount" element={<CreateAccount />} />
         <Route path="/ScoutproInfo" element={<ScoutproInfo />} />
         <Route path="/ScoutProfile" element={<ScoutProfile />} />
         <Route path="/ChangePassword" element={<ChangePassword />} />
         <Route path="/tournamentCalendar" element={<TournamentCalendar />} />
         <Route path="/AddTournament" element={<AddTournament />} />
         <Route path="/EditAccount" element={<EditAccount />} />
         <Route path="/SearchPage" element={<SearchPage />} />
        <Route path="/Notification" element={<Notification />} />
        <Route path="/following" element={<FollowingPage />} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;

//<Route path="/CreateAccount" element={<CreateAccount />} />