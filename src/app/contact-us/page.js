"use client";
import { Box, Typography } from "@mui/material";
import { IoMdMail } from "react-icons/io";
import { MdCall } from "react-icons/md";
import { useForm } from "react-hook-form";
import * as yup from "yup";
import { yupResolver } from "@hookform/resolvers/yup";
import Footer from "@/components/Footer";
// import TransHeaderSidebar from "@/common/TransHeaderSidebar";
import ContactUsForm from "@/components/ContactUsForm";
import HeaderSidebar from "@/common/HeaderSidebar";

const phoneRegExp =
  /^((\\+[1-9]{1,4}[ \\-]*)|(\\([0-9]{2,3}\\)[ \\-]*)|([0-9]{2,4})[ \\-]*)*?[0-9]{3,4}?[ \\-]*[0-9]{3,4}?$/;

function ContactUs() {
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
    handleSubmit,
    reset,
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

  const onSubmitHandler = (data) => {
    console.log({ data });
    reset();
  };

  return (
    <>
      <Box className="linear h-[641px] w-full">
        {/* <TransHeaderSidebar
          PageName="Contact Us"
          PageText="If you need help or have a question, we're here for you"
        /> */}
        <HeaderSidebar
          PageName="Contact Us"
          PageText="If you need help or have a question, we're here for you"
        />
      </Box>
      <Box
        className="m-auto  lg:w-[683px] md:w-full lg:!px-0 sm:px-10 px-5"
        noValidate
        autoComplete="off"
        data-aos="fade-up"
      >
        <form onSubmit={handleSubmit(onSubmitHandler)}>
          <ContactUsForm />
        </form>
      </Box>

      <Box
        className="flex xl:!flex-row flex-col 
      xxl:px-0 md:px-12 px-4 justify-center 
      !max-w-[1640px] !m-auto
      !mb-[51px] !mt-[100px] !overflow-hidden
      "
      >
        <Box
          className="flex flex-col !basis-[75%] xl:!basis-[60%] lg:!basis-[80%] !-mt-2 md:!justify-center"
          data-aos="zoom-in-right"
        >
          <Typography className="Poppins600 lg:!text-[40px] md:!text-3xl !text-2xl mb-4">
            Get in touch with us
          </Typography>
          <Typography className="Poppins400 lg:!text-base 5xl:max-w-[806px] xl:max-w-[600px] w-full !text-sm !text-[#4A4A4A] xl:pr-5 xl:!mb-0 !mb-12">
            Have questions about our salon booking platform? Need assistance with your 
            account or booking? Our dedicated support team is here to help you. Reach out 
            to us through email or phone, and we'll get back to you as soon as possible. 
            We're committed to providing you with the best experience.
          </Typography>
        </Box>

        <Box
          data-aos="zoom-in-left"
          className="flex 5xl:!flex-row !flex-col 5xl:gap-5"
        >
          <Box
            className="flex flex-row lg:!max-w-[395px]  lg:!min-w-[395px] !w-full border border-solid border-[#D3D3D3] 
           md:!mb-8 !mb-4 rounded-lg xl:!h-32 h-24 
           "
          >
            <Box className="xl:!pt-12 pt-9 m:!pl-[30px] !pl-5">
              <IoMdMail className="text-[--primary] xl:!w-8 xl:!h-8 h-6 w-6" />
            </Box>
            <Box className="flex flex-col m:!pl-8 xl:!pt-8 !pl-4 pt-6">
              <Typography className="Poppins400 xl:!text-base m:!text-sm sml:!text-xs">
                Send us an email
              </Typography>
              <Typography className="Poppins600 xl:!text-xl m:!text-lg sml:!text-base">
                abc@qiko.com
              </Typography>
            </Box>
          </Box>

          <Box
            className="flex flex-row border border-solid lg:!max-w-[395px] lg:!min-w-[395px] !w-full border-[#D3D3D3]  rounded-lg
           xl:!h-32 h-24 
           "
          >
            <Box className="xl:!pt-12 pt-9 m:!pl-[30px] !pl-5">
              <MdCall className="text-[--primary] xl:!w-8 xl:!h-8 h-6 w-6" />
            </Box>
            <Box className="flex flex-col m:!pl-5 pl-4 xl:!pt-8 pt-6">
              <Typography className="Poppins400 xl:!text-base m:!text-sm sml:!text-xs">
                Give us a call
              </Typography>
              <Typography className="Poppins600 xl:!text-xl m:!text-lg sml:!text-base">
                +162-8568-1322
              </Typography>
            </Box>
          </Box>
        </Box>
      </Box>
      <Footer />
    </>
  );
}

export default ContactUs;
