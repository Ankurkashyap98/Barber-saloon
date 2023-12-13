"use client";
import { Box, Typography, Avatar, Chip } from "@mui/material";
import { useState } from "react";
import { MdOutlineEdit } from "react-icons/md";
import Footer from "@/components/Footer";
import PrimaryHeading from "@/common/PrimaryHeading";
import SalonRegistration from "@/common/SalonRegistration";
import ChangePassword from "@/components/ChangePassword";
import MyAccountButton from "@/components/MyAccountButton";
import PersonalDetails from "@/components/PersonalDetails";
import HeaderSidebar from "@/common/HeaderSidebar";

function MyAccount() {
  const [activeButton, setActiveButton] = useState("personalDetails");
  const [isAuthenticated, setIsAuthenticated] = useState(true);

  return (
    <>
      {/* <NavbarAvatar /> */}
      <HeaderSidebar isAuthenticated={isAuthenticated} />

      <Box className="flex md:!flex-row !flex-col !justify-evenly xl:!mt-40 !mt-32 !mb-[62px] px-4 gap-6 !m-auto !max-w-[1920px] overflow-hidden"
      
      data-aos="fade-up"
     data-aos-anchor-placement="top-bottom"
      >
        <Box className="md:flex grid !max-w-[200px] !w-full md:!flex-col flex-row md:!m-0 !m-auto">
          <PrimaryHeading NormalText="Account" PrimaryText="My" className="text-center" />
          <MyAccountButton
            activeButton={activeButton}
            setActiveButton={setActiveButton}
          />
        </Box>

        {/* Personal Details Form */}
        {activeButton === "personalDetails" ? (
          <Box className="flex md:!mt-[69px] !mt-[15px] !justify-center" data-aos="fade-up"
          data-aos-anchor-placement="top-bottom">
            <Box className="xl:!w-[904px] lg:!w-[550px] md:!w-[440px] boxDimensions w-full boxWidth boxLength rounded-[10px] box-shadow-barber !bg[--disabed-input] sm:!px-[55px] px-[31px]">
              <Typography className="Poppins600 text-[--text-light-black] md:!text-[28px] text-2xl !mt-12">
                Personal Details
              </Typography>
              <Avatar
                src="https://images.unsplash.com/photo-1575936123452-b67c3203c357?q=80&w=1000&auto=format&fit=crop&ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxzZWFyY2h8Mnx8aW1hZ2V8ZW58MHx8MHx8fDA%3D"
                className="xl:!w-[150px] xl:!h-[150px] md:!w-[130px] md:!h-[130px] !w-[110px] !h-[110px] !ml-14 !mt-6 z-[-1]"
              />
              <Chip
                icon={
                  <MdOutlineEdit className="!text-[--primary] xl:!w-5 xl:!h-20 h-16" />
                }
                component="a"
                className="w-[100px] xl:!h-[43px] h-10 !bg-[--white-text] box-shadow-barber xl:!ml-20 md:!ml-[4.5rem] !ml-16 xl:!-mt-8 md:!-mt-7 -mt-6 md:!text-base !text-sm Poppins400 !mb-9"
                label="Edit"
              />
              <PersonalDetails />
            </Box>
          </Box>
        ) : (
          ""
        )}

        {/* Salon Details Form */}
        {activeButton === "salonDetails" ? (
          <Box className="flex md:!mt-[69px] !mt-[15px] !justify-center" data-aos="fade-up"
          data-aos-anchor-placement="top-bottom">
            <Box className="xl:!w-[904px] lg:!w-[550px] md:!w-[440px] w-full boxWidth boxDimensions rounded-[10px] box-shadow-barber sm:!px-[55px] px-[31px]">
              <Typography className="Poppins600 text-[--text-light-black] md:!text-[28px] !text-2xl !mt-12 !mb-[22px]">
                Salon Details
              </Typography>

              <SalonRegistration />
            </Box>
          </Box>
        ) : (
          ""
        )}

        {/* Change Password Form */}
        {activeButton === "changePassword" ? 

          <ChangePassword /> 
          : ""}
      </Box>
      <Footer />
    </>
  );
}

export default MyAccount;
