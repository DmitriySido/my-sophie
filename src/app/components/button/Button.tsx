import React from "react";
import './button.css'

interface ButtonProps {
  textInButton: string;
  onClick: () => void;
  buttonPosition: string;
}

const Button: React.FC<ButtonProps> = ({ textInButton, onClick, buttonPosition }) => {
  return (
    <button className={"button " + `${buttonPosition}`} onClick={onClick}>
      {textInButton}
    </button>
  );
};

export default Button;
