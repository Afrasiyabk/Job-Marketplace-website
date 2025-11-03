import { cn }  from '../../lib/utils'
import React from "react";
import "./styles/gradient-button.css";
const GradientButton = ({
  borderWidth = 2,
  colors = [
    "#FF0000",
    "#FFA500",
    "#FFFF00",
    "#008000",
    "#333361FF",
    "#4B0082",
    "#EE82EE",
    "#FF0000",
  ],
  duration = 2500,
  borderRadius = 8,
  blur = 4,
  className,
  bgColor = "#0F1729FF",
  text = "Find Your Dream Job 🚀",
}) => {
  const gradientStyle = {
    "--allColors": colors.join(", "),
    "--duration": `${duration}ms`,
    "--borderWidth": `${borderWidth}px`,
    "--borderRadius": `${borderRadius}px`,
    "--blur": `${blur}px`,
    "--bgColor": bgColor,
  };
  return (
    <div className="w-full">
      <button
        style={gradientStyle} 
        className={cn(
          "relative flex items-center justify-center overflow-hidden rainbow-btn before:absolute before:-inset-[200%] animate-rainbow w-[100%]",
          className,
        )}>
        <span className="text-white btn-content inline-flex w-full h-full items-center justify-center px-4 py-2">
          {text}
        </span>
      </button>
    </div>
  );
};
export default GradientButton;