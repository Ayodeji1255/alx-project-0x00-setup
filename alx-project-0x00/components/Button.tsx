import React from "react";
import { ButtonProps } from "../interfaces/index"; // Assuming this interface is defined

const Button: React.FC<ButtonProps> = ({ title, styles = "" }) => {
  
  const baseStyles = 
    "font-semibold text-white bg-blue-600 px-4 py-2 transition duration-150 ease-in-out shadow-md";

  return (
    <button
      className={`${baseStyles} ${styles} hover:bg-blue-700`}
    >
      {title}
    </button>
  );
};

export default Button;