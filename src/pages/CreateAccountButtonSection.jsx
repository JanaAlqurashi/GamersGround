
import { useState } from "react";
import { useNavigate } from "react-router-dom";

function CreateAccountButtonSection() {
  const navigate = useNavigate();
  
  const handleLoginClick = () => {
    console.log("Navigate to login");
    navigate("/Login");
  };
  return (
    <div className="flex flex-col items-center mt-4 gap-1">
      <p className="text-sm text-neutral-600 text-center">
        Already have an account?
      </p>
      <button 
       onClick={handleLoginClick}
        type="button"
        className="text-base font-medium text-neutral-900 underline"
        aria-label="Log in to your account"
        
      >
        
        Log in
      </button>
    </div>
  );
}

export default CreateAccountButtonSection;
