import { useState } from "react";
import eye from "../assets/eye.png";

function TournamentCalendarSection() {
  const [isVisible, setIsVisible] = useState(true);

  return (
    <div className="mt-6 shadow-boton w-full max-w-[343px] mx-auto flex">
      <div className="w-full h-[72px] flex bg-neutral-50 rounded-lg border border-solid border-neutral-200 p-4">
        <div className="w-full flex justify-between items-center">
          <div className="flex gap-3 items-center">
            <div className="w-[20.25px] h-[18px] relative flex items-center justify-center">
              <img
                className="absolute w-full h-[93.75%] top-[6.25%] left-0"
                alt="Eye"
                src={eye}
              />
            </div>
            <div className="flex flex-col">
              <div className="[font-family:'Inter-Regular',Helvetica] font-normal text-neutral-900 text-sm leading-5">
                Calendar Visibility
              </div>
              <p className="[font-family:'Inter-Regular',Helvetica] font-normal text-neutral-600 text-xs leading-4">
                Show/hide calendar from public view
              </p>
            </div>
          </div>
 
          <button
            type="button"
            role="switch"
            aria-checked={isVisible}
            aria-label="Toggle calendar visibility"
            onClick={() => setIsVisible((prev) => !prev)}
            className={`mt-1 w-12 h-6 flex items-center rounded-full transition-colors duration-200 focus:outline-none ${
              isVisible ? "bg-[#1d5673]" : "bg-neutral-300"
            }`}
          >
            
            <div
              className={`w-4 h-4 bg-white rounded-full shadow transition-transform duration-200 ${
                isVisible ? "translate-x-7" : "translate-x-1"
              }`}
            />
          </button>
        </div>
      </div>
    </div>
  );
}

export default TournamentCalendarSection;