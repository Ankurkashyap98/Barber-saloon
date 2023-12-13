"use client";
import React from "react";
import QikoLogo from "../../../assets/svg/QikoLogo.svg";
import { Box, CssBaseline, Toolbar, Typography } from "@mui/material";
import SideImage from "../../../layout/SideImage";
import Link from "next/link";
import PrimaryHeading from "@/common/PrimaryHeading";
import SalonRegistration from "@/common/SalonRegistration";
import CommonImage from "@/common/CommonImage";
const SalonRegist = () => {
  return (
    <Box className="!flex !flex-row">
      <Box className="md:!basis-1/2 sml:!w-full sml:ml-1 xl:!pr-32 xl:!pl-28 lg:!pl-14 lg:!pr-20 md:!pl-8 md:!pr-12 !px-8">
        <CssBaseline />
        <Link href="/">
          <CommonImage
            src={QikoLogo}
            alt="Logo"
            className="w-32 h-20 xl:mb-0 mob:mb-6 mb-4"
          />
        </Link>
        <Box className="max-w-[652px] w-full">
          <Box>
            <Box>
              <PrimaryHeading NormalText="Salon" PrimaryText="Registration" />

              <Typography className="Poppins400 lg:!text-base !text-xs !pr-4 !mt-4">
                Fill the information to setup your own Salon
              </Typography>
            </Box>

            <SalonRegistration />
          </Box>
        </Box>
      </Box>
      <Box className="hidden md:block md:basis-1/2 overflow-hidden sm:h-screen">
        <SideImage className="object-bottom" />
      </Box>
    </Box>
  );
};

export default SalonRegist;
