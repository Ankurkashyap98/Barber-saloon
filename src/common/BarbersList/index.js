"use client";
import {
  Box,
  Button,
  InputLabel,
  Menu,
  MenuItem,
  TextField,
  inputLabelClasses,
  useTheme,
} from "@mui/material";
import React, { useState } from "react";
import { IoIosArrowDown } from "react-icons/io";
import { MdOutlineEdit } from "react-icons/md";

const BarbersList = () => {
  const [anchorElInv, setAnchorElInv] = useState(null);
  const theme = useTheme();
  const fontSize = theme.breakpoints.down("xs") ? "13px" : "15px";
  const handleClickInv = (event) => {
    setAnchorElInv(event.currentTarget);
  };

  const handleCloseInv = () => {
    setAnchorElInv(null);
  };

  return (
    <Box
      data-aos="fade-up"
      data-aos-anchor-placement="bottom-bottom"
      className="overflow-hidden flex lg:!flex-row !flex-col !items-center !justify-center xl:!w-[1361px] !rounded-[10px] box-shadow-barber !py-8 !mx-auto !px-10 lg:!w-auto !w-full gap-6 mt-10"
    >
      <Box className="flex !flex-col !w-full !justify-between">
        <InputLabel className="!text-[--black-text] Poppins500 !gap-1 lg:!text-base sm:!text-sm !text-xs">
          Name
        </InputLabel>
        <TextField
          fullWidth
          value="John Doe"
          InputProps={{
            readOnly: true,
            style: {
              color: "black",
              fontFamily: "Poppins400",
              pointerEvents: "none",
              padding: "5.5px 0",
              fontSize: fontSize,
            },
          }}
          className="Poppins400 bg-[--disabed-input] !w-full"
          InputLabelProps={{
            sx: {
              [`&.${inputLabelClasses.shrink}`]: {
                color: "#15c6a6",
                fontWeight: "500",
              },
            },
          }}
          type="text"
          size="small"
          variant="outlined"
        />
      </Box>
      <Box className="flex !flex-col !w-full !justify-between">
        <InputLabel className="!text-[--black-text] Poppins500 !gap-1 lg:!text-base sm:!text-sm !text-xs md:!mr-0 !mr-3">
          Email Address
        </InputLabel>
        <TextField
          fullWidth
          value="john@gmail.com"
          InputProps={{
            readOnly: true,
            style: {
              color: "black",
              fontFamily: "Poppins400",
              pointerEvents: "none",
              padding: "5.5px 0",
              fontSize: fontSize,
            },
          }}
          className="Poppins400 !bg-[--disabed-input] !w-full"
          InputLabelProps={{
            sx: {
              [`&.${inputLabelClasses.shrink}`]: {
                color: "#15c6a6",
                fontWeight: "500",
              },
            },
          }}
          type="text"
          size="small"
          variant="outlined"
        />
      </Box>
      <Box className="flex !flex-col !w-full !justify-between">
        <InputLabel className="!text-[--black-text] Poppins500 !gap-1 lg:!text-base sm:!text-sm !text-xs">
          Phone Number
        </InputLabel>
        <TextField
          fullWidth
          value="+91 0373742349"
          InputProps={{
            readOnly: true,
            style: {
              color: "black",
              fontFamily: "Poppins400",
              pointerEvents: "none",
              padding: "5.5px 0",
              fontSize: fontSize,
            },
          }}
          className="Poppins400 bg-[--disabed-input] !w-full"
          InputLabelProps={{
            sx: {
              [`&.${inputLabelClasses.shrink}`]: {
                color: "#15c6a6",
                fontWeight: "500",
              },
            },
          }}
          type="text"
          size="small"
          variant="outlined"
        />
      </Box>
      <Box className="flex !flex-col lg:!w-auto !w-full !justify-between">
        <InputLabel className="!text-[--black-text] Poppins500 !mb-1 lg:!text-base sm:!text-sm !text-xs">
          Status
        </InputLabel>
        <Button className="!text-[--primary] !bg-[--white-text] Poppins500 !text-sm !py-4 !px-7 !rounded-full !border !border-solid !border-[--primary] !whitespace-nowrap primary-hover-eas-out md:!gap-0 gap-4 !capitalize">
          Send Invite
        </Button>
      </Box>
      <Box className="flex  lg:!w-auto !w-full md:!gap-0 !gap-8 !justify-between">
        <Button
          onClick={handleClickInv}
          className="!border-none !px-7 !h-[52px] !mt-4 !text-[--white-text] !bg-[--primary] primaryHover !rounded-full Poppins500 lg:!text-base !text-sm !normal-case !w-full"
        >
          <MdOutlineEdit className="!text-[--white-text] lg:!w-5 lg:!h-5 w-4 h-4 lg:!mr-2 mr-1" />{" "}
          Edit <IoIosArrowDown className="lg:!ml-2 ml-1 w-4 h-4" />
        </Button>
        <Menu
          anchorEl={anchorElInv}
          keepMounted
          open={Boolean(anchorElInv)}
          onClose={handleCloseInv}
          className="!mt-3 lg:!-ml-4 ml-10 !shadow-none border-[--menu-border]"
          PaperProps={{
            style: {
              boxShadow: "none",
              border: "1px solid var(--menu-border)",
              borderRadius: "12px",
              padding: "0",
            },
          }}
        >
          <MenuItem className="Poppins400 !text-base !pt-4 !pl-6 !pr-36 !pb-4">
            Edit
          </MenuItem>
          <MenuItem className="Poppins400 !text-base !pl-6 !pb-4">
            Active
          </MenuItem>
          <MenuItem className="Poppins400 !text-base !pl-6 !pb-4">
            Inactive
          </MenuItem>
        </Menu>
      </Box>
    </Box>
  );
};

export default BarbersList;
