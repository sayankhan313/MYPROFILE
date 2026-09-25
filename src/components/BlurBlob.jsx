import React from "react";
import PropTypes from "prop-types";

const BlurBlob = ({ position, size }) => {
  const { top, left } = position;
  const { width, height } = size;

  return (
    <div
      className="absolute pointer-events-none select-none -z-10"
      style={{
        top,
        left,
        width,
        height,
        transform: "translate(-50%, -50%)",
      }}
    >
      <div
        className="w-full h-full rounded-full blur-[100px] opacity-25 animate-pulse"
        style={{
          background:
            "radial-gradient(circle, rgba(130,69,236,0.95) 0%, rgba(104,54,220,0.45) 42%, rgba(5,4,20,0) 75%)",
        }}
      />

      <div
        className="absolute inset-[20%] rounded-full blur-[80px] opacity-20"
        style={{
          background:
            "radial-gradient(circle, rgba(167,139,250,0.9) 0%, rgba(130,69,236,0) 70%)",
        }}
      />
    </div>
  );
};

BlurBlob.propTypes = {
  position: PropTypes.shape({
    top: PropTypes.string,
    left: PropTypes.string,
  }).isRequired,

  size: PropTypes.shape({
    width: PropTypes.string,
    height: PropTypes.string,
  }).isRequired,
};

export default BlurBlob;