"use client";

import { Box } from "@mui/material";
import { useForm } from "react-hook-form";
import * as yup from "yup";
import { yupResolver } from "@hookform/resolvers/yup";
import Footer from "@/components/Footer";
// import TransHeaderSidebar from "@/common/TransHeaderSidebar";
import AboutUsImg from "../../assets/svg/AboutUsImg.svg";
import WorkAlingSection from "@/ui/WorkAlingSection";
import OfferSection from "@/ui/OfferSection";
import AboutQiko from "@/ui/AboutQiko";
import CommonImage from "@/common/CommonImage";
import HeaderSidebar from "@/common/HeaderSidebar";

const phoneRegExp =
  /^((\\+[1-9]{1,4}[ \\-]*)|(\\([0-9]{2,3}\\)[ \\-]*)|([0-9]{2,4})[ \\-]*)*?[0-9]{3,4}?[ \\-]*[0-9]{3,4}?$/;

function AboutUs() {
  const schema = yup.object().shape({
    name: yup.string().required("Name is required"),
    email: yup.string().required("Email is required").email("Email is invalid"),
    phoneNumber: yup
      .string()
      .required("Phone Number is required")
      .matches(phoneRegExp, "Phone number is not valid"),
    message: yup.string().required("Message is rquired"),
  });

  const {
    formState: { errors },
  } = useForm({
    defaultValues: {
      name: "",
      email: "",
      phoneNumber: "",
      message: "",
    },
    resolver: yupResolver(schema),
    mode: "onBlur",
  });

  return (
    <>
      <Box className="linear lg:h-[641px] md::h-[400px] h-[231px] w-full !overflow-hidden">
        <HeaderSidebar PageName="About Us" />
      </Box>
      <Box
        className="5xl:-mt-96 lg:-mt-80 md:mt-[0px] flex justify-center m-auto"
        data-aos="fade-up"
      >
        <CommonImage
          src={AboutUsImg}
          alt="about us"
          className="5xl:max-w-[1364px] 5xl:max-h-[539px] lg:max-w-[900px] lg:max-h-[400px] md:max-w-full md:max-h-[300px] "
        />
      </Box>

      <Box className="flex flex-col justify-center items-center xl:!my-[100px] !mt-[40px] !mb-0 w-full h-full max-w-[1640px] !m-auto lg:px-12 px-5 overflow-hidden">
        <AboutQiko />
      </Box>

      <Box className="5xl:mt-[80px] mt-[40px]">
        <WorkAlingSection />
      </Box>
      <Box className="mt-[160px] sm:px-6 px-4 mb-[100px] !overflow-hidden">
        <OfferSection className="5xl:!max-h-[600px] 5xl:!mb-[280px]" />
      </Box>
      <Footer />
    </>
  );
}

export default AboutUs;
