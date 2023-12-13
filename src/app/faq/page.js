"use client";

import { Box, Typography } from "@mui/material";
import { useState } from "react";
import Accordion from "@mui/material/Accordion";
import AccordionSummary from "@mui/material/AccordionSummary";
import AccordionDetails from "@mui/material/AccordionDetails";
import AccordianPlus from "@/assets/svg/AccordianPlus.svg";
import AccordianMinus from "@/assets/svg/AccordianMinus.svg";
import Footer from "@/components/Footer";
// import TransHeaderSidebar from "@/common/TransHeaderSidebar";
import FormTabs from "@/common/FormTabs";
import CommonImage from "@/common/CommonImage";
import PrimaryHeading from "@/common/PrimaryHeading";
import HeaderSidebar from "@/common/HeaderSidebar";

function FAQs() {
  const [selectedItem, setSelectedItem] = useState(1);
  const [expanded, setExpanded] = useState({
    panel1: false,
    panel2: false,
    panel3: false,
    panel4: false,
    panel5: false,
  });

  const accordionData = [
    {
      panel: "panel1",
      question:
        "Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut.",
      answer:
        "Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo consequat. Duis aute irure dolor in reprehenderit in voluptate velit esse cillum dolore eu fugiat nulla pariatur. Excepteur sint occaecat cupidatat non proident, sunt in culpa qui officia deserunt mollit anim id est laborum.",
    },
    {
      panel: "panel2",
      question:
        "Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut.",
      answer:
        "Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo consequat. Duis aute irure dolor in reprehenderit in voluptate velit esse cillum dolore eu fugiat nulla pariatur. Excepteur sint occaecat cupidatat non proident, sunt in culpa qui officia deserunt mollit anim id est laborum.",
    },
    {
      panel: "panel3",
      question:
        "Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut.",
      answer:
        "Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo consequat. Duis aute irure dolor in reprehenderit in voluptate velit esse cillum dolore eu fugiat nulla pariatur. Excepteur sint occaecat cupidatat non proident, sunt in culpa qui officia deserunt mollit anim id est laborum.",
    },
    {
      panel: "panel4",
      question:
        "Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut.",
      answer:
        "Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo consequat. Duis aute irure dolor in reprehenderit in voluptate velit esse cillum dolore eu fugiat nulla pariatur. Excepteur sint occaecat cupidatat non proident, sunt in culpa qui officia deserunt mollit anim id est laborum.",
    },
    {
      panel: "panel5",
      question:
        "Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut.",
      answer:
        "Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo consequat. Duis aute irure dolor in reprehenderit in voluptate velit esse cillum dolore eu fugiat nulla pariatur. Excepteur sint occaecat cupidatat non proident, sunt in culpa qui officia deserunt mollit anim id est laborum.",
    },
  ];

  // accordian use for open single accordian  
  // const handleChange = (panel) => (event, isExpanded) => {
  //   setExpanded((prevExpanded) => ({
  //     ...Object.fromEntries(
  //       Object.keys(prevExpanded).map((key) => [key, false])
  //     ),
  //     [panel]: isExpanded,
  //   }));
  // };

  const handleChange = (panel) => (event, isExpanded) => {
    setExpanded((prevExpanded) => ({
      ...prevExpanded,
      [panel]: isExpanded,
    }));
  };

  return (
    <>
      <Box className="linear h-[321px] w-full">
        {/* <TransHeaderSidebar PageName="FAQ" /> */}
        <HeaderSidebar PageName="FAQ"/>
      </Box>

      <Box className="!mt-[50px] md:!mt-[80px] !px-4 sm:!px-5" data-aos="fade-up">
        <PrimaryHeading
          NormalText="Questions"
          className="Poppins600 lg:!text-[40px]  break-words !whitespace-normal md:!text-4xl !text-2xl text-center"
          PrimaryText="Frequently Asked"
        />
      </Box>

      <Box className="text-center md:!mt-14 !mt-8" data-aos="fade-up">
        <FormTabs
          Tab1="Customers"
          Tab2="Barbers"
          selectedItem={selectedItem}
          setSelectedItem={setSelectedItem}
        />
      </Box>

      {/*ACCORDION*/}
      <Box
        className="max-w-[1364px] !m-auto mx-8 md:!mt-[60px] !mt-6 !mb-[100px] 5xl:px-0 md:px-12 px-4"
        data-aos="fade-up"
      >
        {accordionData.map((data, index) => (
          <Accordion
            key={index}
            expanded={expanded[data.panel]}
            onChange={handleChange(data.panel)}
            className="border border-[--grey-text] mb-6 !rounded-lg !shadow-none lg:!pl-8 pl-4 pr-4 py-2"
          >
            <AccordionSummary
              className="xl:!px-4 !px-0"
              expandIcon={
                expanded[data.panel] ? (
                  <CommonImage
                    src={AccordianPlus}
                    alt={AccordianPlus}
                    className="w-8 h-8"
                  />
                ) : (
                  <CommonImage
                    src={AccordianMinus}
                    alt={AccordianMinus}
                    className="w-8 h-8"
                  />
                )
              }
              aria-controls={`${data.panel}bh-content`}
            >
              <Typography className="Poppins500 !text-[--black-text] xl:!text-base !text-xs py-2 lg:!pr-8 !pr-8">
                {data.question}
              </Typography>
            </AccordionSummary>
            <AccordionDetails>
              <Typography className="Poppins400 xl:!text-base !text-xs lg:!text-sm !text-[#4A4A4A] xl:!pr-12 pr-3 pb-2">
                {data.answer}
              </Typography>
            </AccordionDetails>
          </Accordion>
        ))}
      </Box>
      <Footer />
    </>
  );
}

export default FAQs;
