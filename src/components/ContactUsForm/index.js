import { Textarea } from "@mui/joy";
import { Box, InputLabel, TextField, inputLabelClasses } from "@mui/material";
import React from "react";

const ContactUsForm = () => {
  return (
    <Box className="m:px-10 px-6 mb-12 m:pt-[50px] pt-[40px] -mt-80 contact-us-box bg-[--white-text] rounded-[10px]">
      <Box className="!mb-6">
        <InputLabel className="!text-[--black-text] Poppins500 lg:!text-base m:!text-sm !text-xs mb-1">
          Name
        </InputLabel>
        <TextField
          fullWidth
          size="small"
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
        />
        {/* <Typography className="!text-xs !text-[--error-message]">
          {errors.name?.message}
        </Typography> */}
      </Box>

      <Box className="!mb-6">
        <InputLabel className="!text-[--black-text] Poppins500 lg:!text-base m:!text-sm !text-xs mb-1">
          Email Address
        </InputLabel>
        <TextField
          fullWidth
          size="small"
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
        />
        {/* <Typography className="!text-xs !text-[--error-message]">
          {errors.email?.message}
        </Typography> */}
      </Box>

      <Box className="!mb-6">
        <InputLabel className="!text-[--black-text] Poppins500 lg:!text-base m:!text-sm !text-xs mb-1">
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
            style: { padding: "10px" },
          }}
          size="small"
        />
        {/* <Typography className="!text-xs !text-[--error-message]">
          {errors.phoneNumber?.message}
        </Typography> */}
      </Box>

      <Box className="mb-[50px]">
        <InputLabel
          className="!text-[--black-text] Poppins500 lg:!text-base m:!text-sm !text-xs mb-1"
          // error={errors.message ? true : false}
        >
          Message
        </InputLabel>
        <Textarea color="neutral" className="border-[#ababab] " minRows={7} />
        {/* <Typography className="!text-xs !text-[--error-message]">
          {errors.message?.message}
        </Typography> */}
      </Box>

      <Box className="flex justify-center">
        <button className="Poppins500 bg-[--primary] w-[602px] rounded-full m-auto text-base text-[--white-text] md:!py-4 py-3 mb-[53px]">
          Submit
        </button>
      </Box>
    </Box>
  );
};

export default ContactUsForm;
