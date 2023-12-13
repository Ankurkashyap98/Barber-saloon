"use client";
import { Box, Typography, Divider, Card, CardContent } from "@mui/material";
import Image from "next/image";
import PricingTicket from "@/components/PricingTicket";
import PricingListBullet from "@/assets/svg/PricingListBullet.svg";
import Footer from "@/components/Footer";
import HeaderSidebar from "@/common/HeaderSidebar";

const barberCard = [
  "Add One More Queue",
  "Instant Availability Status",
  "More Customer Handling",
  "More Services",
];

const branchCard = [
  "Manage Multiple Branches",
  "3 Queues",
  "Branch-Wise Barber Rostering",
  "Switch Branches",
  "Manage Multiple Locations",
];

function Pricing() {
  return (
    <>
      <Box sx={{ display: "flex" }}>
        <HeaderSidebar />
      </Box>

      <Box className="mob:px-12 sm:px-6 px-4 mob:mb-10 mb-12">
        <Box>
          <PricingTicket />
          <Typography
            className="text-center Poppins500 !mt-7 !mb-16 text-[--grey-text] xsml:!mx-3 !mx-7 xsml:!text-base"
            data-aos="fade-up"
          >
            Flooded With Customers? Check The Add Ons Below
          </Typography>
        </Box>

        <Box className=" !items-center !justify-between mob:flex block gap-6 !w-full max-w-[1086px]  !m-auto !border-none">
          <Box
            data-aos="flip-right"
            className="mob:!max-w-[450px] max-w-full !w-full mb-10 mob:mb-0"
          >
            <Card className="!border-none !bg-[--secondary]  !shadow-none !rounded-xl ">
              <CardContent>
                <Box className="!text-center !mt-5 !mb-2">
                  <Typography className="Poppins700 lg:!text-3xl !text-xl">
                    Add Barber
                  </Typography>
                  <Typography className="Poppins800 text-[--primary] !text-4xl !mt-4">
                    $29
                  </Typography>
                  <Typography className="Poppins600 !text-sm">
                    Per Month
                  </Typography>
                </Box>
                <Divider className="text-[--grey-text] !mt-6 !mx-3"></Divider>
                <Box className="Poppins400 !mt-5">
                  {barberCard.map((point) => (
                    <Box
                      key={point}
                      className="!flex !items-center !mb-6 lg:!mx-9 !mx-1"
                    >
                      <Image
                        src={PricingListBullet}
                        alt={PricingListBullet}
                        width={28}
                        height={28}
                      />
                      <Typography className="Poppins500 !ml-2 !text-xs lg:!text-base sml:!text-sm ">
                        {point}
                      </Typography>
                    </Box>
                  ))}
                </Box>
                <Box className="Poppins400 !text-center !mt-20 !mb-5">
                  <button className="!bg-[--primary] whitespace-now lg:!px-28 lg:!py-3  text-[--white-text] !rounded-3xl !px-10 !py-2 xsml:!text-sm">
                    Purchase Now
                  </button>
                </Box>
              </CardContent>
            </Card>
          </Box>

          <Box
            data-aos="flip-left"
            className="mob:!max-w-[450px]  max-w-full !w-full"
          >
            <Card className="!border-none !bg-[--secondary] !shadow-none !rounded-xl ">
              <CardContent>
                <Box className="!text-center !mt-5 !mb-2">
                  <Typography className="Poppins700 lg:!text-3xl !text-xl">
                    Add Branch
                  </Typography>
                  <Typography className="Poppins800 text-[--primary] !text-4xl !mt-4">
                    $149
                  </Typography>
                  <Typography className="Poppins600 !text-sm">
                    Per Month
                  </Typography>
                </Box>
                <Divider className="text-[--grey-text] !mt-4 !mx-3"></Divider>
                <Box className="Poppins400 !mt-5">
                  {branchCard.map((point) => (
                    <Box
                      key={point}
                      className="!flex !items-center !mb-4 xl:!mx-7 !mx-1"
                    >
                      <Image
                        src={PricingListBullet}
                        alt={PricingListBullet}
                        width={28}
                        height={28}
                      />
                      <Typography className="Poppins500 !ml-2 !text-xs lg:!text-base sml:!text-sm">
                        {point}
                      </Typography>
                    </Box>
                  ))}
                </Box>
                <Box className="Poppins400 !text-center !mt-12 md:!mt-20 mb-5">
                  <button className="!bg-[--primary] lg:!px-28 lg:!py-3 text-[--white-text] !rounded-3xl !px-10 !py-2 xsml:!text-sm">
                    Purchase Now
                  </button>
                </Box>
              </CardContent>
            </Card>
          </Box>
        </Box>
      </Box>
      <Box className="w-full max-h-full">
        <Footer />
      </Box>
    </>
  );
}

export default Pricing;
