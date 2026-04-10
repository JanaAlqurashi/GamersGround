import { useState } from "react";
import eye from "../assets/eye.png";
import Security from "../assets/Security.png";
import Arrow from "../assets/Arrow.png";

function ChangePassword() {
  const [showCurrent, setShowCurrent] = useState(false);
  const [showNew, setShowNew] = useState(false);
  const [showConfirm, setShowConfirm] = useState(false);

  const [currentPassword, setCurrentPassword] = useState("");
  const [newPassword, setNewPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");

  const passwordRequirements = [
    { id: 1, text: "At least 8 characters", met: newPassword.length >= 8 },
    { id: 2, text: "Contains at least one number", met: /\d/.test(newPassword) },
  ];

  return (
    <div className="inline-flex flex-col h-[1001px] items-start relative bg-white overflow-hidden border-2 border-solid border-[#ced4da]">
      <div className="relative w-[375px] h-[1022px] border-0 border-none">
        <div className="absolute top-6 left-0 w-[375px] h-[990px] bg-white border-0 border-none">
          <div className="absolute top-0 left-0 w-[375px] h-[998px] flex bg-[#e3ecff] border-0 border-none">
            <div className="mt-14 w-[375px] h-[942px] flex flex-col border-0 border-none">
              {/* Security Tips Card */}
              <div className="ml-[14.5px] w-[343px] h-[110px] -mt-1.5 flex bg-neutral-50 rounded-[15px] border border-solid border-neutral-200 shadow-shadow">
                <div className="mt-[17px] w-[309px] ml-[17px] flex gap-3 border-0 border-none">
                  <div className="mt-0.5 w-[18px] h-[74px] flex border-0 border-none">
                    <div className="w-[18px] h-[18px] flex relative items-center justify-center">
                      <div className="w-[18px] h-[18px] relative border-0 border-none">
                        <img
                          className="absolute w-[96.88%] h-full top-0 left-[3.12%]"
                          alt="Vector"
                          src={Security}
                        />
                      </div>
                    </div>
                  </div>

                  <div className="w-[223.98px] h-[76px] flex flex-col gap-2.5 border-0 border-none">
                    <div className="w-56 h-[19px] [font-family:'Inter-Regular',Helvetica] font-normal text-neutral-900 text-xs tracking-[0] leading-4 whitespace-nowrap">
                      Security Tips
                    </div>

                    <div className="ml-[0.5px] h-14 flex-col gap-1 flex border-0 border-none">
                      <div className="w-[223.98px] h-4 flex border-0 border-none">
                        <p className="-mt-0.5 w-56 h-[19px] [font-family:'Inter-Regular',Helvetica] font-normal text-neutral-600 text-xs tracking-[0] leading-[normal]">
                          • Don't reuse your current password
                        </p>
                      </div>

                      <div className="w-[223.98px] h-4 flex border-0 border-none">
                        <p className="-mt-0.5 w-[235px] h-[19px] [font-family:'Inter-Regular',Helvetica] font-normal text-neutral-600 text-xs tracking-[0] leading-[normal]">
                          • Use a unique password for this account
                        </p>
                      </div>
                    </div>
                  </div>
                </div>
              </div>

              {/* Current Password Card */}
              <div className="ml-4 w-[343px] h-[152px] mt-[38.8px] flex flex-col gap-4 bg-white rounded-[15px] border border-solid border-neutral-300 shadow-shadow">
                <div className="ml-[21px] w-[301px] h-5 mt-[21px] flex border-0 border-none">
                  <div className="-mt-px w-[301px] h-[22px] [font-family:'Inter-Regular',Helvetica] font-normal text-neutral-900 text-sm tracking-[0] leading-[normal]">
                    Current Password
                  </div>
                </div>

                <div className="ml-[21px] w-[301px] h-[74px] flex flex-col gap-2 border-0 border-none">
                  <div className="w-[301px] h-5 flex border-0 border-none">
                    <label
                      className="-mt-px w-[301px] h-[22px] [font-family:'Inter-Regular',Helvetica] font-normal text-neutral-700 text-sm tracking-[0] leading-[normal]"
                      htmlFor="input-1"
                    >
                      Enter current password
                    </label>
                  </div>

                  <div className="h-[46px] relative border-0 border-none">
                    <input
                      className="absolute top-0 left-0 w-[301px] h-[46px] bg-white rounded-lg border border-solid border-neutral-300 text-[#adaebc] text-sm leading-5 [font-family:'Inter-Regular',Helvetica] font-normal tracking-[0] px-3 pr-10 box-border"
                      id="input-1"
                      placeholder="••••••••"
                      type={showCurrent ? "text" : "password"}
                      value={currentPassword}
                      onChange={(e) => setCurrentPassword(e.target.value)}
                    />

                    <button
                      type="button"
                      onClick={() => setShowCurrent((v) => !v)}
                      className="absolute top-[7px] left-[255px] w-[34px] h-8 flex items-center justify-center border-0 border-none bg-transparent cursor-pointer"
                    >
                      <div className="mt-[5px] w-[18px] h-[25px] ml-2 flex border-0 border-none">
                        <div className="mt-[3px] w-[18px] h-4 flex relative items-center justify-center">
                          <div className="w-[18px] h-4 relative border-0 border-none">
                            <img
                              className="absolute w-[99.99%] h-[93.75%] top-[6.25%] left-0"
                              alt="Toggle visibility"
                              src={eye}
                            />
                          </div>
                        </div>
                      </div>
                    </button>
                  </div>
                </div>
              </div>

              {/* New Password Card */}
              <div className="ml-4 w-[343px] h-[380px] mt-[38.8px] flex flex-col gap-[15.5px] bg-white rounded-[15px] border border-solid border-neutral-300 shadow-shadow">
                <div className="ml-[21px] w-[301px] h-5 mt-[21px] flex border-0 border-none">
                  <div className="-mt-px w-[301px] h-[22px] [font-family:'Inter-Regular',Helvetica] font-normal text-neutral-900 text-sm tracking-[0] leading-[normal]">
                    New Password
                  </div>
                </div>

                <div className="ml-[21px] w-[301px] h-[303px] flex flex-col border-0 border-none">
                  {/* Enter new password */}
                  <div className="h-[74px] flex flex-col gap-2 border-0 border-none">
                    <div className="w-[301px] h-5 flex border-0 border-none">
                      <label
                        className="-mt-px w-[301px] h-[22px] [font-family:'Inter-Regular',Helvetica] font-normal text-neutral-700 text-sm tracking-[0] leading-[normal]"
                        htmlFor="input-2"
                      >
                        Enter new password
                      </label>
                    </div>

                    <div className="w-[301px] h-[46px] relative border-0 border-none">
                      <input
                        className="absolute top-0 left-0 w-[301px] h-[46px] bg-white rounded-lg border border-solid border-neutral-300 text-[#adaebc] text-sm leading-5 [font-family:'Inter-Regular',Helvetica] font-normal tracking-[0] px-3 pr-10 box-border"
                        id="input-2"
                        placeholder="••••••••"
                        type={showNew ? "text" : "password"}
                        value={newPassword}
                        onChange={(e) => setNewPassword(e.target.value)}
                      />

                      <button
                        type="button"
                        onClick={() => setShowNew((v) => !v)}
                        className="absolute top-[7px] left-[255px] w-[34px] h-8 flex items-center justify-center border-0 border-none bg-transparent cursor-pointer"
                      >
                        <div className="mt-[5px] w-[18px] h-[25px] ml-2 flex border-0 border-none">
                          <div className="mt-[3px] w-[18px] h-4 flex relative items-center justify-center">
                            <div className="w-[18px] h-4 relative border-0 border-none">
                              <img
                                className="absolute w-[99.99%] h-[93.75%] top-[6.25%] left-0"
                                alt="Toggle visibility"
                                src={eye}
                              />
                            </div>
                          </div>
                        </div>
                      </button>
                    </div>
                  </div>

                  {/* Password requirements */}
                  <div className="h-[111px] mt-[15.5px] flex flex-col gap-[11.5px] bg-neutral-50 rounded-lg border border-solid border-neutral-200">
                    <div className="ml-[17px] w-[267px] h-4 mt-[17px] flex border-0 border-none">
                      <div className="-mt-0.5 w-[267px] h-[19px] [font-family:'Inter-Regular',Helvetica] font-normal text-neutral-900 text-xs tracking-[0] leading-[normal]">
                        Password must contain:
                      </div>
                    </div>
                
               <div className="flex flex-col gap-1 ml-4 text-xs text-neutral-600">
                     {passwordRequirements.map((req) => (
                     <div key={req.id} className="flex items-center gap-2">
                     <span
                       className={`w-2 h-2 rounded-full ${
                       req.met ? "bg-green-500" : "bg-neutral-300"
                       }`}
                     />
                   {req.text}
                    </div>
             ))}
          </div>
         </div>            

                  {/* Confirm new password */}
                  <div className="h-[74px] mt-3.5 flex flex-col gap-2 border-0 border-none">
                    <div className="w-[301px] h-5 flex border-0 border-none">
                      <label
                        className="-mt-px w-[301px] h-[22px] [font-family:'Inter-Regular',Helvetica] font-normal text-neutral-700 text-sm tracking-[0] leading-[normal]"
                        htmlFor="input-3"
                      >
                        Confirm new password
                      </label>
                    </div>

                    <div className="w-[301px] h-[46px] relative border-0 border-none">
                      <input
                        className="absolute top-0 left-0 w-[301px] h-[46px] bg-white rounded-lg border border-solid border-neutral-300 text-[#adaebc] text-sm leading-5 [font-family:'Inter-Regular',Helvetica] font-normal tracking-[0] px-3 pr-10 box-border"
                        id="input-3"
                        placeholder="••••••••"
                        type={showConfirm ? "text" : "password"}
                        value={confirmPassword}
                        onChange={(e) => setConfirmPassword(e.target.value)}
                      />

                      <button
                        type="button"
                        onClick={() => setShowConfirm((v) => !v)}
                        className="absolute top-[7px] left-[255px] w-[34px] h-8 flex items-center justify-center border-0 border-none bg-transparent cursor-pointer"
                      >
                        <div className="mt-[5px] w-[18px] h-[25px] ml-2 flex border-0 border-none">
                          <div className="mt-[3px] w-[18px] h-4 flex relative items-center justify-center">
                            <div className="w-[18px] h-4 relative border-0 border-none">
                              <img
                                className="absolute w-[99.99%] h-[93.75%] top-[6.25%] left-0"
                                alt="Toggle visibility"
                                src={eye}
                              />
                            </div>
                          </div>
                        </div>
                      </button>
                    </div>
                  </div>
                </div>
              </div>

              {/* Action Buttons */}
              <div className="ml-4 w-[343px] h-[120px] mt-[54px] flex flex-col gap-3 border-0 border-none">
                <button
                  type="submit"
                  className="all-[unset] box-border w-[343px] h-[52px] flex bg-[#094379] rounded-[15px] border-0 border-none shadow-boton cursor-pointer"
                >
                  <div className="mt-[15px] w-[343px] h-[22px] [font-family:'Inter-Regular',Helvetica] font-normal text-white text-sm text-center tracking-[0] leading-[normal]">
                    Save Changes
                  </div>
                </button>

                <button
                  type="button"
                  className="all-[unset] box-border w-[343px] h-14 flex bg-white rounded-[15px] border-2 border-solid border-neutral-200 shadow-boton cursor-pointer"
                >
                  <div className="mt-[17px] w-[343px] h-[22px] [font-family:'Inter-Regular',Helvetica] font-normal text-neutral-900 text-sm text-center tracking-[0] leading-[normal]">
                    Cancel
                  </div>
                </button>
              </div>
            </div>
          </div>

          {/* Header */}
          <header className="absolute -top-6 left-0 w-[375px] h-[57px] flex bg-white rounded-[15px] [border-top-style:none] [border-right-style:none] border-b [border-bottom-style:solid] [border-left-style:none] border-neutral-200">
            <div className="w-[375px] h-14 flex bg-[#08223e] rounded-[15px] border-0 border-none shadow-shadow">
              <div className="mt-[11px] w-[31.75px] h-[34px] ml-2 flex border-0 border-none">
                <div className="mt-[2.8px] w-[15.75px] h-[29px] ml-2 flex border-0 border-none">
                  <div className="mt-[5.2px] w-[15.75px] h-[18px] flex relative items-center justify-center">
                    <div className="w-[15.75px] h-[18px] relative border-0 border-none">
                    <button
                      type="button"
                      onClick={() => window.history.back()}
                    >
                      <img
                        className="absolute w-[99.99%] h-[87.51%] top-[12.49%] left-0"
                        alt="Vector"
                        src={Arrow}
                      />
                    </button>
                    </div>
                  </div>
                </div>
              </div>

              <div className="mt-4 w-[137px] h-[25px] ml-[77.8px] [font-family:'Inter-Regular',Helvetica] font-normal text-white text-base tracking-[0] leading-6 whitespace-nowrap">
                Change Password
              </div>

              <div className="mt-7 w-8 h-px ml-[72.5px] border-0 border-none" />
            </div>
          </header>
        </div>
      </div>
    </div>
  );
};

export default ChangePassword;
