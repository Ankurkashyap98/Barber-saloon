import DigitalSaloon from "@/common/DigitalSaloon";
import { Box, Typography } from "@mui/material";
import Link from "next/link";
import React from "react";

const SaloonYearlyPlan = () => {
  return (
    <>
      <Box
        className="Poppins500 !text-center md:py-16 !py-10 m-auto !max-w-[1200px] md:!px-0 !px-4 overflow-hidden"
        data-aos="fade-up"
        data-aos-anchor-placement="top-bottom"
      >
        <Typography
          data-aos="fade-up"
          data-aos-anchor-placement="top-bottom"
          className="Poppins500 !inline !uppercase !text-[--primary] md:!text-base !text-xs !bg-[--white-text] !px-3 !py-1 !rounded-lg"
        >
          PRICING
        </Typography>
        <Typography
          data-aos="fade-up"
          data-aos-anchor-placement="top-bottom"
          className="Poppins600 !mt-6 text-[--white-text] !capitalize md:!text-[40px] !text-3xl xsml:px-3"
        >
          Let&apos;s know the Pricing Plan For You
        </Typography>
        <Box
          className="
          
        !border !text-center !border-solid !border-[--primary] !rounded-2xl !bg-[--white-text] !m-auto  !mt-16
         !border-1 max-w-[1086px] custom-box-shadow
          "
          style={{ boxShadow: "0px 2px 14px 0px rgba(21, 198, 166, 0.15)" }}
          data-aos="fade-up"
          data-aos-anchor-placement="top-bottom"
        >
          <DigitalSaloon />
        </Box>
        <Typography
          className="Poppins600 !mt-7 !text-[--white-text] !capitalize xsml:!mx-3 !mx-7 !text-lg"
          data-aos="fade-up"
          data-aos-anchor-placement="top-bottom"
        >
          Flooded With Customers? Check Out The{" "}
          <Link href="/pricing" className="underline">
            Pricing Page
          </Link>{" "}
          To Get Add Ons
        </Typography>
      </Box>
    </>
  );
};

export default SaloonYearlyPlan;
