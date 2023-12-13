import { Typography } from "@mui/material";
import React from "react";

const PrimaryHeading = ({ PrimaryText, NormalText, className }) => {
  return (
    <>
      <Typography
        variant="h3"
        className={`Poppins600 md:!text-[40px] !text-[26px] text-[--black-text] whitespace-nowrap ${className}`}
      >
        {PrimaryText}&nbsp;
        <Typography
          variant="span"
          className="Poppins600 md:!text-[40px] !text-[26px]  text-[--primary]"
        >
          {NormalText}
        </Typography>
      </Typography>
    </>
  );
};

export default PrimaryHeading;
