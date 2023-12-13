import CommonImage from "@/common/CommonImage";
import { Box, Typography } from "@mui/material";
import AboutUsImg1 from "../../assets/svg/AboutUsImg1.jpg";
import AboutUsImg2 from "../../assets/svg/AboutUsImg2.svg";
import AboutUsImg3 from "../../assets/svg/AboutUsImg3.svg";
import React from "react";
import Link from "next/link";

const AboutQiko = () => {
  return (
    <>
      <Box className="flex flex-col !mt-5">
        <Typography
          data-aos="fade-right"
          className="!inline !text-base !uppercase text-[--primary] Poppins500 bg-[--secondary] !px-3 !py-1 !rounded-lg w-fit !mb-6"
        >
          ABOUT QIKO
        </Typography>

        <Box className="xl:flex grid justify-between !gap-5">
          <Box className="gird w-full" data-aos="fade-right">
            <Typography className="Poppins600 !capitalize xl:!text-[40px] sm:!text-[33px] !text-[27px]">
              Empowering Your Beauty Journey: Redefining Convenience in Salon
              Booking
            </Typography>
          </Box>
          <Box className="w-full" data-aos="fade-left">
            <Typography className="Poppins400 md:!text-lg !text-base text-[--dark-caption-text]">
              Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do
              eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut
              enim ad minim veniam, quis nostrud exercitation ullamco laboris
              nisi ut aliquip ex ea commodo consequat. Duis aute irure dolor in
              reprehenderit in voluptate velit esse cillum dolore eu fugiat
              nulla pariatur. Excepteur sint occaecat cupidatat non proident,
              sunt in culpa qui officia deserunt mollit anim id est laborum.
            </Typography>
          </Box>
        </Box>

        <Box className="xl:flex grid justify-between xl:!mt-32 lg:!mt-24 !mt-16 !gap-5">
          <Box className="w-full" data-aos="fade-right">
            <Typography className="Poppins600 sm:!text-[32px] !text-[--text-light-black] !text-[28px] !capitalize !mb-6">
              Crafting Your Beauty, Redefining Salon Booking Dynamics
            </Typography>
            <Typography className="Poppins400 md:!text-lg !text-base text-[--dark-caption-text]">
              Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do
              eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut
              enim ad minim veniam, quis nostrud exercitation ullamco laboris
              nisi ut aliquip ex ea commodo consequat. Duis aute irure dolor in
              reprehenderit in voluptate velit esse cillum dolore eu fugiat
              nulla pariatur. Excepteur sint occaecat cupidatat non proident,
              sunt in culpa qui officia deserunt mollit anim id est laborum.
            </Typography>
            <Typography className="Poppins400 md:!text-lg !text-base  !mt-4 xl:!mb-16 !mb-12">
              Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do
              eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut
              enim ad minim veniam, quis nostrud exercitation ullamco laboris
              nisi ut aliquip ex ea commodo consequat.
            </Typography>
            <Link
              href="/auth/signup"
              className="xl:!text-base !text-sm !bg-[--primary]  !whitespace-nowrap !capitalize !rounded-full hoverButton !py-4 !px-9 !text-[--white-text] Poppins500 !leading-normal !text-center"
            >
              Join Qiko
            </Link>
          </Box>

          <Box className="w-full flex xl:justify-end" data-aos="fade-left">
            <CommonImage
              src={AboutUsImg1}
              alt="Image"
              className="xl:!h-[26rem] md:!h-[27rem] sm:!h-[18rem] !h-52 md:!w-60 sm:!w-48 !w-28 rounded-md xl:!mt-20 lg:!mt-14 !mt-[62px]"
            />
            <Box className="flex xl:flex-col lg:flex-row xl:gap-0 gap-5 flex-col ml-7 xl:!mt-0 lg:!mt-40 !mt-16">
              <CommonImage
                src={AboutUsImg2}
                alt="Image"
                className="rounded-md xl:mb-5"
              />
              <CommonImage
                src={AboutUsImg3}
                alt="Image"
                className="rounded-md"
              />
            </Box>
          </Box>
        </Box>
      </Box>
    </>
  );
};

export default AboutQiko;
