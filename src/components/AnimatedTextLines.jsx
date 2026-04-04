import { useRef } from "react";

export const AnimatedTextLines = ({text, className}) => {
    const lines = text.split("\n").filter((line) => line.trim() !== "");
    const containerRef = useRef(null);
    return (
        <div 
        ref={containerRef}
        className={className}>
            {lines.map((line, index) => (
                <span key={index}>
                    {line}
                </span>
            ))}
        </div>
    )
}