import { Box, Typography } from "@mui/material";
import React from "react";
import "./index.css";

const slideContents = [
  "Hair Color",
  "Hair Styling",
  "Hair cut",
  "Highlights",
  "Hair Color",
  "Hair Styling",
  "Hair cut",
  "Highlights",
  "Hair Color",
  "Hair Styling",
  "Hair cut",
  "Highlights",
  "Hair Color",
  "Hair Styling",
  "Hair cut",
  "Highlights",
  "Hair Color",
  "Hair Styling",
  "Hair cut",
  "Highlights",
  "Hair Color",
  "Hair Styling",
  "Hair cut",
  "Highlights",
];

const AutoTextSlider = () => {
  return (
    <>
      <Box className="mt-[40px] mb-[10px] lg:mt-[60px] overflow-hidden">
        <Box className="slider">
          <Box className=" slide-track  !bg-[--primary] !flex !overflow-hidden !items-center !h-[60px] !gap-7 xl:!gap-[80px] xl:!h-[82px]">
            {slideContents.map((content, index) => (
              <Box key={index} className="slide !justify-center !flex !w-full">
                <Typography
                  className="xl:!h-[100px] xl:!top-[36px] xl:!text-[32px] !h-[60px] Poppins600 !text-base !text-[--white-text] !relative !top-[18px] Poppins600  !whitespace-nowrap 
                  !w-[110px] xl:!w-[20px]"
                >
                  {content}
                </Typography>
              </Box>
            ))}
          </Box>
        </Box>
      </Box>
    </>
  );
};

export default AutoTextSlider;