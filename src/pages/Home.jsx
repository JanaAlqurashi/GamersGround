import { useState } from "react";
import { useNavigate } from "react-router-dom";
import gamersground from "../assets/gamersground.png";
import login from "../assets/login.png";
import CreateAccountlogo from "../assets/CreateAccountlogo.png";


function Home(){
  const [isLoginHovered, setIsLoginHovered] = useState(false);
  const [isCreateAccountHovered, setIsCreateAccountHovered] = useState(false);
   
  const navigate = useNavigate();

  const handleLoginClick = () => {
    console.log("Navigate to login");
    navigate("/Login");
  };

  const handleCreateAccountClick = () => {
    console.log("Navigate to create account");
   navigate("/CreateAccount");
  };

  function handleContactSupportClick() {
    console.log("Navigate to contact support");
     console.log(gamersground);
  
  }
 

  return (
   <div className="min-h-screen flex items-center justify-center bg-black">
   <div className="w-[375px] h-[812px] bg-white rounded-[10px] shadow-2xl overflow-hidden border border-gray-300">

        <div className="relative w-[375px] min-h-screen border-0 border-none">
          <main className="w-[375px] min-h-screen flex flex-col bg-white border-0 border-none">
            
            <header className="ml-[11px] w-[353px] h-[204px] relative mt-[13px]">
              <div className="absolute top-[-13px] left-[-11px] w-[375px] h-[229px] bg-[#e3ecff] rounded-[12px] shadow-[0px_8px_24px_#00000040] blur-[2px]" />
              
              <img
                className="absolute top-[18px] left-[46px] w-[259px] h-[138px]"
                alt="Gamers Ground Logo"
                src={gamersground}
              />

              <p className="absolute top-[152px] left-[13px] w-[327px] text-neutral-600 text-base text-center leading-[26px]">
                Please choose one of the following options to continue
              </p>
            </header>

            
            <section className="flex-1 mt-3 flex flex-col bg-white overflow-hidden pt-6 pb-10 shadow-[0px_8px_24px_#00000040]">
              
              <article className="ml-6 w-[327px] h-[172px] mt-11 flex flex-col gap-4 bg-[#e3ecff] rounded-2xl border-2 border-solid border-neutral-900">
                <div className="ml-[26px] w-[275px] mt-[26px] flex gap-4">
                  <div className="w-12 h-12 flex bg-white rounded-xl items-center justify-center">
                    <img
                      src={login}
                      alt=""
                      className="w-5 h-5"
                    />
                  </div>

                  <div className="w-[211px] h-[52px] flex flex-col gap-[3px]">
                    <h2 className="text-[#094379] text-lg leading-7">
                      Login
                    </h2>

                    <p className="text-[#6481ad] text-sm leading-5">
                      Access your existing account
                    </p>
                  </div>
                </div>

               <button
                            onClick={handleLoginClick}
                           className="ml-[26px] w-[275px] h-[52px] flex items-center justify-center gap-2 rounded-2xl bg-gradient-to-r from-blue-900 to-[#08223E] text-white shadow-lg transition-transform duration-200 hover:scale-[1.02] active:scale-95"
                             onMouseEnter={() => setIsLoginHovered(true)}
                             onMouseLeave={() => setIsLoginHovered(false)}
                         >
                             Continue to Login
                         </button>
              </article>

              <article className="ml-6 w-[327px] h-[189px] mt-[20px] flex">
                <div className="w-[327px] h-[172px] flex flex-col gap-4 bg-[#e3ecff] rounded-2xl border-2 border-solid border-neutral-900">
                  
                  <div className="ml-[26px] w-[275px] mt-[26px] flex gap-4">
                    <div className="w-12 h-12 flex bg-[#307acf] rounded-xl items-center justify-center">
                      <img
                        src={CreateAccountlogo}
                        alt=""
                        className="w-5 h-5"
                      />
                    </div>

                    <div className="w-[211px] h-[52px] flex flex-col gap-[3px]">
                      <h2 className="text-neutral-900 text-lg leading-7">
                        Create Account
                      </h2>

                      <p className="text-neutral-600 text-sm leading-5">
                        Register as a new user
                      </p>
                    </div>
                  </div>

                  <button
                    className="ml-[26px] w-[275px] h-[52px] flex items-center justify-center gap-2 rounded-2xl bg-gradient-to-r from-blue-900 to-[#08223E] text-white shadow-lg transition-transform duration-200 hover:scale-[1.02] active:scale-95"
                    onClick={handleCreateAccountClick}
                    onMouseEnter={() => setIsCreateAccountHovered(true)}
                    onMouseLeave={() => setIsCreateAccountHovered(false)}
                  >
                    Get Started
                  </button>
                </div>
              </article>

              <div className="ml-6 w-[327px] mt-[60px] flex justify-center">
                <p className="text-sm text-center">
                  <span className="text-neutral-500">Need help?</span>
                  <button
                    className="text-neutral-900 cursor-pointer hover:underline ml-1"
                    onClick={handleContactSupportClick}
                  >
                    Contact Support
                  </button>
                </p>
              </div>

            </section>

          </main>
        </div>
      </div>

    </div>
  );
}

export default Home;
