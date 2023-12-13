"use client";
import { Box, Typography } from "@mui/material";
import { Button } from "@mui/material";
import { useState } from "react";
import AddCircleIcon from "@mui/icons-material/AddCircle";
import Footer from "@/components/Footer";
import BarbersList from "@/common/BarbersList";
// import NavbarAvatar from "@/common/NavbarAvatar";
import HeaderSidebar from "@/common/HeaderSidebar";

function MyAccount() {
  const [rowCount, setRowCount] = useState(1);
  const [isAuthenticated, setIsAuthenticated] = useState(true);

  const handleAddMore = () => {
    setRowCount((prevRowCount) => prevRowCount + 1);
  };

  const additionalRows = Array.from({ length: rowCount }, (_, index) => (
    <BarbersList key={index} />
  ));

  return (
    <>
      {/* <NavbarAvatar /> */}
      <HeaderSidebar isAuthenticated={isAuthenticated} />

      <Box className="flex flex-col mt-32 items-center mb-[62px] !w-full xl:!px-24 md:!px-12 px-6 overflow-hidden">
        <Box className="lg:!w-auto !w-full">
          <Box className="lg:!mb-16 mb-8">
            <Typography className="items-start Poppins600 xl:!text-4xl text-3xl !text-[--text-light-black]">
              Barbers
            </Typography>
          </Box>

          <BarbersList />

          {rowCount === 1 ? "" : additionalRows}
          <Box className="mt-9">
            <Button
              data-aos="fade-up"
              data-aos-anchor-placement="bottom-bottom"
              onClick={handleAddMore}
              className="flex primary-hover-eas-out !text-[--primary] !bg-[--white-text] Poppins500 lg:!text-base text-sm !py-4 xl:!px-7 lg:!px-5 px-3 !rounded-full !border !border-solid !border-[--primary] !normal-case"
            >
              <AddCircleIcon className="lg:!mr-2 mr-1 lg:!w-6 lg:1h-6 w-5 h-5" />{" "}
              Add More
            </Button>
          </Box>
        </Box>
      </Box>
      <Footer />
    </>
  );
}

export default MyAccount;
