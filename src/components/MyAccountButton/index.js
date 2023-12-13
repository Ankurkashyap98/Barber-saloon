import { Box } from "@mui/material";
import React from "react";

const MyAccountButton = ({ activeButton, setActiveButton }) => {
  const handleButtonClick = (buttonName) => {
    setActiveButton(buttonName);
  };
  return (
    <Box className="flex md:flex-col !w-full md:w-fit flex-col flexCol m-auto md:mt-16 mt-12">
      <button
        className={`Poppins500 md:!text-base text-base rounded-full lg:!w-64 md:!h-14 h-12 md:!w-56 !w-full !whitespace-nowrap mt-0 md:!mt-2 buttonSpace !mr-2 ${
          activeButton === "personalDetails"
            ? "bg-[--primary] text-[--white-text]"
            : "text-[--black-text]"
        } mb-4`}
        onClick={() => handleButtonClick("personalDetails")}
      >
        Personal Details
      </button>
      <button
        className={`Poppins500 md:!text-base text-base rounded-full lg:!w-64 md:!h-14 h-12 md:!w-56 !w-full !whitespace-nowrap mt-0 md:!mt-6 buttonSpace !mr-2 ${
          activeButton === "salonDetails"
            ? "bg-[--primary] text-[--white-text]"
            : "text-[--black-text]"
        } mb-4`}
        onClick={() => handleButtonClick("salonDetails")}
      >
        Salon Details
      </button>
      <button
        className={`Poppins500 md:!text-base text-base rounded-full lg:!w-64 md:!h-14 h-12 md:!w-56 !w-full !whitespace-nowrap mt-0 md:!mt-6 buttonSpace ${
          activeButton === "changePassword"
            ? "bg-[--primary] text-[--white-text]"
            : "text-[--black-text]"
        }`}
        onClick={() => handleButtonClick("changePassword")}
      >
        Change Password
      </button>
    </Box>
  );
};

export default MyAccountButton;
