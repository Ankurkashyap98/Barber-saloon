"use client";
import React, { useState } from "react";
import QikoLogo from "../../../assets/svg/QikoLogo.svg";
import {
  Box,
  Button,
  CssBaseline,
  IconButton,
  InputAdornment,
  TextField,
  Toolbar,
  Typography,
} from "@mui/material";
import VisibilityIcon from "@mui/icons-material/Visibility";
import VisibilityOffIcon from "@mui/icons-material/VisibilityOff";
import SideImage from "../../../layout/SideImage";
import InputLabel, { inputLabelClasses } from "@mui/material/InputLabel";
import Link from "next/link";
import { useForm } from "react-hook-form";
import * as yup from "yup";
import { yupResolver } from "@hookform/resolvers/yup";
import { useRouter } from "next/navigation";
import axiosInstance from "@/lib/axios";
import PrimaryHeading from "@/common/PrimaryHeading";
import CommonImage from "@/common/CommonImage";
import FormTabs from "@/common/FormTabs";

const phoneRegExp =
  /^((\\+[1-9]{1,4}[ \\-]*)|(\\([0-9]{2,3}\\)[ \\-]*)|([0-9]{2,4})[ \\-]*)*?[0-9]{3,4}?[ \\-]*[0-9]{3,4}?$/;

const SignIn = () => {
  const [showPassword, setShowPassword] = useState(false);
  const [selectedItem, setSelectedItem] = React.useState(1);
  const [user, setUser] = useState({
    email: "",
    phoneNumber: "",
    password: "",
  });
  const router = useRouter();

  //YUP VALIDATION WITH REACT-HOOK-FORM
  const emailSchema = yup.object().shape({
    email: yup.string().required("Email is required").email("Email is invalid"),
    password: yup
      .string()
      .required("Password is required")
      .min(8, "Password must be atleast 8 characters")
      .matches(/[a-z]/, "at least one lowercase char")
      .matches(/[A-Z]/, "at least one uppercase char"),
  });

  const phoneSchema = yup.object().shape({
    phoneNumber: yup
      .string()
      .required("Phone Number is required")
      .matches(phoneRegExp, "Phone number is not valid"),
  });

  const schema = selectedItem === 1 ? emailSchema : phoneSchema;

  const {
    register,
    handleSubmit,
    formState: { errors },
    reset,
  } = useForm({
    defaultValues: {
      email: "",
      password: "",
      phoneNumber: "",
    },
    resolver: yupResolver(schema),
    mode: "onChange",
  });

  const handleTogglePassword = () => {
    setShowPassword(!showPassword);
  };

  // const onSubmitHandler = async () => {
  //   try {
  //     const response = await axiosInstance.post("/saloon/web-login", {
  //       phone: user.phoneNumber,
  //       countryCode: "+91",
  //     });
  //     console.log("Response data", response);
  //     setUser(user);
  //     reset();
  //     router.push("/auth/otp");
  //   } catch (error) {
  //     console.error("Error submitting data", error);
  //   }
  // };

  return (
    <>
      <Box className="!flex !flex-row ">
        <Box className="md:basis-1/2 sml:!w-full sml:ml-1 xl:!pr-28 xl:!pl-28 lg:!pl-14 lg:!pr-20 md:!pl-8 md:!pr-12 !px-8">
          <CssBaseline />
          <Link href="/">
          <CommonImage
            src={QikoLogo}
            alt="Logo"
            className="w-32 h-20 xl:mb-0 mob:mb-6 mb-4"
          />
        </Link>
          <Box>
            <Box className="max-w-[652px] !w-full">
              <Box className="md:!mt-10 xl:!mt-0 xsml:!mt-12">
                <PrimaryHeading PrimaryText="Sign" NormalText="In" />
                <Typography className="Poppins400 !mb-5 lg:!mb-2 md:!mb-4 !mt-2 xl:!mt-2 lg:!mt-2 lg:!text-base !text-xs !pr-4 xsml:!mb-6">
                  Welcome back! Sign in to manage your salon, view bookings, and grow your business.
                </Typography>
              </Box>
              <Box className="!mb-4 w-full">
                <FormTabs
                  Tab1="Email Address"
                  Tab2="Phone Number"
                  selectedItem={selectedItem}
                  setSelectedItem={setSelectedItem}
                />
              </Box>

              {/* Form - Sign in with email password and Sign in with phone number */}
              {selectedItem === 1 ? (
                <Box>
                  <form
                  // onSubmit={handleSubmit(onSubmitHandler)}
                  >
                    <Box className="!w-full !mt-9">
                      {/* Email Address Form */}
                      <InputLabel className="!text-[--black-text] Poppins500 !mb-2 lg:!text-sm !text-xs">
                        Email Address
                      </InputLabel>
                      <TextField
                        fullWidth
                        size="small"
                        //   {...register("email")}
                        InputLabelProps={{
                          sx: {
                            [`&.${inputLabelClasses.shrink}`]: {
                              color: "var(--black-text)",
                              fontWeight: "500",
                            },
                          },
                        }}
                        sx={{
                          "& input": {
                            padding: "10px",
                          },
                        }}
                        value={user.email}
                        onChange={(e) =>
                          setUser({ ...user, email: e.target.value })
                        }
                      />
                      <Typography className="!text-xs !text-[--error-message] !mb-8">
                        {errors.email?.message}
                      </Typography>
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
                              <IconButton
                                onClick={handleTogglePassword}
                                edge="end"
                              >
                                {showPassword ? (
                                  <VisibilityOffIcon />
                                ) : (
                                  <VisibilityIcon />
                                )}
                              </IconButton>
                            </InputAdornment>
                          ),
                        }}
                        value={user.password}
                        onChange={(e) =>
                          setUser({ ...user, password: e.target.value })
                        }
                      />
                    </Box>
                    <Typography className="!text-xs !text-[--error-message] !mb-8">
                      {errors.password?.message}
                    </Typography>
                    <Button
                      type="submit"
                      className="!mt-12 xl:!text-base !text-sm !bg-[--primary] !whitespace-nowrap !capitalize !rounded-full xl:!py-3 !py-3 !px-6 xl:!px-9 !text-[--white-text] Poppins500 !leading-normal !w-full"
                    >
                      Sign In
                    </Button>
                  </form>
                </Box>
              ) : (
                <Box>
                  {/* Phone Number Form */}
                  <form 
                  // onSubmit={handleSubmit(onSubmitHandler)}
                  >
                    <Box className="w-full !mt-12 !mb-8">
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
                        className="mb-2"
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
                        value={user.phoneNumber}
                        onChange={(e) =>
                          setUser({ ...user, phoneNumber: e.target.value })
                        }
                        size="small"
                      />
                      <Typography className="!text-xs !text-[--error-message] !mb-8">
                        {errors.phoneNumber?.message}
                      </Typography>
                    </Box>

                    <Button
                      type="submit"
                      className="!mt-12 xl:!text-base !text-sm !bg-[--primary] !whitespace-nowrap !capitalize !rounded-full xl:!py-3 !py-3 !px-6 xl:!px-9 !text-[--white-text] Poppins500 !leading-normal !w-full"
                    >
                      Sign In
                    </Button>
                  </form>
                </Box>
              )}

              <Typography className="Poppins400 !text-center w-full lg:!text-sm !text-xs !mt-3 !mb-6">
                Do not have an account?{" "}
                <Link href="/auth/signup">
                  <span className="Poppins400 text-[--primary]">Sign Up </span>
                </Link>
                here
              </Typography>
            </Box>
          </Box>
        </Box>
        <Box className="hidden md:block md:basis-1/2 overflow-hidden sm:h-screen">
          <SideImage className="object-bottom" />
        </Box>
      </Box>
    </>
  );
};

export default SignIn;
