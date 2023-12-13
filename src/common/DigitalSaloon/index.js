import React from "react";
import { Box, Button, Divider, Grid, Typography } from "@mui/material";
import Image from "next/image";
import PricingListBullet from "../../assets/svg/PricingListBullet.svg";
import Link from "next/link";

const DigitalSaloon = () => {
  const points = [
    "1 Branch",
    "3 Digital Queue",
    "Multiple Barbers",
    "Instant Availability Status",
    "Digital Timer",
    "Live Queue Positions",
    "Live Waiting Time",
  ];
  return (
    <>
      <Box className="lg:!flex !grid !my-4 lg:!px-7 !px-5 !flex-col md:!flex-row" >
        <Box className="">
          <Typography className="text-[--black-text] !capitalize !leading-normal Poppins700 lg:!text-[32px] !text-left !mt-4 !text-2xl">
            Create Your Own Digital Salon
          </Typography>
          <Divider className="!mt-[22px] text-[--dark-caption-text]"></Divider>
          <Typography className="Poppins600 text-[--black-text] !text-[30px] !text-left !my-[22px]">
            Get 3 Months{" "}
            <span className="bg-[--primary] text-[--white-text] !rounded-lg !px-1">
              TRIAL
            </span>{" "}
            In Just
          </Typography>

          <Box className="lg:!mt-16 !mt-7 md:!flex grid md:!flex-row items-center md:!justify-between !justify-start">
            <Box className=" basis-2/4">
              <Typography className="Poppins700 !text-[40px] text-[--primary] !text-left sml:!mt-2">
                $9.99&nbsp;
                <span className="text-[--black-text] !text-[32px] Poppins700 !line-through">
                  $149
                </span>
              </Typography>
              <Typography className="Poppins500 !text-[20px] !text-left !capitalize">
                Per Month
              </Typography>
            </Box>

            <Box className="!flex !justify-start !mt-4 md:!mt-0 md:!block ">
              <Link href="/pricing" className="Poppins500 hoverButton !bg-[--primary] !px-9 !py-4 !text-base primaryHover !rounded-[30px] !text-[--white-text] !capitalize ">
                Grab Now
              </Link>
            </Box>
          </Box>
        </Box>

        <Box className="lg:!mt-0 !mt-8">
          <Typography className="Poppins500 text-start !text-lg !mb-6  lg:!pl-6">
            Convert Your Physical Queue To DIGITAL QUEUE
          </Typography>
          <Box className="Poppins400 ">
            {points.map((point) => (
              <Box
                key={point}
                className="!flex !items-center !mb-[22px] lg:!mx-6 "
              >
                <Image
                  src={PricingListBullet}
                  alt={PricingListBullet}
                  width={28}
                  height={28}
                />
                <Typography className="!ml-2  md:!text-base Poppins400 !capitalize text-sm">
                  {point}
                </Typography>
              </Box>
            ))}
          </Box>
        </Box>
      </Box>
    </>
  );
};

export default DigitalSaloon;
