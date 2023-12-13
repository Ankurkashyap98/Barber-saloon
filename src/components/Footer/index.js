import { Box, Button, Divider, FormControl, Typography } from "@mui/material";
// import CommonImage from "next/image";
import React, { useEffect } from "react";
import QikoLogoDark from "../../assets/svg/QikoLogoDark.svg";
import GooglePlay from "@/assets/svg/GooglePlay.svg";
import AppleStore from "@/assets/svg/AppleStore.svg";
import { FaInstagram } from "react-icons/fa";
import { SlSocialFacebook } from "react-icons/sl";
import { FaXTwitter } from "react-icons/fa6";
import CommentIcon from "@/assets/svg/CommentIcon.svg";
import Link from "next/link";
import initializeAOS from "../../common/aos.js";
import CommonImage from "@/common/CommonImage";

const footerInfo = [
  { label: "About Us", path: "about-us" },
  { label: "Pricing", path: "/pricing" },
  { label: "Contact Us", path: "/contact-us" },
  { label: "FAQs", path: "/faq" },
];

const getInTouch = [
  { label: "abc@qiko.com", path: "mailto: abc@qiko.com" },
  { label: "+162-8568-1322", path: "tel:+162-8568-1322" },
];

const Footer = () => {
  useEffect(() => {
    initializeAOS(); // Initialize AOS when the component mounts
  }, []);

  return (
    <Box className="bg-[--text-light-black] lg:pt-[64px] lg:pb-[68px] lg:px-[117px] sm:pt-[30px] sm:pb-[30px] sm:px-[40px] pt-4 pb-4 px-4 flex flex-col justify-center items-center overflow-hidden">
      <Box className="max-w-[1640px] w-full bg-[--primary-light] flex-row  rounded-xl mob:!justify-between !justify-center overflow-hidden mob:flex grid items-center ">
        <Box
          data-aos="fade-right"
          data-aos-offset="300"
          data-aos-easing="ease-in-sine"
          className="mob:!py-[57px] py-10 mob:!pl-[70px] !pl-10 mob:!pr-0 !pr-10 mob:!max-w-[630px]"
        >
          <Typography
            style={{ lineHeight: "1.5" }}
            className="Poppins600 5xl:!text-[35.6px] mob:!text-left !text-center !text-2xl !leading-normal"
          >
            Join Us Today And Get All The Latest Information
          </Typography>
        </Box>
        <Box
          data-aos="fade-left"
          data-aos-offset="300"
          data-aos-easing="ease-in-sine"
          className="sm:flex grid items-center mob:!mb-0 mb-10 !justify-center mob:!justify-normal"
        >
          <FormControl className="search-wrapper 5xl:!min-w-[589px] sm:!min-w-[399px] sm:!h-14  sm:!relative !w-full 5xl:!max-w-[589px] sm:!max-w-[399px] !max-w-full mob:left-12 ">
            <input
              type="text"
              placeholder="Enter your email"
              required
              className="shadow-none sm:!pr-[166px] !pr-[34px] Poppins400 !w-full justify-end ml-auto sm:!max-w-[399px] !max-w-full 5xl:!max-w-[589px] !pl-[34px] !py-4 !h-14 !rounded-full h focus:!outline-none"
            />
            <Button className="inputButton !bg-[--primary] !py-4 !px-9 !text-[--white-text] !text-base !Poppins500 !rounded-full sm:!absolute sm:!right-0 sm:!top-0 sm:!mt-0 !mt-3 !capitalize !h-14 ">
              Subscribe
            </Button>
          </FormControl>
          <Box className="mob:block hidden  bg-[--primary-light-theme] !h-[224px] px-20 py-24 rounded-full rounded-tr-[75rem] rounded-br-[75rem]"></Box>
        </Box>
      </Box>

      <Box className="flex mob:flex-row flex-col items-start max-w-[1640px] w-full mt-[68px]" data-aos="fade-up">
        <Box
          // data-aos="fade-right"
          className="mob:!flex !grid mob:!w-auto !w-full !justify-center !flex-col mob:!justify-around mob:!mb-0 !mb-8 "
        >
          <CommonImage
            alt="Logo"
            src={QikoLogoDark}
            className="w-[204px] h-[68px] mb-4"
          />
          <Box className="flex !max-w-[160px] mob:!min-w-fit !min-w-full mob:justify-between !justify-center flex-row gap-10 items-center">
            <Link href="">
              <FaInstagram className="text-[--white-text] w-8 h-8  hover:!text-[--primary] " />
            </Link>
            <Link href="">
              <SlSocialFacebook className="text-[--white-text] w-8 h-8  hover:!text-[--primary] " />
            </Link>
            <Link href="">
              <FaXTwitter className="text-[--white-text] w-6 h-10  hover:!text-[--primary] " />
            </Link>
          </Box>
        </Box>

        <Box className="flex md:!flex-row !flex-col mob:!ml-auto 5xl:gap-[200px] xl:gap-[100px] mob:gap-[60px] mob:!justify-normal !justify-between mob:!w-auto !w-full">
          <Box
            className="flex flex-col md:!text-start !text-center"
            // data-aos="fade-up-right"
          >
            <Typography className="Poppins600 !text-[--white-text] !text-lg md:!mb-7 !mb-5">
              Our Company
            </Typography>
            {footerInfo.map((info) => (
              <>
                <Link
                  href={info.path}
                  key={info.label}
                  className="Poppins400 md:!mb-6 !mb-3 hover-underline-animation md:w-fit w-full hover:!text-[--primary]  !text-[--white-text] !text-base"
                >
                  {info.label}
                </Link>
              </>
            ))}
          </Box>

          <Box
            className="flex flex-col md:!text-start !text-center md:!mt-0 !mt-6"
            // data-aos="fade-up-left"
          >
            <Typography className="Poppins600 !text-[--white-text] !text-lg md:!mb-7 !mb-5">
              Get In Touch
            </Typography>
            {getInTouch.map((info) => (
              <>
                <Link
                  href={info.path}
                  key={info.label}
                  className="Poppins400  hover:!text-[--primary] hover-underline-animation md:w-fit w-full md:!mb-6 !mb-3 !text-[--white-text] !text-base"
                >
                  {info.label}
                </Link>
              </>
            ))}
          </Box>

          <Box
            className="flex lg:flex-row flex-col gap-3 md:!m-1 !m-auto md:!mt-2 !mt-6"
            // data-aos="fade-left"
          >
            <CommonImage
              alt="Logo"
              src={GooglePlay}
              className="w-[151] h-[45px]"
            />
            <CommonImage
              alt="Logo"
              src={AppleStore}
              className="md:!w-[134] !w-full h-[45px]"
            />
          </Box>
        </Box>
      </Box>

      <Box className="flex justify-end flex-row w-full !max-w-[1640px] relative lg:!top-5 lg:!left-14">
        <Box>
          <CommonImage
            alt="Logo"
            src={CommentIcon}
            className="w-[70px] h-[70px] cursor-pointer"
          />
        </Box>
      </Box>

      <Box className="flex flex-row w-full justify-center !max-w-[1640px]">
        <hr className="!text-[--white-text] !w-full" />
      </Box>
      <Box className="flex mob:!flex-row !flex-col !gap-5 w-full justify-between mt-6 !max-w-[1640px]">
        <Typography
          className="Poppins400  !text-[--white-text] sm:!text-base !text-xs mob:!text-start !text-center"
          //   data-aos="fade-left"
          // data-aos-offset="300"
          // data-aos-easing="ease-in-sine"
        >
          Copyright © 2023 Qiko. All Rights Reserved
        </Typography>
        <Link
          href=""
          className="Poppins400  hover:!text-[--primary] hover-underline-animation !text-[--white-text] sm:!text-base !text-xs mob:!text-start !text-center"

          // data-aos="fade-right"
          // data-aos-offset="300"
          // data-aos-easing="ease-in-sine"
        >
          Terms & Conditions | Privacy Policy
        </Link>
      </Box>
    </Box>
  );
};

export default Footer;
