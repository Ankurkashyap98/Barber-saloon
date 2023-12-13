"use client";
import { Box, Typography } from "@mui/material";
import React, { useState, useEffect } from "react";

const CountDownDays = () => {
  const calculateTimeLeft = () => {
    const currentDate = new Date();
    const targetDate = new Date("2023-12-15T00:00:00"); // we set target countdown time 
    const difference = targetDate - currentDate;

    if (difference > 0) {
      const days = Math.floor(difference / (1000 * 60 * 60 * 24));
      const hours = Math.floor(
        (difference % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60)
      );
      const minutes = Math.floor((difference % (1000 * 60 * 60)) / (1000 * 60));
      const seconds = Math.floor((difference % (1000 * 60)) / 1000);

      return { days, hours, minutes, seconds };
    } else {
      return { days: 0, hours: 0, minutes: 0, seconds: 0 };
    }
  };

  const [timeLeft, setTimeLeft] = useState(calculateTimeLeft());

  useEffect(() => {
    const timer = setInterval(() => {
      setTimeLeft(calculateTimeLeft());
    }, 1000);
    return () => clearInterval(timer);
  }, []);

  const timeUnits = ["Days", "Hours", "Minutes", "Seconds"];

  return (
    <Box className="5xl:!mt-[137px] lg:!mt-[85px] !mt-[60px] max-w-[835px] m-auto relative z-[1]"  data-aos="fade-up"   data-aos-duration="4000">
      <Box className="flex xxl:justify-between justify-evenly">
        {timeUnits.map((unit, index) => (
          <Box key={index} className="grid justify-center gap-4 items-center" data-aos="zoom-in">
            <Typography
              variant="h2"
              className="text-center md:text-7xl text-[42px] Poppins700 text-[--light-black]"
            >
              {timeLeft[unit.toLowerCase()]}
            </Typography>
            <Typography
              variant="subtitle1"
              className="md:!text-2xl !text-sm Poppins600 text-[--primary] text-center flex justify-center w-full"
            >
              {unit}
            </Typography>
          </Box>
        ))}
      </Box>
    </Box>
  );
};

export default CountDownDays;
