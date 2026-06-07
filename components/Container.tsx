import React from "react";

interface ContainerProps {
  children: React.ReactNode;
  style?: React.CSSProperties;
  className?: string;
}

/** Reliable centered container — pure inline styles, no Tailwind/CSS class dependency */
export function Container({ children, style, className }: ContainerProps) {
  return (
    <div
      className={className}
      style={{
        width: "100%",
        maxWidth: 1280,
        marginLeft: "auto",
        marginRight: "auto",
        paddingLeft: "2rem",
        paddingRight: "2rem",
        boxSizing: "border-box",
        ...style,
      }}
    >
      {children}
    </div>
  );
}
