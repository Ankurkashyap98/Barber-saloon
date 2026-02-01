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
      "Book appointments anytime, anywhere with our easy-to-use online booking system. Choose your preferred date, time, and barber with real-time availability updates and instant confirmation.",
  },
  {
    icon: UsersIcons,
    title: "Virtual Queues",
    description:
      "Join the queue remotely and track your position in real-time. No more physical waiting rooms - manage your time efficiently while we keep you updated on your turn.",
  },
  {
    icon: EmptyCalendarIcon,
    title: "Check Ins",
    description:
      "Quick and contactless check-in using your mobile device. Simply scan the QR code or tap check-in when you arrive, and we'll notify your barber immediately.",
  },
  {
    icon: MobileMessageIcon,
    title: "SMS Confirmations",
    description:
      "Receive instant SMS notifications for booking confirmations, reminders, and queue updates. Stay informed with timely alerts about your appointment status and estimated wait time.",
  },
  {
    icon: MobileTouchIcon,
    title: "Tailored Experience",
    description:
      "Personalized service recommendations based on your preferences and history. Save your favorite styles, barbers, and services for a customized grooming experience every time.",
  },
  {
    icon: ClipboardIcon,
    title: "Post Shopping Surveys",
    description:
      "Share your feedback through quick post-service surveys. Help us improve our services and assist other customers in making informed decisions about their grooming needs.",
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
                  Discover our comprehensive suite of features designed to streamline 
                  your salon booking experience. From online appointments to personalized 
                  services, we provide everything you need for convenient and efficient 
                  grooming management.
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
