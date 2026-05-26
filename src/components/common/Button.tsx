import React from "react";

interface ButtonProps {
  children: React.ReactNode;
  variant?: "primary" | "outline" | "dark";
  className?: string;
  onClick?: () => void;
  type?: "button" | "submit" | "reset";
}

export const Button = ({
  children,
  variant = "primary",
  className = "",
  onClick,
  type = "button",
}: ButtonProps) => {
  // Added rounded-lg to match the modern look of the BookingBar and RoomCard
  const baseStyle =
    "px-8 py-3 font-bold text-sm tracking-wide uppercase transition-all duration-300 rounded-lg";

  const variants = {
    primary: "bg-hotel-gold text-white hover:bg-yellow-600 shadow-md",
    outline:
      "border-2 border-white text-white hover:bg-white hover:text-hotel-green shadow-sm",
    dark: "bg-hotel-green text-white hover:bg-emerald-900 shadow-md",
  };

  return (
    <button
      type={type}
      onClick={onClick}
      className={`${baseStyle} ${variants[variant]} ${className}`}
    >
      {children}
    </button>
  );
};
