import { Box, InputLabel, TextField, inputLabelClasses } from '@mui/material'
import React from 'react'

const PersonalDetails = () => {
  return (
    <Box>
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
      </Box>
      <Box className="w-full !mb-5">
        <InputLabel className="!text-[--black-text] Poppins500 !mb-2 lg:!text-sm !text-xs">
          Last Name
        </InputLabel>
        <TextField
          size="small"
          className="!Poppins300 !w-full"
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
      </Box>
    </Box>

    <Box className="mb-6">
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
      />
    </Box>

    <Box className="mb-6">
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
        //   {...register("phoneNumber")}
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
    </Box>

    <Box className="">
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
        //   {...register("postCode")}
        className="!mb-5"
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
          style: { padding: "10px" },
        }}
        size="small"
      />
    </Box>
    <Box className="flex align-center justify-center mt-20 mb-[69px]">
      <button className="bg-[--primary] text-[--white-text] Poppins500 text-base py-4 px-9 rounded-full">
        Save
      </button>
    </Box>
  </Box>
  )
}

export default PersonalDetails;