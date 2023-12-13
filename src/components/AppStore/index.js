import CommonImage from "@/common/CommonImage";
import PrimaryHeading from "@/common/PrimaryHeading";
import { Box, Grid, Typography } from "@mui/material";
import Link from "next/link";
import React from "react";
import AppStoreIcon from "../../assets/svg/AppStoreIcon.svg";
import PlayStoreIcon from "../../assets/svg/PlayStoreIcon.svg";
import IPhoneProMax from "../../assets/svg/IPhoneProMax.svg";
import IPhonePro from "../../assets/svg/IPhonePro.svg";

const AppStore = () => {
  return (
    <>
      <Box className="5xl:container  m-auto !mb-[80px] 5xl:!px-24 lg:!px-8 !px-5">
        <Box className="md:!my-16 !my-8" data-aos="zoom-out-up">
          <PrimaryHeading
            NormalText="Apps"
            PrimaryText="Download the"
            className="justify-center flex"
          />
        </Box>
        <Box>
          <Grid container spacing={2} className="items-center">
            <Grid item lg={6} xs={12}>
              <Box
              data-aos="fade-right"
              data-aos-offset="300"
              data-aos-easing="ease-in-sine"
                style={{
                  background:
                    "linear-gradient(284deg, #15C6A6 0.35%, #006452 100%)",
                }}
                className="!pl-[43px] !p-[30px] !rounded-xl relative !flex !min-h-[338px] sm:!max-h-[338px] ml-auto lg:!max-w-[672px] !h-full overflow-hidden"
              >
                <Box>
                  <Typography className="lg:!max-w-[379px] md:!max-w-[200px] max-w-full  !mb-10 !text-[--white-text] !capitalize lg:!mt-[34px] md:!mt-0 !mt-[14px] Poppins600 !text-[28px]">
                    Download Qiko’s Barber Admin/Barber App for Professionals
                  </Typography>
                  <Box className="!flex !gap-3">
                    <Link href="">
                      <CommonImage
                        src={PlayStoreIcon}
                        alt="Google play Store"
                        className="!w-[150px] !h-[45px]"
                      />
                    </Link>
                    <Link href="">
                      <CommonImage
                        src={AppStoreIcon}
                        alt="App Store"
                        className="!w-[134px] !h-[45px]"
                      />
                    </Link>
                  </Box>
                </Box>
                <Box>
                  <CommonImage
                    src={IPhonePro}
                    alt="Google play Store"
                    className="!w-[180px] !h-[308px] md:!block !hidden !absolute !bottom-0 !right-[30px]"
                  />
                </Box>
              </Box>
            </Grid>
            <Grid item lg={6} xs={12}>
              <Box
                 data-aos="fade-left"
                 data-aos-offset="300"
                 data-aos-easing="ease-in-sine"
                style={{
                  background:
                    "linear-gradient(284deg, #15C6A6 0.35%, #006452 100%)",
                }}
                className="!pl-[43px] !p-[30px] !rounded-xl relative !flex !min-h-[338px] sm:!max-h-[338px] lg:!max-w-[672px] !h-full overflow-hidden"
              >
                <Box>
                  <Typography className="lg:!max-w-[379px] md:!max-w-[200px] max-w-full  !mb-10 !text-[--white-text] !capitalize lg:!mt-[64px] md:!mt-0  !mt-[64px]    Poppins600    !text-[28px]">
                    Download Qiko&apos;s Customer App
                  </Typography>
                  <Box className="!flex !gap-3">
                    <Link href="">
                      <CommonImage
                        src={PlayStoreIcon}
                        alt="Google play Store"
                        className="!w-[150px] !h-[45px]"
                      />
                    </Link>
                    <Link href="">
                      <CommonImage
                        src={AppStoreIcon}
                        alt="App Store"
                        className="!w-[134px] !h-[45px]"
                      />
                    </Link>
                  </Box>
                </Box>
                <Box>
                  <CommonImage
                    src={IPhoneProMax}
                    alt="Google play Store"
                    className="!w-[180px] !h-[308px] md:!block !hidden !absolute !bottom-0 !right-[30px]"
                  />
                </Box>
              </Box>
            </Grid>
          </Grid>
        </Box>
      </Box>
    </>
  );
};

export default AppStore;
