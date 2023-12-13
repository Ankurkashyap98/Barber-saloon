import CommonImage from "@/common/CommonImage";
import PrimaryHeading from "@/common/PrimaryHeading";
import { Box, Grid, Typography } from "@mui/material";
import React from "react";
import CalendarDateIcon from "../../assets/svg/CalendarDateIcon.svg";
import UsersIcons from "../../assets/svg/UsersIcons.svg";
import EmptyCalendarIcon from "../../assets/svg/EmptyCalendarIcon.svg";
import MobileMessageIcon from "../../assets/svg/MobileMessageIcon.svg";
import MobileTouchIcon from "../../assets/svg/MobileTouchIcon.svg";
import ClipboardIcon from "../../assets/svg/ClipboardIcon.svg";

const featureData = [
  {
    icon: CalendarDateIcon,
    title: "Online Bookings",
    description:
      "Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam, quis nostrud exercitation.",
  },
  {
    icon: UsersIcons,
    title: "Virtual Queues",
    description:
      "Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam, quis nostrud exercitation.",
  },
  {
    icon: EmptyCalendarIcon,
    title: "Check Ins",
    description:
      "Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam, quis nostrud exercitation.",
  },
  {
    icon: MobileMessageIcon,
    title: "SMS Confirmations",
    description:
      "Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam, quis nostrud exercitation.",
  },
  {
    icon: MobileTouchIcon,
    title: "Tailored Experience",
    description:
      "Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam, quis nostrud exercitation.",
  },
  {
    icon: ClipboardIcon,
    title: "Post Shopping Surveys",
    description:
      "Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam, quis nostrud exercitation.",
  },
];

const OfferSection = ({ className }) => {
  return (
    <>
      <Box 
      className={`bg-[--text-light-black]  rounded-2xl lg:pt-[50px] lg:pb-[68px] lg:px-[117px] sm:pt-[30px] sm:pb-[30px] sm:px-[40px] pt-4 pb-4 px-4 ${className}`}
      >
        <Box className="items-center w-full h-full max-w-[1920px] m-auto">
          <Grid container spacing={2} className="items-center">
            <Grid item lg={4} xs={12} data-aos="fade-right">
              <Box>
                <Typography
                  variant="caption"
                  className="uppercase !text-[--primary] mb-8 Poppins500 !text-base rounded-lg justify-center text-center py-1 px-3"
                  style={{ background: "rgba(21, 198, 166, 0.16)" }}
                >
                  Features
                </Typography>
                <PrimaryHeading
                  PrimaryText="What We"
                  className="text-[--white-text] !mt-5"
                  NormalText="Offer"
                />
              </Box>
            </Grid>
            <Grid item lg={8} xs={12} data-aos="fade-left">
              <Box>
                <Typography
                  variant="caption"
                  className="text-[--white-text] Poppins400 !text-base"
                >
                  Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed
                  do eiusmod tempor incididunt ut labore et dolore magna aliqua.
                  Ut enim ad minim veniam, quis nostrud exercitation ullamco
                  laboris nisi ut aliquip ex ea commodo consequat.
                </Typography>
              </Box>
            </Grid>
          </Grid>

          <Box className="mt-14">
            <Grid container spacing={2} className="items-center ">
              {featureData.map((feature, index) => (
                <Grid key={index} item xl={4} md={6} xs={12} className="card-zoom-effect">
                  <Box
                    className="md:p-[42px] sm:p-6 p-4 bg-[--white-text] rounded-lg "
                    style={{
                      boxShadow: "0px 2px 14px 0px rgba(0, 0, 0, 0.10)",
                    }}
                    data-aos="zoom-in"
                  >
                    <Box>
                      <CommonImage
                        src={feature.icon}
                        alt={`${feature.title} Icon`}
                        className="w-12 h-12"
                      />
                      <Typography
                        variant="h6"
                        className="!text-2xl !mt-4 Poppins600 !capitalize text-[--text-light-black]"
                      >
                        {feature.title}
                      </Typography>
                      <Typography
                        variant="caption"
                        className="Poppins400 !mt-2 !text-base text-[--dark-caption-text]"
                      >
                        {feature.description}
                      </Typography>
                    </Box>
                  </Box>
                </Grid>
              ))}
            </Grid>
          </Box>
        </Box>
      </Box>
    </>
  );
};

export default OfferSection;
