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
        "How do I book an appointment at a salon?",
      answer:
        "Booking an appointment is simple! Download the Qiko app, browse salons near you, select your preferred barber or stylist, choose your desired services, and pick an available time slot. You'll receive instant confirmation via SMS and email. You can also join a virtual queue if you prefer walk-in service without the physical wait.",
    },
    {
      panel: "panel2",
      question:
        "Can I cancel or reschedule my appointment?",
      answer:
        "Yes, you can cancel or reschedule your appointment directly through the app. Simply go to your bookings section, select the appointment you want to modify, and choose either reschedule or cancel. We recommend doing this at least 2 hours before your scheduled time to avoid any cancellation fees and to give the salon time to accommodate other customers.",
    },
    {
      panel: "panel3",
      question:
        "How does the virtual queue system work?",
      answer:
        "The virtual queue allows you to join a salon's waiting list remotely. Simply select the salon and services you want, and you'll be added to the queue. You'll receive real-time updates on your position and estimated wait time. When it's almost your turn, you'll get a notification to head to the salon. This way, you can wait comfortably at home or nearby instead of in the salon waiting room.",
    },
    {
      panel: "panel4",
      question:
        "What payment methods are accepted?",
      answer:
        "Qiko supports multiple payment methods for your convenience, including credit cards, debit cards, digital wallets, and cash payments at the salon. You can save your preferred payment method in the app for quick checkout. All transactions are secure and encrypted to protect your financial information.",
    },
    {
      panel: "panel5",
      question:
        "How do I find the best-rated salons and barbers in my area?",
      answer:
        "Use the search and filter features in the Qiko app to discover top-rated salons near you. You can filter by ratings, reviews, distance, services offered, and price range. Read customer reviews, view photos of previous work, and check barber profiles to find the perfect match for your grooming needs. The app also shows real-time availability to help you book immediately.",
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
