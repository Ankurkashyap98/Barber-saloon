"use client";
import {
  Box,
  IconButton,
  InputAdornment,
  InputLabel,
  TextField,
  Typography,
  inputLabelClasses,
} from "@mui/material";
import React, { useState } from "react";
import { FaEye, FaEyeSlash } from "react-icons/fa";

function ChangePassword() {
  const [showCurrentPassword, setShowCurrentPassword] = useState(false);
  const [showNewPassword, setShowNewPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);

  const handleToggleCurrentPassword = () => {
    setShowCurrentPassword(!showCurrentPassword);
  };

  const handleToggleNewPassword = () => {
    setShowNewPassword(!showNewPassword);
  };

  const handleToggleConfirmPassword = () => {
    setShowConfirmPassword(!showConfirmPassword);
  };

  return (
    <Box className="flex md:!mt-[69px] !mt-[15px] !justify-center" >
      <Box className="xl:!w-[904px] lg:!w-[550px] md:!w-[440px] w-full boxWidth boxDimensions rounded-[10px] box-shadow-barber sm:!px-[55px] px-[31px]">
        <Typography className="Poppins600 text-[-text-light-black] md:!text-[28px] !text-2xl !mt-12 !mb-[22px]">
          Change Password
        </Typography>

        <Box>
          <Box className="!mb-6">
            <InputLabel className="!text-[--black-text] Poppins500 !mb-1 lg:!text-sm !text-xs">
              Current Password
            </InputLabel>
            <TextField
              fullWidth
              size="small"
              placeholder="●●●●●●●●"
              // {...register("password")}
              InputLabelProps={{
                sx: {
                  [`&.${inputLabelClasses.shrink}`]: {
                    color: "black",
                    fontWeight: "500",
                  },
                },
              }}
              type={showCurrentPassword ? "text" : "password"}
              InputProps={{
                endAdornment: (
                  <InputAdornment position="end">
                    <IconButton
                      onClick={handleToggleCurrentPassword}
                      edge="end"
                    >
                      {showCurrentPassword ? <FaEyeSlash /> : <FaEye />}
                    </IconButton>
                  </InputAdornment>
                ),
              }}
              sx={{
                "& input": {
                  padding: "10px",
                },
              }}
            />
          </Box>

          <Box className="!mb-6">
            <InputLabel className="!text-[--black-text] Poppins500 !mb-1 lg:!text-sm !text-xs">
              New Password
            </InputLabel>
            <TextField
              fullWidth
              size="small"
              placeholder="●●●●●●●●"
              // {...register("password")}
              InputLabelProps={{
                sx: {
                  [`&.${inputLabelClasses.shrink}`]: {
                    color: "black",
                    fontWeight: "500",
                  },
                },
              }}
              type={showNewPassword ? "text" : "password"}
              InputProps={{
                endAdornment: (
                  <InputAdornment position="end">
                    <IconButton onClick={handleToggleNewPassword} edge="end">
                      {showNewPassword ? <FaEyeSlash /> : <FaEye />}
                    </IconButton>
                  </InputAdornment>
                ),
              }}
              sx={{
                "& input": {
                  padding: "10px",
                },
              }}
            />
          </Box>

          <Box className="!mb-6">
            <InputLabel className="!text-[--black-text] Poppins500 !mb-1 lg:!text-sm !text-xs">
              Confirm Password
            </InputLabel>
            <TextField
              fullWidth
              size="small"
              placeholder="●●●●●●●●"
              // {...register("password")}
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
                      {showConfirmPassword ? <FaEyeSlash /> : <FaEye />}
                    </IconButton>
                  </InputAdornment>
                ),
              }}
              sx={{
                "& input": {
                  padding: "10px",
                },
              }}
            />
          </Box>

          <Box className="flex align-center justify-center mt-[60px] mb-[69px]">
            <button className="bg-[--primary] text-[--white-text] Poppins500 text-base py-4 px-9 rounded-full">
              Update
            </button>
          </Box>
        </Box>
      </Box>
    </Box>
  );
}

export default ChangePassword;
