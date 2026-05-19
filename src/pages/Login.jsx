import { useState } from "react";
import playerIcon from "../assets/player.png";
import api from "../api/";
import { useNavigate } from "react-router-dom";
import Arrow from "../assets/Arrow.png";

function Login() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const navigate = useNavigate();

   const goBack = () => {
     if (window.history.length > 1) {
        navigate(-1); 
    } else {
        navigate("/"); 
  }
};


  const handleLogin = async (e) => {
  e.preventDefault();
  
  try {
    const res = await api.post("/api/login", { email, password });

    

    const user = res.data?.user;
    if (!user) return;

    localStorage.setItem("token", res.data.token);
    localStorage.setItem("user", JSON.stringify(res.data.user));
    
    if (user.type === "player") {
      navigate(res.data.profile_completed ? "/PlayerProfile" : "/PlayerProfInfo");
    } else if (user.type === "scout") {
      navigate(res.data.profile_completed ? "/ScoutProfile" : "/ScoutproInfo");
    }
  } catch (err) {
    console.log(err);
    alert(err.response?.data?.message || "Error");
    alert("Invalid login");
  }
};
  
  return (
    <div className="min-h-screen flex items-center justify-center bg-black">
  <div className="w-[375px] h-[812px] bg-white rounded-[10px] shadow-2xl overflow-hidden border border-gray-300">

        <header className="w-full h-[61px] flex items-center bg-gradient-to-r from-blue-900 to-[#08223E] rounded-[10px] px-4 shadow-md">
          <button onClick={goBack} >
                  <img src={Arrow} alt="Back arrow" className="w-5 h-5 hover:scale-110" />
                  </button  >
          <h1 className="text-white text-xl font-bold ml-24 ">Gamers Ground</h1>
        </header>

        <main className="p-4 flex flex-col gap-6 overflow-y-auto mt-26">
          <section className=" bg-white p-6 rounded-lg border border-neutral-200 shadow-lg ">
            <div className="flex flex-col items-center mb-4">
              <div className="w-12 h-12 bg-gradient-to-r from-blue-900 to-[#08223E] rounded-full flex items-center justify-center mb-2">
                <img
                  src={playerIcon}
                  alt="Player"
                  className="w-6 h-6 object-contain "
                />
              </div>

              <h2 className="text-neutral-900 text-lg font-bold text-center">
                Login
              </h2>
              <p className="text-neutral-600 text-[10px] text-center mt-1">
                Access your gaming profile
              </p>
            </div>

            <form className="flex flex-col gap-4" onSubmit={handleLogin}>
              <div className="flex flex-col gap-1">
                <label
                  className="text-neutral-700 text-sm font-medium"
                  htmlFor="email"
                >
                  Email
                </label>
                <input
                  className="w-full bg-white rounded-md border border-neutral-300 h-10 px-3 text-neutral-900 outline-none focus:border-[#094379] focus:ring-1 focus:ring-[#094379] transition-all"
                  id="email"
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                />
              </div>

              <div className="flex flex-col gap-1">
                <label
                  className="text-neutral-700 text-sm font-medium"
                  htmlFor="password"
                >
                  Password
                </label>
                <input
                  className="w-full bg-white rounded-md border border-neutral-300 h-10 px-3 text-neutral-900 outline-none focus:border-[#094379] focus:ring-1 focus:ring-[#094379] transition-all"
                  id="password"
                  type="password"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                />
              </div>

              <button
                type="submit"
                className="w-full h-10 bg-gradient-to-r from-blue-900 to-[#08223E] text-white rounded-md font-bold hover:bg-[#0a4f8a] active:scale-95 transition-all shadow-md mt-2"
              >
                Login
              </button>
            </form>
          </section>

          <nav className="flex flex-col gap-2 pb-4">
            <a
              href="#"
              className="text-[#4e329c] text-sm text-center hover:underline font-medium"
            >
              Forgot Password?
            </a>
            <a
              href="/CreateAccount"
              className="text-[#4e329c] text-sm text-center hover:underline font-medium"
            >
              Create Account
            </a>
          </nav>
        </main>
      </div>
    </div>
  );
}


export default Login;