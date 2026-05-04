import discord from "../assets/discord.png";
import div from "../assets/div.svg";
import dots from "../assets/dots.svg";
import org from "../assets/org.svg";
import stat from "../assets/stat.svg";
import insta from "../assets/insta.svg";
import snap from "../assets/snapchat.png";
import x from "../assets/x.svg";
import profile from "../assets/profile.png";
import search from "../assets/search.png";
import notify from "../assets/notify.svg";
import edit from "../assets/edit.svg";
import { useNavigate } from "react-router-dom";


function ScoutProfile(){
const navigate = useNavigate();
  /*const handleClick = (id) => {
    setActiveId(id);

    if (id === 1) navigate("/profile");
    if (id === 2) navigate("/search");
    if (id === 3) navigate("/notifications");
    if (id === 4) navigate("/statistics");
  };
  */
  const socialMediaButtons = [
    {
      id: 1,
      name: "X",
      icon: x,
      iconAlt: "X",
      width:"w-[79.84px]",
      iconClass: "ml-[24.4px] w-[23px] h-[22px] relative mt-[13px] bg-black",
      iconStyle:"absolute w-[100.00%] h-[93.40%] top-[3.30%] left-0",
      textClass: "ml-[7.9px] w-[56.07px] h-[20.11px]",
      gap: "gap-[3.5px]",
      marginLeft: "ml-[-7.6px]",
      
    },
    {
      id: 2,
      name: "Instagram",
      icon: insta,
      iconAlt: "Insta",
      width: "w-[79.84px]",
      iconClass: "ml-[24.4px] w-[23px] h-[22px] relative mt-[13px] bg-gray-200",
      iconStyle: "absolute w-[100.00%] h-[93.40%] top-[3.30%] left-0",
      textClass:"ml-[7.9px] w-[56.07px] h-[20.11px]",
      gap: "gap-[3.5px]",
      marginLeft: "ml-6",
    },
    {
      id: 3,
      name: "Snapchat",
      icon: snap,
      iconAlt: "Snap",
      width: "w-[79.84px]",
      iconClass: "ml-[24.4px] w-[23px] h-[22px] relative mt-[13px] bg-gray-200",
      iconStyle: "absolute w-[100.00%] h-[93.40%] top-[3.30%] left-0",
      textClass: "ml-[7.9px] w-[56.07px] h-[20.11px]",
      gap: "gap-1.5",
      marginLeft: "ml-6",
    },
    {
      id: 4,
      name: "Discord",
      icon: discord,
      iconAlt: "Discord",
      width: "w-[79.84px]",
      iconClass: "ml-[24.4px] w-[23px] h-[22px] relative mt-[13px] bg-[#697acb]",
      iconStyle: "absolute w-[100.00%] h-[93.40%] top-[3.30%] left-0",
      textClass: "ml-[13px] w-[49px] h-[19px]",
      gap: "gap-2",
      marginLeft: "ml-[16.6px]",
    },
  ];

  const navigationButtons = [
    {
      id: 1,
      name: "Profile",
      icon:profile,
      iconWidth: "w-[15.75px]",
      iconHeight: "h-[18px]",
      iconMargin: "ml-[17.1px]",
      textMargin: "ml-2",
      textWidth: "w-[37px]",
      textColor: "text-neutral-900",
      containerWidth: "w-[50px]",
      containerLeft: "left-2",
      containerGap: "gap-1",
      containerTop: "top-3",
    },




    
    {
      id: 2,
      name: "Search",
      icon:search,
      iconWidth: "w-5",
      iconHeight: "h-5",
      iconMargin: "ml-[9.0px]",
      textMargin: "",
      textWidth: "w-10",
      textColor: "text-neutral-400",
      containerWidth: "w-[38px]",
      containerLeft: "left-[95px]",
      containerGap: "gap-1",
      containerTop: "top-3",
    },
    {
      id: 3,
      name: "Notifications",
      icon:notify,
      iconWidth: "w-[17.5px]",
      iconHeight: "h-5",
      iconMargin: "ml-[23.2px]",
      textMargin: "ml-[-10.7px]",
      textWidth: "w-[85.43px]",
      textColor: "text-neutral-400",
      containerWidth: "w-16",
      containerLeft: "left-[177px]",
      containerGap: "gap-[5px]",
      containerTop: "top-3",
    },
    {
      id: 4,
      name: "Statistics",
      icon: stat,
      iconAlt: "I",
      iconMargin: "ml-[11.1px]",
      iconWidth: "w-[34px]",
      iconHeight: "h-[27px]",
      iconMarginTop: "mt-[3px]",
      textMargin: "ml-[5px]",
      textWidth: "w-[53px]",
      textColor: "text-neutral-400",
      containerWidth: "w-[59px]",
      containerLeft: "left-[271px]",
      containerTop: "top-2",
    },
  ];

  return (
    <div className="min-h-screen flex justify-center items-center bg-gray-100">
    <div className="inline-flex flex-col items-start relative bg-white border-2 border-solid border-[#ced4da]">
      <div className="relative w-[375px] h-[641px] border-0 border-none">
        <div className="relative h-[632px] bg-white border-0 border-none">
          <div className="top-[59px] left-0 h-[232px] absolute w-[375px] flex bg-white border-0 border-none">
            <div className="mt-6 w-[343px] h-[184px] ml-4 relative border-0 border-none">
              <img
                className="absolute top-0 left-[124px] w-[114px] h-[125px]"
                alt="Div"
                src={div} //profile
              />
              <button className="absolute top-0 right-2 flex items-center gap-1 bg-neutral-100 hover:bg-neutral-200 px-3 py-1 rounded-lg shadow-sm">
                <img src={edit} alt="Edit" className="w-4 h-4" />
                </button>

              <div className="absolute top-28 left-[72px] w-[210px] h-[72px] border-0 border-none">
                <div className="absolute top-0 left-[23px] w-[164px] [font-family:'Inter-Regular',Helvetica] font-normal text-neutral-900 text-xl text-center tracking-[0] leading-7 whitespace-nowrap">
                  Ahmed Al-Rashid
                </div>

                <div className="absolute top-7 left-[26px] w-[157px] text-neutral-600 text-sm text-center leading-5 [font-family:'Inter-Regular',Helvetica] font-normal tracking-[0] whitespace-nowrap">
                  Scout
                </div>
              </div>

              <div className="absolute top-[164px] left-[72px] w-[220px] h-5 flex gap-1.5 border-0 border-none">
                <img className="mt-0.5 w-4 h-4 ml-1.5" alt="I" src={org} />

                <div className="w-[201.45px] h-[22px] [font-family:'Inter-Regular',Helvetica] font-normal text-neutral-700 text-sm tracking-[0] leading-5 whitespace-nowrap">
                  Organization: Saudi Esports
                </div>
              </div>
              </div>

              <div className="absolute -top-4 -right-3 w-[41px] h-[31px] flex rounded border-0 border-none">
                <button
                  className="mt-[5px] w-6 h-[22px] ml-2 flex border-0 border-none"
                  aria-label="Edit profile"
                >
                  <div className="mt-px w-[25px] h-[21px] flex relative items-center justify-center">
                    <div className="w-[22.98px] h-[18.98px] bg-[url(/edit.png)] bg-[100%_100%] relative border-0 border-none" />
                  </div>
                </button>
              </div>
            </div>
          </div>

          <section className="top-[274px] left-0 h-[162px] flex-col gap-4 absolute w-[375px] flex bg-white border-0 border-none">
            <h2 className="ml-4 w-[343px] h-7 mt-6 flex border-0 border-none">
              <span className="-mt-px w-[343px] h-[29px] [font-family:'Inter-Regular',Helvetica] font-normal text-neutral-900 text-lg tracking-[0] leading-[normal]">
                Social Media
              </span>
            </h2>

            <div className="ml-4 w-[343px] flex border-0 border-none">
              {socialMediaButtons.map((social) => (
                <button
                  key={social.id}
                  className={`all-[unset] box-border ${social.width} h-[70px] ${social.marginLeft} flex flex-col ${social.gap} bg-gray-200 rounded-lg border border-solid border-neutral-200`}
                  aria-label={social.name}
                >
                  <div
                    className={`${social.iconClass} flex border-0 border-none`}
                  >
                    <div
                      className={`${social.iconWidth || "w-full"} ${social.iconHeight || "h-full"} flex relative items-center justify-center`}
                    >
                      <div
                        className={`${social.iconWidth || "w-full"} ${social.iconHeight || "h-full"} relative border-0 border-none`}
                      >
                        <img
                          className={social.iconStyle}
                          alt={social.iconAlt}
                          src={social.icon}
                        />
                      </div>
                    </div>
                  </div>

                  <div
                    className={`${social.textClass} [font-family:'Inter-Regular',Helvetica] font-normal text-neutral-600 text-xs text-center tracking-[0] leading-4 whitespace-nowrap`}
                  >
                    {social.name}
                  </div>
                </button>
              ))}
            </div>
          </section>

          <nav className="absolute top-[570px] left-0 w-[375px] h-[62px] flex bg-white rounded-[15px] border-t [border-top-style:solid] border-neutral-200">
            <div className="w-[343px] h-[54px] ml-4 relative border-0 border-none">
              <div className="absolute top-0 left-[189px] w-12 h-[54px] border-0 border-none" />

              {navigationButtons.map((nav) => (
                <button
                  key={nav.id}
                  //onClick={() => handleClick(nav.id)} 
                  className={`all-[unset] box-border absolute ${nav.containerTop} ${nav.containerLeft} ${nav.containerWidth} h-[54px] flex flex-col ${nav.containerGap || ""} border-0 border-none`}
                  aria-label={nav.name}
                >
                  {nav.icon ? (
                    <img
                      className={`${nav.iconMargin} ${nav.iconWidth} ${nav.iconHeight} ${nav.iconMarginTop || ""}`}
                      alt={nav.iconAlt}
                      src={nav.icon}
                    />
                  ) : (
                    <div
                      className={`${nav.iconMargin} ${nav.iconWidth} ${nav.containerTop === "top-0" ? "mt-2" : "mt-1"} flex border-0 border-none`}
                    >
                      <div
                        className={`${nav.iconWidth} ${nav.iconHeight} flex relative items-center justify-center`}
                      >
                        <div
                          className={`${nav.iconWidth} ${nav.iconHeight} ${nav.iconBg} bg-[100%_100%] relative border-0 border-none`}
                        />
                      </div>
                    </div>
                  )}

                  <div
                    className={`${nav.textMargin} ${nav.textWidth} h-[19px] [font-family:'Inter-Regular',Helvetica] font-normal ${nav.textColor} text-xs text-center tracking-[0] leading-4 whitespace-nowrap`}
                  >
                    {nav.name}
                 </div>
                
                </button>
              ))}
            </div>
          </nav>

          <header className="absolute top-0 left-0 w-[375px] h-[59px] flex bg-[#08223e] rounded-[15px] [border-top-style:none] [border-right-style:none] border-b [border-bottom-style:solid] [border-left-style:none] border-neutral-200 shadow-shadow">
            <div className="mt-3 w-[343px] ml-4 flex gap-[87.4px] border-0 border-none">
              <h1 className="mt-[3px] w-28 h-[29px] ml-[123.1px] text-white text-lg leading-7 [font-family:'Inter-Regular',Helvetica] font-normal tracking-[0] whitespace-nowrap">
                Scout Profile
              </h1>

              <div className="w-[20.5px] h-[34px] flex border-0 border-none">
                <button
                  className="mt-[2.8px] w-[4.5px] h-[29px] ml-2 flex border-0 border-none"
                  aria-label="More options"
                >
                  <div className="mt-[5.2px] w-[4.5px] h-[18px] flex relative items-center justify-center">
                    <div className="w-[4.5px] h-[18px] relative border-0 border-none">
                      <img
                        className="absolute w-[87.50%] h-[84.38%] top-[7.81%] left-[6.25%]"
                        alt="Dots"
                        src={dots}
                      />
                    </div>
                  </div>
                </button>
              </div>
            </div>
          </header>
        </div>
      </div>
    </div>
  );
}
export default ScoutProfile;
