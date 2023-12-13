"use client";
import { Box, Typography } from "@mui/material";
import { Button } from "@mui/material";
import Footer from "@/components/Footer";
// import NavbarAvatar from "@/common/NavbarAvatar";
import Link from "next/link";
import HeaderSidebar from "@/common/HeaderSidebar";
import { useState } from "react";

function Orders() {
  const [isAuthenticated, setIsAuthenticated] = useState(true);
  return (
    <>
      {/* <NavbarAvatar /> */}
      <HeaderSidebar isAuthenticated={isAuthenticated} />

      <Box className="flex flex-col mt-36 items-center mb-[62px] md:!px-12 px-6 !max-w-[1087px] mx-auto overflow-hidden">
        <Box className="flex flex-col !w-full">
          <Box className="flex !m-auto !mb-14 !justify-between !w-full">
            <Typography
              data-aos="fade-right"
              data-aos-anchor="#example-anchor"
              data-aos-offset="500"
              data-aos-duration="500"
              className="items-start Poppins600 xl:text-4xl lg:!text-3xl text-2xl text-[--light-black-text] my-auto"
            >
              Orders
            </Typography>
            <Link
              data-aos="fade-left"
              data-aos-anchor="#example-anchor"
              data-aos-offset="500"
              data-aos-duration="500"
              href="/pricing"
              className="xl:!text-base !text-sm !bg-[--primary] !whitespace-nowrap !capitalize !rounded-full !py-4 md:!px-9 !px-4 !text-[--white-text] Poppins500 !leading-normal"
            >
              Upgrade Plan
            </Link>
          </Box>
          <Box
            data-aos="fade-up"
            data-aos-anchor-placement="bottom-bottom"
            className="flex md:!flex-row !flex-col !items-center md:!justify-around !justify-between !max-w-[1087px] rounded-[10px] box-shadow-barber py-8"
          >
            <Box className="flex flex-col">
              <Typography className="xl:!text-base !text-sm Poppins400 m-auto">
                Plan
              </Typography>
              <Typography className="Poppins600 xl:!text-2xl lg:!text-xl text-lg md:!gap-6">
                Basic Plan
              </Typography>
            </Box>
            <Box className="flex flex-col mt-3">
              <Typography className="xl:!text-base !text-sm Poppins400 m-auto">
                Amount
              </Typography>
              <Typography className="Poppins700 text-[--primary] xl:!text-[40px] lg:!text-4xl text-3xl xl:!gap-4 lg:!gap-3 md:!gap-4 gap-0 justify-center">
                $149
                <span className="Poppins600 text-[--black-text] xl:!text-xl !text-lg">
                  /month
                </span>{" "}
              </Typography>
            </Box>
            <Box className="flex flex-col mt-3">
              <Typography className="xl:!text-base text-sm Poppins400 md:!m-0 m-auto">
                Transaction ID
              </Typography>
              <Typography className="Poppins600 xl:!text-2xl lg:!text-xl text-lg md:!gap-6">
                ABC363474980
              </Typography>
            </Box>
          </Box>

          <Box className="flex flex-col mt-[50px]">
            <Typography
              className="xl:!text-[28px] lg:!text-2xl text-xl Poppins600"
              data-aos="fade-right"
              data-aos-anchor="#example-anchor"
              data-aos-offset="500"
              data-aos-duration="500"
            >
              Add Ons
            </Typography>
            <Box className="mt-[25px] md:!gap-0 !gap-5 flex md:!flex-row !flex-col justify-between">
              <Box
                data-aos="fade-right"
                data-aos-anchor="#example-anchor"
                data-aos-offset="500"
                data-aos-duration="500"
                className="!border-2 !border-solid !border-[--border-order] !rounded-lg flex !flex-row !justify-between lg:!px-8 px-4 xl:!py-10 py-6 !basis-[48%] items-center"
              >
                <Typography className="Poppins600 xl:!text-[26px] md:!text-xl text-lg md:!my-auto mb-3">
                  Barber
                </Typography>
                <Typography className="Poppins700 text-[--primary] xl:!text-[40px] lg:!text-4xl md:!text-3xl text-2xl">
                  $29
                  <span className="Poppins600 text-[--black-text] lg:!text-xl md:!text-lg text-base">
                    /month
                  </span>
                </Typography>
              </Box>
              <Box
                data-aos="fade-left"
                data-aos-anchor="#example-anchor"
                data-aos-offset="500"
                data-aos-duration="500"
                className="border-2 border-solid border-[--border-order] !rounded-lg flex !flex-row !justify-between lg:!px-8 px-4 xl:!py-10 py-6 !basis-[48%] items-center"
              >
                <Typography className="Poppins600 xl:!text-[26px] md:!text-xl !text-lg md:!my-auto gap-3">
                  Branch
                </Typography>
                <Typography className="Poppins700 text-[--primary] xl:!text-[40px] lg:!text-4xl md:!text-3xl text-2xl">
                  $149
                  <span className="Poppins600 text-[--black-text] lg:!text-xl md:!text-lg text-base">
                    /month
                  </span>
                </Typography>
              </Box>
            </Box>
          </Box>
        </Box>
      </Box>
      <Footer />
    </>
  );
}

export default Orders;
