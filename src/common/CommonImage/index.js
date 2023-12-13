import Image from "next/image";
import React from "react";

const CommonImage = ({ src, width, height, alt, className }) => {
  return (
    <>
      <Image
        className={className}
        src={src}
        width={width}
        height={height}
        alt={alt}
      />
    </>
  );
};

export default CommonImage;
