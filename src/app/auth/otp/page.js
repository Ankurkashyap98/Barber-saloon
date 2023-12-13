"use client";
import React, { useEffect, useState } from "react";
import QikoLogo from "../../../assets/svg/QikoLogo.svg";
import {
  Box,
  Button,
  CssBaseline,
  InputLabel,
  TextField,
  Toolbar,
  Typography,
  inputLabelClasses,
} from "@mui/material";
import SideImage from "../../../layout/SideImage";
import { MdOutlineEdit } from "react-icons/md";
import Link from "next/link";
import { useForm } from "react-hook-form";
import * as yup from "yup";
import { yupResolver } from "@hookform/resolvers/yup";
import CommonImage from "@/common/CommonImage";
import PrimaryHeading from "@/common/PrimaryHeading";

const SignInWithOTP = () => {
  const [otp, setOtp] = useState("");
  const [minutes, setMinutes] = useState(0);
  const [seconds, setSeconds] = useState(40);

  const schema = yup.object().shape({
    otp: yup
      .string()
      .required("OTP is required")
      .matches(/^\d+$/, "OTP must contain only digits"),
  });

  const {
    register,
    handleSubmit,
    formState: { errors },
    reset,
  } = useForm({
    defaultValues: {
      otp: "",
    },
    resolver: yupResolver(schema),
    mode: "onBlur",
  });

  const onSubmitHandler = (data) => {
    console.log({ data });
    reset();
  };

  useEffect(() => {
    // Function to handle the countdown logic
    const interval = setInterval(() => {
      // Decrease seconds if greater than 0
      if (seconds > 0) {
        setSeconds(seconds - 1);
      }
      if (seconds === 0) {
        if (minutes === 0) {
          clearInterval(interval);
        } else {
          setSeconds(59);
          setMinutes(minutes - 1);
        }
      }
    }, 1000);

    return () => {
      clearInterval(interval);
    };
  }, [seconds, minutes]);

  const resendOTP = () => {
    setMinutes(0);
    setSeconds(40);
  };

  return (
    <>
      <Box className="!flex !flex-row">
        <Box className="md:basis-1/2 sml:!w-full sml:ml-1 xl:!pr-28 xl:!pl-28 lg:!pl-14 lg:!pr-20 md:!pl-8 md:!pr-12 !px-8">
          <CssBaseline />
          <Link href="/">
            <CommonImage
              src={QikoLogo}
              alt="Logo"
              className="w-32 h-20 xl:mb-0 mob:mb-6 mb-4"
            />
          </Link>
          <Box className="sm:!mt-28 !mt-20">
            <PrimaryHeading PrimaryText="Sign In via" NormalText="OTP" />
            <Box>
              <Box className="max-w-[652px] !w-full">
                <Typography className="Poppins400 !mb-5 lg:!mb-2 md:!mb-4 !mt-2 xl:!mt-2 lg:!mt-2 lg:!text-base !text-xs !pr-4 xsml:!mb-6">
                  Enter the 4-digit code sent to you at +91 ******6789 &nbsp;
                  <MdOutlineEdit
                    color="var(--primary)"
                    className="inline mb-1"
                  />
                </Typography>
              </Box>
            </Box>
            <Box className="!mb-4" noValidate autoComplete="off"></Box>
            <form 
            onSubmit={handleSubmit(onSubmitHandler)}
            >
              <Box className="!w-full !mb-8">
                <InputLabel className="!text-[--black-text] Poppins500 !mb-2 lg:!text-sm !text-xs">
                  OTP
                </InputLabel>
                <TextField
                  fullWidth
                  {...register("otp")}
                  className="Poppins400"
                  sx={{
                    '& input[type="number"]::-webkit-inner-spin-button, & input[type="number"]::-webkit-outer-spin-button':
                      {
                        "-webkit-appearance": "none",
                      },
                    '& input[type="number"]': {
                      "-moz-appearance": "textfield",
                    },
                  }}
                  InputLabelProps={{
                    sx: {
                      [`&.${inputLabelClasses.shrink}`]: {
                        color: "var(--primary)",
                        fontWeight: "400",
                      },
                    },
                  }}
                  value={otp}
                  onChange={({ target }) => {
                    setOtp(target.value);
                  }}
                  type="number"
                  inputProps={{
                    inputMode: "numeric",
                    pattern: "[0-9]*",
                  }}
                  size="small"
                />
                <Typography className="!text-xs !text-[--error-message]">
                  {errors.otp?.message}
                </Typography>
              </Box>
              <Button
                type="submit"
                className="!mt-12 xl:!text-base !text-sm !bg-[--primary] !whitespace-nowrap !capitalize !rounded-full xl:!py-3 !py-3 !px-6 xl:!px-9 !text-[--white-text] Poppins500 !leading-normal !w-full"
              >
                Sign In
              </Button>
            </form>
            <Typography className="Poppins400 !text-center w-full lg:!text-sm !text-xs !mt-3 !mb-6">
              Didn&apos;t receive the code?&nbsp;{" "}
              {seconds > 0 ? (
                <Typography className="Poppins400 text-[--primary] !xl:text-xs !text-xs lg:!text-sm">
                  Resend ({minutes < 10 ? `0${minutes}` : minutes}:
                  {seconds < 10 ? `0${seconds}` : seconds})
                </Typography>
              ) : (
                <Button
                  disabled={seconds > 0}
                  className="Poppins400 text-[--primary] !xl:text-xs !text-xs lg:!text-sm !normal-case !p-0 ml-[-0.5rem] mb-[0.05rem]"
                  onClick={resendOTP}
                >
                  Resend
                </Button>
              )}
            </Typography>
          </Box>
        </Box>
        <Box className="!hidden md:!block md:!basis-1/2 !overflow-hidden sm:!h-screen">
          <SideImage className="!object-bottom" />
        </Box>
      </Box>
    </>
  );
};

export default SignInWithOTP;

// #15c6a6
