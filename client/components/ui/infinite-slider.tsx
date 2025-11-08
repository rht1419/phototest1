import React from "react";

interface InfiniteSliderProps {
  children: React.ReactNode;
  direction?: "horizontal" | "vertical";
  reverse?: boolean;
  className?: string;
}

export const InfiniteSlider: React.FC<InfiniteSliderProps> = ({
  children,
  direction = "horizontal",
  reverse = false,
  className = "",
}) => {
  const childrenArray = React.Children.toArray(children);
  const duplicatedChildren = [...childrenArray, ...childrenArray];

  const getAnimationName = () => {
    if (direction === "horizontal") {
      return reverse ? "scroll-left" : "scroll-right";
    } else {
      return reverse ? "scroll-up" : "scroll-down";
    }
  };

  const animationName = getAnimationName();

  return (
    <>
      <style>{`
        @keyframes scroll-right {
          0% {
            transform: translateX(0);
          }
          100% {
            transform: translateX(-50%);
          }
        }
        
        @keyframes scroll-left {
          0% {
            transform: translateX(-50%);
          }
          100% {
            transform: translateX(0);
          }
        }
        
        @keyframes scroll-down {
          0% {
            transform: translateY(0);
          }
          100% {
            transform: translateY(-50%);
          }
        }
        
        @keyframes scroll-up {
          0% {
            transform: translateY(-50%);
          }
          100% {
            transform: translateY(0);
          }
        }

        .infinite-slider-${animationName} {
          animation: ${animationName} 20s linear infinite;
        }
      `}</style>

      <div className={`flex ${direction === "vertical" ? "flex-col" : ""} ${className}`}>
        <div className={`infinite-slider-${animationName} flex ${direction === "vertical" ? "flex-col" : ""}`}>
          {duplicatedChildren.map((child, index) => (
            <div key={index} className={direction === "vertical" ? "" : "mr-4"}>
              {child}
            </div>
          ))}
        </div>
      </div>
    </>
  );
};