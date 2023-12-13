import { Box, Tab, Tabs } from "@mui/material";
import React, { useState } from "react";

const FormTabs = ({ Tab1, Tab2, selectedItem, setSelectedItem }) => {
  const containerRef = React.useRef(null);
  const [activeWidth, setActiveWidth] = useState({ height: 0, width: 0 });

  React.useEffect(() => {
    function calcWidth(columns) {
      if (containerRef.current) {
        const elWidth = containerRef.current.clientWidth;
        const elHeight = containerRef.current.clientHeight;

        return {
          width: elWidth / columns,
          height: elHeight,
        };
      }
      return { width: 0, height: 0 };
    }

    setActiveWidth(calcWidth(2));
  }, []);

  const handleTabChange = (event, newValue) => {
    setSelectedItem(newValue);
  };

  return (
    <Box className="!relative !rounded-md !p-[3px] !inline-grid !bg-[--secondary]">
      <Tabs
        value={selectedItem}
        indicatorColor={""}
        indicatorHeight={0}
        onChange={handleTabChange}
        className="!inline-grid !grid-flow-col !auto-cols-auto !gap-1 !min-h-[40px]"
      >
        <Tab
          label={Tab1}
          value={1}
          sx={{ height: "40px" }}
          className={`Poppins500 xl:!px-8 lg:!px-4 lg:!py-[10px] md:!px-2 sm:!px-4 paddingTabs py-2 !rounded-md !border-none !cursor-pointer !text-[--primary] lg:!text-sm !text-xs !normal-case lg:!min-h-[42px] !min-h-[38px] ${
            selectedItem === 1
              ? "!bg-[--primary] !text-[--white-text] !rounded-md"
              : ""
          }`}
        />
        <Tab
          label={Tab2}
          value={2}
          className={`Poppins500 xl:!px-8 lg:!px-4 lg:!py-[10px] md:!px-2 sm:!px-4 paddingTabs py-2 !rounded-md !border-none !cursor-pointer !text-[--primary] lg:!text-sm !text-xs !normal-case lg:!min-h-[42px] !min-h-[38px] ${
            selectedItem === 2
              ? "!bg-[--primary] !text-[--white-text] !rounded-md"
              : ""
          }`}
        />
      </Tabs>
    </Box>
  );
};

export default FormTabs;
