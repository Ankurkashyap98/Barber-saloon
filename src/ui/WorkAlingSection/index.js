// import CommonImage from "@/common/CommonImage";
import { Box, Typography } from "@mui/material";
import React from "react";
import MobileAudio from "../../assets/svg/MobileAudio.svg";
import ContactsMobile from "../../assets/svg/ContactsMobile.svg";
import LocationBackup from "../../assets/svg/LocationBackup.svg";
import BarberShopClean from "../../assets/svg/BarberShopClean.svg";
import BookingBarber from "../../assets/svg/BookingBarber.svg";
import RatingStar from "../../assets/svg/RatingStar.svg";
import CommonImage from "@/common/CommonImage";
import PrimaryHeading from "@/common/PrimaryHeading";

const WorkAlingSection = () => {
  return (
    <>
      <Box className="max-w-[1580px] m-auto w-full overflow-hidden">
        <Box className="text-center justify-center flex" data-aos="zoom-out-up">
          <PrimaryHeading PrimaryText="How We" NormalText="Work" />
        </Box>

        <Box className="m-auto pathConnection xl:!mt-16 mt-8 md:px-9 sm:px-5 px-3">
          <Box className="sm:flex grid justify-center lg:pr-[380px] pr-0 lg:mt-auto mt-10  w-full relative " data-aos="zoom-in-up">
            <Box>
              <CommonImage
                src={MobileAudio}
                alt="Audio Mobile Image"
                className="max-w-[208px] relative left-8 max-h-[208px] mt-4"
              />
            </Box>
            <Box className="flex gap-3">
              <Typography
                variant="h6"
                className="bg-[--primary] Poppins600 h-fit !text-[20px]  rounded-full text-[--white-text] w-fit min-w-[34px] min-h-[34px] justify-center flex items-center text-center"
              >
                1
              </Typography>
              <Box className=" w-full max-w-[398px]">
                <Typography
                  variant="h5"
                  className="Poppins600 text-[--black-text]  !text-[20px] capitalize"
                >
                  Customer looks for a new salon
                </Typography>
                <Typography
                  variant="caption"
                  className="Poppins400 text-[--dark-caption-text]  !text-base capitalize"
                >
                  Browse through our extensive list of verified salons and barbershops 
                  in your area. View ratings, reviews, services offered, and real-time 
                  availability to find the perfect match for your grooming needs.
                </Typography>
              </Box>
            </Box>
          </Box>

          <Box data-aos="fade-right" className="sm:flex grid justify-center lg:pl-[500px] pl-0 lg:mt-auto mt-10 lg:bottom-14 w-full relative">
            <Box>
              <CommonImage
                src={ContactsMobile}
                alt="Audio Mobile Image"
                className="max-w-[208px] max-h-[208px]"
              />
            </Box>
            <Box className="flex gap-3 mt-10">
              <Typography
                variant="h6"
                className="bg-[--primary] Poppins600 h-fit !text-[20px]  rounded-full text-[--white-text] w-fit min-w-[34px] min-h-[34px] justify-center flex items-center text-center"
              >
                2
              </Typography>
              <Box className="w-full max-w-[398px]">
                <Typography
                  variant="h5"
                  className="Poppins600 text-[--black-text]  !text-[20px] capitalize"
                >
                  Customer Enters a digital queue
                </Typography>
                <Typography
                  variant="caption"
                  className="Poppins400 text-[--dark-caption-text]  !text-base capitalize"
                >
                  Book your appointment instantly or join a virtual queue without physically 
                  waiting at the salon. Select your preferred barber, services, and time slot 
                  with just a few taps on your mobile device.
                </Typography>
              </Box>
            </Box>
          </Box>

          <Box data-aos="fade-left" className="lg:flex grid lg:justify-between justify-center lg:mt-auto mt-10 w-full lg:bottom-9 relative">
            <Box className="sm:flex grid lg:row flex-row-reverse justify-end lg:justify-center">
              <Box className="flex gap-3 mt-10 sm:order-0 order-1">
                <Typography
                  variant="h6"
                  className="bg-[--primary] Poppins600 h-fit !text-[20px]  rounded-full text-[--white-text] w-fit min-w-[34px] min-h-[34px] justify-center flex items-center text-center"
                >
                  3
                </Typography>
                <Box className="w-full max-w-[346px]">
                  <Typography
                    variant="h5"
                    className="Poppins600 text-[--black-text]  !text-[20px] capitalize"
                  >
                    Customer tracks Live Timer & Locations Updates
                  </Typography>
                  <Typography
                    variant="caption"
                    className="Poppins400 text-[--dark-caption-text]  !text-base capitalize"
                  >
                    Stay updated with real-time notifications about your queue position and 
                    estimated wait time. Get turn-by-turn directions to the salon and receive 
                    alerts when it's almost your turn.
                  </Typography>
                </Box>
              </Box>

              <Box>
                <CommonImage
                  src={LocationBackup}
                  alt="Audio Mobile Image"
                  className="max-w-[208px] max-h-[208px]"
                />
              </Box>
            </Box>

            <Box data-aos="fade-right" className="sm:flex grid lg:top-12 relative lg:mt-auto mt-10">
              <Box>
                <CommonImage
                  src={BarberShopClean}
                  alt="Audio Mobile Image"
                  className="max-w-[208px] max-h-[208px]"
                />
              </Box>
              <Box className="flex gap-3 mt-10">
                <Typography
                  variant="h6"
                  className="bg-[--primary] Poppins600 h-fit !text-[20px]  rounded-full text-[--white-text] w-fit min-w-[34px] min-h-[34px] justify-center flex items-center text-center"
                >
                  4
                </Typography>
                <Box className="w-full max-w-[398px]">
                  <Typography
                    variant="h5"
                    className="Poppins600 text-[--black-text]  !text-[20px] capitalize"
                  >
                    Customer visits your salon
                  </Typography>
                  <Typography
                    variant="caption"
                    className="Poppins400 text-[--dark-caption-text]  !text-base capitalize"
                  >
                    Arrive at the salon at your scheduled time and skip the waiting room. 
                    Check in quickly using the app and enjoy your premium grooming experience 
                    with your preferred barber or stylist.
                  </Typography>
                </Box>
              </Box>
            </Box>
          </Box>

          <Box data-aos="zoom-in-right" className="sm:flex justify-center lg:justify-center md:ml-[-50px] xs:ml-[-30px] ml-0 lg:ml-0 lg:flex-row sm:flex-row-reverse flex-col grid  relative lg:pl-[60px]  pl-0 lg:mt-auto mt-10">
            <Box className="flex gap-3 mt-10 sm:!order-0 order-1">
              <Typography
                variant="h6"
                className="bg-[--primary] Poppins600 h-fit !text-[20px] rounded-full text-[--white-text] w-fit min-w-[34px] min-h-[34px] justify-center  flex items-center text-center"
              >
                5
              </Typography>
              <Box className="w-full max-w-[346px]">
                <Typography
                  variant="h5"
                  className="Poppins600 text-[--black-text]  !text-[20px] capitalize"
                >
                  Customer checks-out
                </Typography>
                <Typography
                  variant="caption"
                  className="Poppins400 text-[--dark-caption-text]  !text-base capitalize"
                >
                  Complete your payment seamlessly through the app with multiple payment options. 
                  View your service history and receive digital receipts for all transactions 
                  in one convenient place.
                </Typography>
              </Box>
            </Box>

            <Box className="sm:order-1 order-0">
              <CommonImage
                src={BookingBarber}
                alt="Audio Mobile Image"
                className="max-w-[208px] max-h-[208px]"
              />
            </Box>
          </Box>

          <Box data-aos="zoom-in-left" className="sm:flex grid justify-center lg:pl-[280px] pl-0 lg:top-14 w-full lg:mt-auto mt-14 relative">
            <Box>
              <CommonImage
                src={RatingStar}
                alt="Audio Mobile Image"
                className="max-w-[208px] max-h-[208px]"
              />
            </Box>
            <Box className="flex gap-3 lg:mt-16 relative lg:left-12 lg:top-6">
              <Typography
                variant="h6"
                className="bg-[--primary] Poppins600 h-fit !text-[20px]  rounded-full text-[--white-text] w-fit min-w-[34px] min-h-[34px] justify-center flex items-center text-center"
              >
                6
              </Typography>
              <Box className="w-full max-w-[398px]">
                <Typography
                  variant="h5"
                  className="Poppins600 text-[--black-text]  !text-[20px] capitalize"
                >
                  Customer gives you a review
                </Typography>
                <Typography
                  variant="caption"
                  className="Poppins400 text-[--dark-caption-text]  !text-base capitalize"
                >
                  Share your experience by rating your barber and leaving a review. 
                  Help other customers discover great stylists and salons while helping 
                  barbershops improve their services.
                </Typography>
              </Box>
            </Box>
          </Box>
        </Box>
      </Box>
    </>
  );
};

export default WorkAlingSection;
