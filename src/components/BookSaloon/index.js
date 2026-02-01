import { Box, Button, Typography } from "@mui/material";
import Link from "next/link";
import React from "react";

const BookSaloon = () => {
  return (
    <>
      <Box className="5xl:mt-[129px] lg:mt-[75px] mt-[50px]" 
   >
        <Box className="flex justify-center"  data-aos="fade-up">
          <Typography
            className="text-[--black-text] relative z-[1] w-fit rounded  max-w-[647px] 2xl:max-w-[847px]   text-center  md:!text-[44px] !text-[28px] sm:!px-0 !px-3 2xl:!text-[64px] Poppins600 leading-normal"
          >
            Your Ultimate&nbsp;
            <span className="text-[--white-text] w-fit rounded h-fit pl-2 pr-2 2xl:!text-[64px]  md:!text-[44px] !text-[28px]   Poppins700 leading-normal bg-[--primary]">
              Salon
            </span>
            &nbsp; Booking Solution
          </Typography>
        </Box>
        <Box className=" flex justify-center px-5 relative z-[1]" data-aos="zoom-out-up">
          <Typography
            variant="span"
            className="leading-normal paraWidth max-w-[1020px] lastScreenDesk text-[--grey-text] flex justify-center text-base Poppins400 text-center !mt-7"
          >
            Transform the way you manage your salon business with our comprehensive 
            platform. Connect with more customers, streamline appointments, reduce 
            no-shows, and grow your revenue. Join hundreds of successful salons already 
            using Qiko to revolutionize their business operations.
          </Typography>
        </Box>
        <Box className=" flex justify-center  relative z-[1] sm:!px-0 !px-2" data-aos="zoom-out-up">
          <Link
            href="/auth/signin"
            className=" hoverButton !rounded-full 5xl:!mt-[68px] !mt-9 !primaryHover !text-center !px-9 !py-4 !text-[--white-text] !capitalize sm:!text-base !text-sm Poppins500 !bg-[--primary]"
          >
            Login as a barber Admin/Barber
          </Link>
        </Box>
      </Box>
    </>
  );
};

export default BookSaloon;
