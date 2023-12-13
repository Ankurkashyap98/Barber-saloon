"use client";
import {
  Avatar,
  Box,
  Divider,
  List,
  ListItem,
  ListItemButton,
  ListItemText,
  Menu,
  MenuItem,
  Typography,
} from "@mui/material";
import {
  AppBar,
  CssBaseline,
  Drawer,
  IconButton,
  Toolbar,
} from "@mui/material";
import MenuIcon from "@mui/icons-material/Menu";
import { useEffect, useState } from "react";
import Image from "next/image";
import QikoLogo from "../../assets/svg/QikoLogo.svg";
import QikoLogoDark from "../../assets/svg/QikoLogoDark.svg";
import Link from "next/link";
import { IoIosArrowDown } from "react-icons/io";

const drawerWidth = 240;
const navItems = [
  { label: "About Us", path: "about-us" },
  { label: "Pricing", path: "/pricing" },
  { label: "Contact Us", path: "/contact-us" },
  { label: "Barber Admin/Barber Registration", path: "/auth/salon" },
];

const navItemsAvatar = [
  { label: "About Us", path: "/about-us" },
  { label: "Pricing", path: "/pricing" },
  { label: "Contact Us", path: "/contact-us" },
];

function HeaderSidebar({ isAuthenticated, setIsAuthenticated, PageName, PageText }) {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [navColor, setnavColor] = useState("transparent");
  const [liColor, setLiColor] = useState("white");
  const [anchorEl, setAnchorEl] = useState(null);

  const handleDrawerToggle = () => {
    setMobileOpen((prevState) => !prevState);
  };

  useEffect(() => {
    const handleScroll = () => {
      if (typeof window !== "undefined") {
        const scrollY = window.scrollY;

        if (scrollY >= 50) {
          setnavColor("#f6f6f6");
          setLiColor("black");
        } else {
          setnavColor("transparent");
          setLiColor("white");
        }
      }
    };

    window.addEventListener("scroll", handleScroll);
    const appBar = document.querySelector("AppBar");

    return () => {
      window.removeEventListener("scroll", handleScroll);
    };
  }, []);

  const handleClick = (event) => {
    setAnchorEl(event.currentTarget);
  };

  const handleClose = () => {
    setAnchorEl(null);
  };

  const drawer = (
    <Box onClick={handleDrawerToggle} sx={{ textAlign: "center" }}>
      <Link href="/" className="justify-center flex my-2">
        <Image
          alt="Logo"
          src={QikoLogo}
          className="xl:w-[150px] xl:h-[50px] h-[90px] w-[140px]"
        />
      </Link>
      <Divider />
      <List>
        {navItems.map((item) => (
          <ListItem
            key={item.label}
            disablePadding
            className="!justify-center !flex"
          >
            <Link href={item.path}>
              <ListItemButton sx={{ textAlign: "center" }}>
                <ListItemText primary={item.label} />
              </ListItemButton>
            </Link>
          </ListItem>
        ))}
      </List>
    </Box>
  );

  return (
    <>
      <CssBaseline />
      <AppBar
        component="nav"
        sx={
          PageName === "About Us" ||
          PageName === "FAQ" ||
          PageName === "Contact Us"
            ? { backgroundColor: navColor, transition: "all 0.3s ease-in-out" }
            : {}
        }
        className={
          isAuthenticated
            ? "!bg-[--light-grey] h-[82px] left-0 !shadow-none"
            : PageName === "About Us" ||
              PageName === "FAQ" ||
              PageName === "Contact Us"
            ? "h-[82px] left-0 !shadow-none"
            : "!bg-[--light-grey] h-[82px] left-0 !shadow-none"
        }
      >
        <Toolbar className="m-auto max-w-[1637px] w-full">
          <IconButton
            color="inherit"
            aria-label="open drawer"
            edge="start"
            onClick={handleDrawerToggle}
            className="lg:!hidden block"
          >
            <MenuIcon 
            // className="text-[--black-text]"
            style={
              PageName === "About Us" ||
              PageName === "FAQ" ||
              PageName === "Contact Us"
                ? { color: liColor }
                : { color: "black" }
            }
            />
          </IconButton>
          <Link
            href="/"
            component="Box"
            className="cursor-pointer"
            sx={{ flexGrow: 1, display: { xs: "block", sm: "block" } }}
          >
            <Image
              alt="Logo"
              src={
                PageName === "About Us" ||
                PageName === "FAQ" ||
                PageName === "Contact Us"
                  ? navColor === "#f6f6f6"
                    ? QikoLogo
                    : QikoLogoDark
                  : QikoLogo
              }
              className="xl:w-[150px] !cursor-pointer xl:h-[50px] h-[90px] w-[90px]"
            />
          </Link>
          <Box
            sx={{ display: { xs: "flex", sm: "flex" } }}
            className="xl:gap-[50px] gap-6 ml-auto flex"
          >
            <Box className="lg:flex hidden xl:gap-[60px] gap-7 items-center">
              {isAuthenticated
                ? navItemsAvatar.map((item) => (
                    <Link
                      href={item.path}
                      key={item.label}
                      className="Poppins400 !text-[--text-light-black] hover:!text-[--primary] hover-underline-animation !whitespace-nowrap !capitalize xl:!text-base !text-sm !leading-normal"
                    >
                      {item.label}
                    </Link>
                  ))
                : navItems.map((item) => (
                    <Link
                      href={item.path}
                      key={item.label}
                      style={
                        PageName === "About Us" ||
                        PageName === "FAQ" ||
                        PageName === "Contact Us"
                          ? { color: liColor }
                          : { color: "black" }
                      }
                      className="Poppins400 hover:!text-[--primary]  hover-underline-animation w-fit !whitespace-nowrap !capitalize xl:!text-base !text-sm !leading-normal"
                    >
                      {item.label}
                    </Link>
                  ))}
            </Box>
            {isAuthenticated ? (
              <Box className="flex flex-row">
                <Avatar
                  alt="Remy Sharp"
                  src="https://images.unsplash.com/photo-1575936123452-b67c3203c357?q=80&w=1000&auto=format&fit=crop&ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxzZWFyY2h8Mnx8aW1hZ2V8ZW58MHx8MHx8fDA%3D"
                  className="md:!w-14 md:!h-14 w-10 h-10"
                />
                <IconButton
                  aria-controls="custom-dropdown-menu"
                  aria-haspopup="true"
                  onClick={handleClick}
                  className="border-none ml-2 p-0 !text-[--black-text]"
                >
                  <IoIosArrowDown className="sm:w-6 sm:h-6 w-4 h-4" />
                </IconButton>
                <Menu
                  anchorEl={anchorEl}
                  keepMounted
                  open={Boolean(anchorEl)}
                  onClose={handleClose}
                  className="mt-6 sm:!-ml-8 -ml-2 shadow-none border-[--menu-border]"
                  PaperProps={{
                    style: {
                      boxShadow: "none",
                      border: "1px solid #e3e3e3",
                      borderRadius: "12px",
                      padding: "0",
                    },
                  }}
                >
                  <MenuItem className="Poppins400 !text-base !pt-4 !pl-6 !pr-16 !pb-4">
                    <Link href="/my-account">My Account</Link>
                  </MenuItem>
                  <MenuItem className="Poppins400 !text-base !pl-6 !pb-4">
                    <Link href="/barbers">Barbers</Link>
                  </MenuItem>
                  <MenuItem className="Poppins400 !text-base !pl-6 !pb-4">
                    <Link href="/orders">Orders</Link>
                  </MenuItem>
                  <MenuItem className="Poppins400 !text-base !pl-6 !pb-4">
                    <Link href="/payment">Payment</Link>
                  </MenuItem>
                  <Divider></Divider>
                  <MenuItem className="!text-[#FF3908] Poppins400 !text-base !pb-4 !pl-6 !pt-3" onClick={()=>setIsAuthenticated(false)}>
                    Sign Out
                  </MenuItem>
                </Menu>
              </Box>
            ) : (
              <Link
                href="/auth/signup"
                className="xl:!text-base text-sm !bg-[--primary] !whitespace-nowrap !capitalize !rounded-full xl:!py-4 !py-2 !px-6 xl:!px-9 !text-[--white-text] Poppins500 !leading-normal"
              >
                Join Qiko
              </Link>
            )}
          </Box>
        </Toolbar>
      </AppBar>

      <nav>
        <Drawer
          variant="temporary"
          open={mobileOpen}
          onClose={handleDrawerToggle}
          ModalProps={{
            keepMounted: true,
          }}
          sx={{
            display: { xs: "block", lg: "none" },
            "& .MuiDrawer-paper": {
              boxSizing: "border-box",
              width: drawerWidth,
            },
          }}
        >
          {drawer}
        </Drawer>
      </nav>

      {PageName === "About Us" ||
      PageName === "FAQ" ||
      PageName === "Contact Us" ? (
        <Box className="m-auto pt-[130px] flex justify-center items-center flex-col">
          <Typography
            data-aos="zoom-in"
            className="Poppins700  lg:!text-[54px] m:!text-4xl sml:!text-3xl !text-2xl block text-center text-[--white-text]"
          >
            {PageName}
          </Typography>

          <Typography
            data-aos="zoom-in"
            className="Poppins400 !mt-2 lg:!text-[20px] m:!text-base sml:!text-sm !text-sm m:!px-4 px-8 block text-center text-[--white-text]"
          >
            {PageText}
          </Typography>
        </Box>
      ) : (
        ""
      )}
    </>
  );
}

export default HeaderSidebar;
