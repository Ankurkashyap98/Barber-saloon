"use client";
import React, { useState } from "react";
import QikoLogo from "../../../assets/svg/QikoLogo.svg";
import {
  Box,
  Button,
  CssBaseline,
  IconButton,
  InputAdornment,
  InputLabel,
  TextField,
  Typography,
  inputLabelClasses,
} from "@mui/material";
import VisibilityIcon from "@mui/icons-material/Visibility";
import VisibilityOffIcon from "@mui/icons-material/VisibilityOff";
import SideImage from "../../../layout/SideImage";
import Link from "next/link";
import { useForm } from "react-hook-form";
import * as yup from "yup";
import { yupResolver } from "@hookform/resolvers/yup";
import PrimaryHeading from "@/common/PrimaryHeading";
import CommonImage from "@/common/CommonImage";

const phoneRegExp =
  /^((\\+[1-9]{1,4}[ \\-]*)|(\\([0-9]{2,3}\\)[ \\-]*)|([0-9]{2,4})[ \\-]*)*?[0-9]{3,4}?[ \\-]*[0-9]{3,4}?$/;

const Signup = () => {
  // const [user, setUser] = useState({
  //   firstName:"",
  //   lastName:"",
  //   email:"",
  //   postCode:"",
  //   phoneNumber:"",
  //   password:"",
  //   confirmPassword:"",
  // });
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);
  const [isAuthenticated, setIsAuthenticated] = useState(true);

  //YUP VALIDATION WITH REACT_HOOK_FORM
  const schema = yup.object().shape({
    firstName: yup.string().required("First Name is required"),
    lastName: yup.string().required("Last Name is rquired"),
    email: yup.string().required("Email is required").email("Email is invalid"),
    password: yup
      .string()
      .required("Password is required")
      .min(8, "Password mus be atleast 8 characters")
      .matches(/[a-z]/, "at least one lowercase character")
      .matches(
        /[a-zA-Z]+[^a-zA-Z\s]+/,
        "atleast 1 number or special character (@,!,#, etc)."
      ),
    confirmPassword: yup
      .string()
      .required("Password is required")
      .min(8, "Password mus be atleast 8 characters")
      .matches(/[a-z]/, "at least one lowercase character")
      .matches(
        /[a-zA-Z]+[^a-zA-Z\s]+/,
        "atleast 1 number or special character (@,!,#, etc)."
      ),
    phoneNumber: yup
      .string()
      .required("Phone Number is required")
      .matches(phoneRegExp, "Phone number is not valid"),
    postCode: yup
      .string()
      .length(5, "Post Code must be of 5 digits")
      .required("Post Code is required")
      .matches(/^[0-9]{5}/),
  });

  const {
    register,
    handleSubmit,
    formState: { errors },
    reset,
  } = useForm({
    defaultValues: {
      firstName: "",
      lastName: "",
      email: "",
      postCode: "",
      phoneNumber: "",
      password: "",
      confirmPassword: "",
    },
    resolver: yupResolver(schema),
    mode: "onBlur",
  });

  const handleTogglePassword = () => {
    setShowPassword(!showPassword);
  };

  const handleToggleConfirmPassword = () => {
    setShowConfirmPassword(!showConfirmPassword);
  };

  const onSubmitHandler = (data) => {
    console.log(data);
    setIsAuthenticated(true);
    reset();
  };

  return (
    <Box className="flex flex-row">
      <Box className="md:!basis-1/2 sml:!w-full sml:ml-1 xl:!pr-32 xl:!pl-28 lg:!pl-14 lg:!pr-20 md:!pl-8 md:!pr-12 !px-8">
        <CssBaseline />
        <Link href="/">
          <CommonImage
            src={QikoLogo}
            alt="Logo"
            className="w-32 h-20 xl:mb-0 mob:mb-6 mb-4"
          />
        </Link>

        <Box className="max-w-[652px] w-full">
          <Box>
            <PrimaryHeading PrimaryText="Sign" NormalText="Up" />
            <Typography className="Poppins400 !mb-5 lg:!mb-2 md:!mb-4 !mt-2 xl:!mt-2 lg:!mt-2 lg:!text-base !text-xs !pr-4 xsml:!mb-6">
              Join Qiko today and start managing your salon business efficiently.
            </Typography>
          </Box>
          <Box className="w-full">
            <form 
            // onSubmit={handleSubmit(onSubmitHandler)}
            >
              <Box
                className="md:!flex gap-5 !block custom-padding"
                noValidate
                autoComplete="off"
              >
                <Box className="w-full !mb-5">
                  <InputLabel className="!text-[--black-text] Poppins500 !mb-2 lg:!text-sm !text-xs">
                    First Name
                  </InputLabel>
                  <TextField
                    className="Poppins300 w-full"
                    size="small"
                    {...register("firstName")}
                    InputLabelProps={{
                      sx: {
                        [`&.${inputLabelClasses.shrink}`]: {
                          color: "var(--black-text)",
                          fontWeight: "500",
                        },
                      },
                    }}
                    variant="outlined"
                  />
                  <Typography className="!text-xs !text-[--error-message]">
                    {errors.firstName?.message}
                  </Typography>
                </Box>
                <Box className="w-full !mb-5">
                  <InputLabel className="!text-[--black-text] Poppins500 !mb-2 lg:!text-sm !text-xs">
                    Last Name
                  </InputLabel>
                  <TextField
                    size="small"
                    className="!Poppins300 !w-full"
                    {...register("lastName")}
                    InputLabelProps={{
                      sx: {
                        [`&.${inputLabelClasses.shrink}`]: {
                          color: "black",
                          fontWeight: "500",
                        },
                      },
                    }}
                    variant="outlined"
                  />
                  <Typography className="!text-xs !text-[--error-message]">
                    {errors.lastName?.message}
                  </Typography>
                </Box>
              </Box>
              <Box className="w-full ">
                <Box className="w-full !mb-5">
                  <InputLabel className="!text-[--black-text] Poppins500 !mb-2 lg:!text-sm !text-xs">
                    Email Address
                  </InputLabel>
                  <TextField
                    fullWidth
                    size="small"
                    className=""
                    {...register("email")}
                    InputLabelProps={{
                      sx: {
                        [`&.${inputLabelClasses.shrink}`]: {
                          color: "var(--black-text)",
                          fontWeight: "500",
                        },
                      },
                    }}
                  />
                  <Typography className="!text-xs !text-[--error-message]">
                    {errors.email?.message}
                  </Typography>
                </Box>

                <Box className="w-full !mb-5">
                  <InputLabel className="!text-[--black-text] Poppins500 !mb-2 lg:!text-sm !text-xs">
                    Phone Number
                  </InputLabel>
                  <TextField
                    fullWidth
                    sx={{
                      '& input[type="number"]::-webkit-inner-spin-button, & input[type="number"]::-webkit-outer-spin-button':
                        {
                          "-webkit-appearance": "none",
                          margin: 0,
                        },
                      '& input[type="number"]': {
                        "-moz-appearance": "textfield",
                      },
                    }}
                    {...register("phoneNumber")}
                    className=""
                    InputLabelProps={{
                      sx: {
                        [`&.${inputLabelClasses.shrink}`]: {
                          color: "#15c6a6",
                          fontWeight: "500",
                        },
                      },
                    }}
                    type="number"
                    inputProps={{
                      inputMode: "numeric",
                      pattern: "[0-9]*",
                    }}
                    size="small"
                  />
                  <Typography className="!text-xs !text-[--error-message]">
                    {errors.phoneNumber?.message}
                  </Typography>
                </Box>

                <Box className="w-full !mb-5">
                  <InputLabel className="!text-[--black-text] Poppins500 !mb-2 lg:!text-sm !text-xs">
                    Post Code
                  </InputLabel>
                  <TextField
                    fullWidth
                    sx={{
                      '& input[type="number"]::-webkit-inner-spin-button, & input[type="number"]::-webkit-outer-spin-button':
                        {
                          "-webkit-appearance": "none",
                          margin: 0,
                        },
                      '& input[type="number"]': {
                        "-moz-appearance": "textfield",
                      },
                    }}
                    {...register("postCode")}
                    className=""
                    InputLabelProps={{
                      sx: {
                        [`&.${inputLabelClasses.shrink}`]: {
                          color: "var(--primary)",
                          fontWeight: "500",
                        },
                      },
                    }}
                    type="number"
                    inputProps={{
                      inputMode: "numeric",
                      pattern: "[0-9]*",
                    }}
                    size="small"
                  />
                  <Typography className="!text-xs !text-[--error-message]">
                    {errors.postCode?.message}
                  </Typography>
                </Box>

                <Box className="w-full !mb-5">
                  <InputLabel
                    className="!text-[--black-text] Poppins500 !mb-2 lg:!text-sm !text-xs"
                    error={errors.password ? true : false}
                  >
                    Password
                  </InputLabel>
                  <TextField
                    fullWidth
                    size="small"
                    placeholder="●●●●●●●●"
                    className=""
                    {...register("password")}
                    InputLabelProps={{
                      sx: {
                        [`&.${inputLabelClasses.shrink}`]: {
                          color: "black",
                          fontWeight: "500",
                        },
                      },
                    }}
                    type={showPassword ? "text" : "password"}
                    InputProps={{
                      endAdornment: (
                        <InputAdornment position="end">
                          <IconButton onClick={handleTogglePassword} edge="end">
                            {showPassword ? (
                              <VisibilityOffIcon />
                            ) : (
                              <VisibilityIcon />
                            )}
                          </IconButton>
                        </InputAdornment>
                      ),
                    }}
                  />
                  <Typography className="!text-xs !text-[--error-message]">
                    {errors.password?.message}
                  </Typography>
                </Box>

                <Box className="w-full !mb-5">
                  <InputLabel
                    className="!text-[--black-text] Poppins500 !mb-2 lg:!text-sm !text-xs"
                    error={errors.confirmPassword ? true : false}
                  >
                    Confirm Password
                  </InputLabel>
                  <TextField
                    fullWidth
                    size="small"
                    placeholder="●●●●●●●●"
                    {...register("confirmPassword")}
                    InputLabelProps={{
                      sx: {
                        [`&.${inputLabelClasses.shrink}`]: {
                          color: "black",
                          fontWeight: "500",
                        },
                      },
                    }}
                    type={showConfirmPassword ? "text" : "password"}
                    InputProps={{
                      endAdornment: (
                        <InputAdornment position="end">
                          <IconButton
                            onClick={handleToggleConfirmPassword}
                            edge="end"
                          >
                            {showConfirmPassword ? (
                              <VisibilityOffIcon />
                            ) : (
                              <VisibilityIcon />
                            )}
                          </IconButton>
                        </InputAdornment>
                      ),
                    }}
                  />
                  <Typography className="!text-xs !text-[--error-message] lg:!mb-6 !mb-4">
                    {errors.confirmPassword?.message}
                  </Typography>
                </Box>
              </Box>
              <Box className="flex !mt-10">
                <Link
                  type="submit"
                  href='/'
                  className="xl:!text-base !text-sm !bg-[--primary] !whitespace-nowrap !capitalize !rounded-full xl:!py-3 !py-3 !px-6 xl:!px-9 !text-[--white-text] Poppins500 !leading-normal !w-full !text-center"
                  onClick={() => {
                    setIsAuthenticated(true);
                  }}
                >
                  Sign Up
                </Link>
              </Box>
            </form>
            <Box className="text-center !mt-2 !mb-4">
              <Typography className="Poppins400 !text-center w-full lg:!text-sm !text-xs !mt-3 !mb-6">
                Already have an account?{" "}
                <Link href="/auth/signin">
                  <span className="Poppins400 text-[--primary] sm:!text-sm !text-xs">
                    Sign in
                  </span>{" "}
                  here
                </Link>
              </Typography>
            </Box>
          </Box>
        </Box>
      </Box>
      <Box className="hidden md:block md:basis-5/12 overflow-hidden sm:h-screen">
        <SideImage className="object-bottom" />
      </Box>
    </Box>
  );
};

export default Signup;
