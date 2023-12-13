"use client";
import { Box } from "@mui/material";
import { Toolbar } from "@mui/material";
import AutoTextSlider from "@/components/AutoTextSlider";
import CountDownDays from "@/components/CountDownDays";
import BookSaloon from "@/components/BookSaloon";
import WorkAlingSection from "@/ui/WorkAlingSection";
import OfferSection from "@/ui/OfferSection";
import CustomeBarberApp from "@/ui/CustomeBarberApp";
import AppStore from "@/components/AppStore";
import SaloonYearlyPlan from "@/components/SaloonYearlyPlan";
import Footer from "@/components/Footer";
import HeaderSidebar from "@/common/HeaderSidebar";
import CommonImage from "@/common/CommonImage";
import leftStandMobile from "../assets/svg/leftStandMobile.svg";
import RightStandMobile from "../assets/svg/RightStandMobile.svg";
import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";

function Home() {
  const router = useRouter();
  const [isAuthenticated, setIsAuthenticated] = useState(false);

  useEffect(() => {
    const isAuthRoute = router.pathname?.startsWith("/auth");
    setIsAuthenticated(!isAuthRoute);
  }, [router.pathname]);
  
  return (
    <Box sx={{ display: "flex" }}>
      <HeaderSidebar isAuthenticated={isAuthenticated} setIsAuthenticated={setIsAuthenticated}/>
      <Box component="main" className="w-full !overflow-hidden">
        <Box className="w-full relative max-w-[1920px] m-auto overflow-hidden">
          <Box
            data-aos="fade-left"
            className=" xl:block hidden maindivRightImg"
          >
            <CommonImage src={RightStandMobile} />
          </Box>
          <Box
            data-aos="fade-right"
            className=" xl:block hidden maindivLeftImg"
          >
            <CommonImage src={leftStandMobile} />
          </Box>
          <Toolbar />
          <Box className="container m-auto">
            <BookSaloon />
            <CountDownDays />
          </Box>
          <AutoTextSlider />
        </Box>

        <Box className="md:mt-[80px] mt-[40px]">
          <WorkAlingSection />
        </Box>
        <Box className="mt-[160px] sm:px-6 px-4 ">
          <OfferSection />
        </Box>
        <Box className="mt-[160px]">
          <CustomeBarberApp />
        </Box>
        <Box className="!mt-20 lg:!mt-[-80px] 5xl:!mt-[-250px]  !bg-[--primary] ">
          <SaloonYearlyPlan />
        </Box>
        <Box className="">
          <AppStore />
        </Box>
        <Footer />
      </Box>
    </Box>
  );
}

export default Home;
