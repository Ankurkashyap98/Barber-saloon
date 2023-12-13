import CommonImage from "@/common/CommonImage";
import { Box, Typography } from "@mui/material";
import React, { useEffect } from "react";
import RightStandMobileView from "../../assets/svg/RightBgMobileStand.svg";
import LeftBgMobileStand from "../../assets/svg/LeftBgMobileStand.svg";
import initializeAOS from "../../common/aos.js";

const CustomeBarberApp = () => {
  useEffect(() => {
    initializeAOS(); // Initialize AOS when the component mounts
  }, []);

  return (
    <>
      <Box className="relative m-auto overflow-hidden">
        <Box className="max-w-[1920px] m-auto flex w-full justify-evenly CutomerRightApp">
          <Box
            className="relative lg:w-[50%] lg:max-w-[43%] w-full max-w-full xxl:px-0 lg:px-8 sm:px-6 px-4"
            data-aos="fade-left"
            data-aos-offset="300"
            data-aos-easing="ease-in-sine"
          >
            <Box className=" lg:max-w-[662px] max-w-full table CutomerAdminApp lg:pb-0 pb-[66px]">
              <Typography
                variant="h5"
                className="text-[--text-light-black] !mb-3 Poppins600 !text-[32px]"
              >
                Customer App
              </Typography>
              <Typography
                variant="caption"
                className="text-[--dark-caption-text] Poppins400 !text-[18px]"
              >
                Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do
                eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut
                enim ad minim veniam, quis nostrud exercitation ullamco laboris
                nisi ut aliquip ex ea commodo consequat.
              </Typography>
            </Box>
          </Box>
          <Box
            className="relative bottom-10 lg:w-[57%] w-full lg:justify-end justify-end flex"
            data-aos="fade-right"
            data-aos-offset="300"
            data-aos-easing="ease-in-sine"
          >
            <CommonImage
              src={RightStandMobileView}
              className="lg:max-h-[1012px] 5xl:max-w-[845px] lg:max-w-[545px]"
            />
          </Box>
        </Box>
      </Box>

      <Box className="relative m-auto">
        <Box className="max-w-[1920px] m-auto flex w-full justify-evenly xl:flex-row flex-col-reverse CutomerRightApp">
          <Box
                   data-aos="fade-left"
                   data-aos-offset="300"
                   data-aos-easing="ease-in-sine"
            className="relative lg:w-[50%] 5xl:bottom-[350px] lg:bottom-[200px] lg:max-w-[43%] w-full max-w-full lg:order-0 order-1"
          >
            <CommonImage
              src={LeftBgMobileStand}
              className="lg:max-h-[1012px] 5xl:max-w-[845px] lg:max-w-[545px]"
            />
          </Box>

          <Box
            data-aos="fade-right"
            data-aos-offset="300"
            data-aos-easing="ease-in-sine"
            className="xxl:px-0 lg:px-8 sm:px-6 px-4 relative 5xl:bottom-[150px] lg:bottom-[60px] bottom-[-60px] lg:w-[57%] w-full lg:justify-end justify-center flex lg:order-1 order-0"
          >
            <Box className=" lg:max-w-[662px] max-w-full table relative xxl:right-[160px] 5xl:right-[110px] CutomerAdminApp lg:pb-0 pb-[66px]">
              <Typography
                variant="h5"
                className="text-[--text-light-black] !mb-3 Poppins600 !text-[32px]"
              >
                Barber Admin/Barber App
              </Typography>
              <Typography
                variant="caption"
                className="text-[--dark-caption-text] Poppins400 !text-[18px]"
              >
                Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do
                eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut
                enim ad minim veniam, quis nostrud exercitation ullamco laboris
                nisi ut aliquip ex ea commodo consequat.
              </Typography>
            </Box>
          </Box>
        </Box>
      </Box>
    </>
  );
};

export default CustomeBarberApp;
