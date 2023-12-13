import {
  Box,
  InputLabel,
  TextField,
  Typography,
  inputLabelClasses,
} from "@mui/material";
import React from "react";
import { MdFileUpload } from "react-icons/md";
import { useForm } from "react-hook-form";
import * as yup from "yup";
import { yupResolver } from "@hookform/resolvers/yup";

const validFileExtensions = {
  image: ["jpg", "gif", "png", "jpeg", "svg", "webp"],
};

const SalonRegistration = () => {
  function isValidFileType(fileName, fileType) {
    return (
      fileName &&
      validFileExtensions[fileType].indexOf(fileName.split(".").pop()) > -1
    );
  }

  const schema = yup.object().shape({
    businessName: yup.string().required("Business Name is required"),
    address: yup.string().required("Address is rquired"),
    numberOfChairs: yup.string().required("Number of Chairs is rquired"),
    licenseNumber: yup
      .string()
      .required("License Number is required")
      .matches(/^[0-9]{5}/),
    licensePhoto: yup
      .mixed()
      .required("License Photo Required")
      .test("is-valid-type", "Not a valid Image type", (value) =>
        isValidFileType(value && value.name.toLowerCase(), "image")
      )
      .test(
        "is-valid-size",
        "Max allowed size is 100KB",
        (value) => value && value.size <= MAX_FILE_SIZE
      ),
    profilePhoto: yup
      .mixed()
      .required("Profile Photo Required")
      .test("is-valid-type", "Not a valid Image type", (value) =>
        isValidFileType(value && value.name.toLowerCase(), "image")
      )
      .test(
        "is-valid-size",
        "Max allowed size is 100KB",
        (value) => value && value.size <= MAX_FILE_SIZE
      ),
    bookingRadius: yup.string().required("Booking Radius is required"),
    uploadPhoto: yup
      .mixed()
      .required("Photo Required")
      .test("is-valid-type", "Not a valid Image type", (value) =>
        isValidFileType(value && value.name.toLowerCase(), "image")
      )
      .test(
        "is-valid-size",
        "Max allowed size is 100KB",
        (value) => value && value.size <= MAX_FILE_SIZE
      ),
    Rule1: yup.string().required("Rule 1 required"),
    Rule2: yup.string().required("Rule 2 required"),
    Rule3: yup.string().required("Rule 3 required"),
  });

  const {
    register,
    handleSubmit,
    formState: { errors },
    reset,
  } = useForm({
    defaultValues: {
      businessName: "",
      address: "",
      aboutBusiness: "",
      numberOfChairs: "",
      licenseNumber: "",
      licensePhoto: "",
      profilePhoto: "",
      uploadPhoto: "",
      Rule1: "",
      Rule2: "",
      Rule3: "",
    },
    resolver: yupResolver(schema),
    mode: "onBlur",
  });

  const onSubmitHandler = (data) => {
    console.log({ data });
    reset();
  };

  return (
    <form onSubmit={handleSubmit(onSubmitHandler)}>
      <Box className="!mt-11">
        <Box className="!mb-6">
          <InputLabel className="!text-[--black-text] Poppins500 !mb-2 lg:!text-sm !text-xs">
            Business Name
          </InputLabel>
          <TextField
            fullWidth
            size="small"
            {...register("businessName")}
            InputLabelProps={{
              sx: {
                [`&.${inputLabelClasses.shrink}`]: {
                  color: "var(--black-text)",
                  fontWeight: "500",
                },
              },
            }}
            sx={{
              "& input": {
                padding: "10px",
              },
            }}
          />
          <Typography className="!text-xs !text-[--error-message] lg:!mb-8 mb-4 ">
            {errors.businessName?.message}
          </Typography>
        </Box>

        <Box className="mb-6">
          <InputLabel className="!text-[--black-text] Poppins500 !mb-2 lg:!text-sm !text-xs">
            Address
          </InputLabel>
          <TextField
            fullWidth
            size="small"
            {...register("address")}
            InputLabelProps={{
              sx: {
                [`&.${inputLabelClasses.shrink}`]: {
                  color: "var(--black-text)",
                  fontWeight: "500",
                },
              },
            }}
            sx={{
              "& input": {
                padding: "10px",
              },
            }}
          />
          <Typography className="!text-xs !text-[--error-message] lg:!mb-8 mb-4 ">
            {errors.address?.message}
          </Typography>
        </Box>

        <Box className="mb-6">
          <InputLabel className="!text-[--black-text] Poppins500 !mb-2 lg:!text-sm !text-xs">
            About Business
          </InputLabel>
          <TextField
            fullWidth
            size="small"
            InputLabelProps={{
              sx: {
                [`&.${inputLabelClasses.shrink}`]: {
                  color: "var(--black-text)",
                  fontWeight: "500",
                },
              },
            }}
            sx={{
              "& input": {
                padding: "10px",
              },
            }}
          />
        </Box>

        <Box className="mb-6">
          <InputLabel className="!text-[--black-text] Poppins500 !mb-2 lg:!text-sm !text-xs">
            No. of Service Chairs
          </InputLabel>
          <TextField
            fullWidth
            {...register("numberOfChairs")}
            sx={{
              '& input[type="number"]::-webkit-inner-spin-button, & input[type="number"]::-webkit-outer-spin-button':
                {
                  "-webkit-appearance": "none",
                  margin: 0,
                },
              '& input[type="number"]': {
                "-moz-appearance": "textfield",
              },
            }}
            InputLabelProps={{
              sx: {
                [`&.${inputLabelClasses.shrink}`]: {
                  color: "#15c6a6",
                  fontWeight: "500",
                },
              },
            }}
            type="number"
            inputProps={{
              inputMode: "numeric",
              pattern: "[0-9]*",
              style: { padding: "10px" },
            }}
            size="small"
          />
          <Typography className="!text-xs !text-[--error-message] lg:!mb-8 mb-4">
            {errors.numberOfChairs?.message}
          </Typography>
        </Box>

        <Box className="mb-6">
          <InputLabel className="!text-[--black-text] Poppins500 !mb-2 lg:!text-sm !text-xs">
            License Number
          </InputLabel>
          <TextField
            fullWidth
            {...register("licenseNumber")}
            sx={{
              '& input[type="number"]::-webkit-inner-spin-button, & input[type="number"]::-webkit-outer-spin-button':
                {
                  "-webkit-appearance": "none",
                  margin: 0,
                },
              '& input[type="number"]': {
                "-moz-appearance": "textfield",
              },
            }}
            InputLabelProps={{
              sx: {
                [`&.${inputLabelClasses.shrink}`]: {
                  color: "var(--primary)",
                  fontWeight: "500",
                },
              },
            }}
            type="number"
            inputProps={{
              inputMode: "numeric",
              pattern: "[0-9]*",
              style: { padding: "10px" },
            }}
            size="small"
          />
          <Typography className="!text-xs !text-[--error-message] lg:!mb-8 mb-4 ">
            {errors.licenseNumber?.message}
          </Typography>
        </Box>

        <Box className="mb-6">
          <Box>
            <InputLabel className="!text-[--black-text] Poppins500 !mb-2 lg:!text-sm !text-xs">
              Upload License
            </InputLabel>
            <div class="button-wrap relative border border-solid border-gray-400 rounded-md ">
              <label
                for="upload"
                {...register("licensePhoto")}
                class="Poppins400 button inline-block px-4 py-[10px] cursor-pointer md:!text-base text-sm font-normal text-[--black-text] bg-[--choose-file] border-r border-solid border-[--border-file] rounded-tl-md rounded-bl-md"
              >
                Choose File
              </label>
              <input id="upload" type="file" class="hidden" />
            </div>
            <Typography className="!text-xs !text-[--error-message] lg:!mb-8 mb-4">
              {errors.licensePhoto?.message}
            </Typography>
          </Box>
        </Box>

        <Box className="mb-6">
          <Box>
            <InputLabel className="!text-[--black-text] Poppins500 !mb-2 lg:!text-sm !text-xs">
              Upload Profile/Logo
            </InputLabel>
            <div class="button-wrap relative border border-solid border-gray-400 rounded-md">
              <label
                for="upload"
                {...register("profilePhoto")}
                class="Poppins400 button inline-block px-4 py-[10px] !cursor-pointer md:!text-base !text-sm font-normal text-[--black-text] bg-[--choose-file] border-r border-solid border-[--border-file] rounded-tl-md rounded-bl-md"
              >
                Choose File
              </label>
              <input id="upload" type="file" class="hidden" />
            </div>
            <Typography className="!text-xs !text-[--error-message] mb-4 ">
              {errors.profilePhoto?.message}
            </Typography>
          </Box>
        </Box>

        <Box className="mb-6">
          <InputLabel className="!text-[--black-text] Poppins500 !mb-2 lg:!text-sm !text-xs">
            Website URL
          </InputLabel>
          <TextField
            fullWidth
            size="small"
            InputLabelProps={{
              sx: {
                [`&.${inputLabelClasses.shrink}`]: {
                  color: "var(--black-text)",
                  fontWeight: "500",
                },
              },
            }}
            sx={{
              "& input": {
                padding: "10px",
              },
            }}
          />
        </Box>

        <Box className="mb-6">
          <InputLabel className="!text-[--black-text] Poppins500 !mb-2 lg:!text-sm !text-xs">
            Booking Radius
          </InputLabel>
          <TextField
            fullWidth
            {...register("bookingRadius")}
            size="small"
            InputLabelProps={{
              sx: {
                [`&.${inputLabelClasses.shrink}`]: {
                  color: "var(--black-text)",
                  fontWeight: "500",
                },
              },
            }}
            sx={{
              "& input": {
                padding: "10px",
              },
            }}
          />
          <Typography className="!text-xs !text-[--error-message] lg:!mb-8 mb-4">
            {errors.bookingRadius?.message}
          </Typography>
        </Box>

        <Box className="mb-6">
          <Box className="flex flex-col">
            <InputLabel className="!text-[--black-text] Poppins500 !mb-2 lg:!text-sm !text-xs">
              Upload Gallery
            </InputLabel>
            <div className=" Poppins500 w-full h-28 !p-4 flex items-center justify-center flex-col flex-no-wrap border-2 border-dashed border-[--border-file] rounded-2xl sml:px-4">
              <span className="text-3xl">
                <MdFileUpload />
              </span>

              <Typography
                variant="h6"
                component="h6"
                className="Poppins500 text-base xsml:!text-xs !pl-1 xsml:justify-center"
              >
                Click to Upload &nbsp;
                <span className="text-[--primary] xl:mt-7 lg:mt-1 xsml:!text-xs text-base">
                  or Drag and Drop
                </span>
              </Typography>
            </div>
            <Typography className="!text-xs !text-[--error-message]">
              {errors.uploadPhoto?.message}
            </Typography>
          </Box>
        </Box>

        <Box className="!mb-11">
          <Box className="w-8/12 xsml:w-full lg:mr-5 md:mr-3 mr-3 mob:mr-6 xl:mr-8 mt-4">
            <Typography className="!text-[--black-text] Poppins500 !mb-2 lg:!text-sm !text-xs">
              Set Traffic Rules
            </Typography>

            {/* Rule 1 */}
            <Box className="mb-4 flex flex-col">
              <Box className="flex flex-row">
                <Typography className="!text-[--black-text] Poppins500 !whitespace-nowrap lg:!mb-2 md:!mb-4 xl:!mt-2 lg:!text-sm !text-xs !pr-4 !m-auto !mx-0">
                  Rule 1
                </Typography>
                <TextField
                  className="Poppins300 w-full sml:w-28"
                  size="small"
                  {...register("Rule1")}
                  InputLabelProps={{
                    sx: {
                      [`&.${inputLabelClasses.shrink}`]: {
                        color: "var(--black-text)",
                        fontWeight: "500",
                      },
                    },
                  }}
                  sx={{
                    "& input": {
                      padding: "10px",
                    },
                  }}
                  variant="outlined"
                />
                <div class="mx-5 w-6 h-6 bg-[--error-message] rounded-full xsml:p-5"></div>
              </Box>
              <Typography className="!text-xs !text-[--error-message] md:!ml-14 !ml-14 !mt-2">
                {errors.Rule1?.message}
              </Typography>
            </Box>

            {/* Rule 2 */}
            <Box className="mb-4 flex flex-col">
              <Box className="flex flex-row">
                <Typography className="!text-[--black-text] Poppins500 !whitespace-nowrap lg:!mb-2 md:!mb-4 xl:!mt-2 lg:!text-sm !text-xs !pr-4 !m-auto !mx-0">
                  Rule 2
                </Typography>
                <TextField
                  className="Poppins300 w-full sml:w-28"
                  size="small"
                  {...register("Rule1")}
                  InputLabelProps={{
                    sx: {
                      [`&.${inputLabelClasses.shrink}`]: {
                        color: "var(--black-text)",
                        fontWeight: "500",
                      },
                    },
                  }}
                  sx={{
                    "& input": {
                      padding: "10px",
                    },
                  }}
                  variant="outlined"
                />
                <div class="mx-5 w-6 h-6 bg-[--yellow-circle] rounded-full xsml:p-5"></div>
              </Box>
              <Typography className="!text-xs !text-[--error-message] md:!ml-14 !ml-14 !mt-2">
                {errors.Rule2?.message}
              </Typography>
            </Box>

            {/* Rule 3 */}
            <Box className="mb-4 flex flex-col">
              <Box className="flex flex-row">
                <Typography className="!text-[--black-text] Poppins500 !whitespace-nowrap lg:!mb-2 md:!mb-4 xl:!mt-2 lg:!text-sm !text-xs !pr-4 !m-auto !mx-0">
                  Rule 3
                </Typography>
                <TextField
                  className="Poppins300 w-full sml:w-28"
                  size="small"
                  {...register("Rule1")}
                  InputLabelProps={{
                    sx: {
                      [`&.${inputLabelClasses.shrink}`]: {
                        color: "var(--black-text)",
                        fontWeight: "500",
                      },
                    },
                  }}
                  sx={{
                    "& input": {
                      padding: "10px",
                    },
                  }}
                  variant="outlined"
                />
                <div class="mx-5 w-6 h-6 bg-[--green-circle] rounded-full xsml:p-5"></div>
              </Box>
              <Typography className="!text-xs !text-[--error-message] md:!ml-14 !ml-14 !mt-2">
                {errors.Rule3?.message}
              </Typography>
            </Box>
          </Box>
        </Box>
        <Box className="flex items-center justify-center">
          <button className="Poppins500 bg-[--primary] w-10/12 h-10 rounded-3xl m-auto !text-base text-[--white-text] mb-6">
            Submit
          </button>
        </Box>
      </Box>
    </form>
  );
};

export default SalonRegistration;
