import { Box, Typography } from "@mui/material";
import React from "react";
import DigitalSaloon from "@/common/DigitalSaloon";

const PricingTicket = () => {
  return (
    <Box className="!text-center !mt-40 xsml:!mt-28 sml:!mt-36 !py-3
    ">
      <Typography data-aos="fade-up"
     data-aos-anchor-placement="top-bottom" className="!inline !font-bold !uppercase text-[--primary] Poppins500 bg-[--secondary] !px-5 !py-2 !rounded-lg">
        PRICING
      </Typography>
      <Typography data-aos="fade-up"
     data-aos-anchor-placement="top-bottom" className="Poppins600 !mt-12 !text-4xl xsml:!text-3xl xsml:!px-3">
        Let&apos;s know the{" "}
        <span className="text-[--primary]">Pricing Plan</span> For You
      </Typography>
      <Box  data-aos="fade-up"
     data-aos-anchor-placement="top-bottom" className="!border !border-1 !text-center !border-solid border-[--primary] !rounded-xl bg-[--secondary] !m-auto max-w-[1086px] !mt-10 custom-box-shadow">
        <Box className="!m-auto bg-[--primary] !mx-8 !w-40 !h-8 !px-2 !py-1 text-[--white-text] !rounded-bl-lg !rounded-br-lg !text-xs md:!text-left md:!ml-8">
          <Typography className="Poppins400 !inline">Promotional Plan</Typography>
        </Box>

        <DigitalSaloon />
      </Box>
    </Box>
  );
};

export default PricingTicket;