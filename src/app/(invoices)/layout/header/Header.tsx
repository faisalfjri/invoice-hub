import React from "react";
import {
  Box,
  AppBar,
  Toolbar,
  styled,
  Stack,
  IconButton,
  Badge,
} from "@mui/material";
import PropTypes from "prop-types";
import Profile from "./Profile";
import { IconMenu } from "@tabler/icons-react";

interface ItemType {
  toggleMobileSidebar: (event: React.MouseEvent<HTMLElement>) => void;
}

const Header = ({ toggleMobileSidebar }: ItemType) => {
  const AppBarStyled = styled(AppBar)(({ theme }) => ({
    boxShadow: "1px 1px 1px #E2E8F0",
    background: "#FFFFFF",
    justifyContent: "center",
    backdropFilter: "blur(4px)",
    [theme.breakpoints.up("lg")]: {
      minHeight: "70px",
    },
  }));
  const ToolbarStyled = styled(Toolbar)(({ theme }) => ({
    width: "100%",
    color: theme.palette.text.secondary,
  }));

  const ToggleIcon = (
    props: React.JSX.IntrinsicAttributes & React.SVGProps<SVGSVGElement>
  ) => (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      width={56}
      height={30}
      fill="none"
      viewBox="0 0 56 30"
      {...props}
    >
      <g clipPath="url(#a)">
        <rect width={56} height={30} fill="#E2E8F0" rx={15} />
        <g filter="url(#b)">
          <rect width={24} height={24} x={3} y={3} fill="#fff" rx={12} />
          <path
            fill="#969AA1"
            d="M15 19.667a4.667 4.667 0 1 0 0-9.334 4.667 4.667 0 0 0 0 9.334ZM15 22.307c-.367 0-.667-.274-.667-.64v-.054c0-.366.3-.666.667-.666.367 0 .667.3.667.666 0 .367-.3.694-.667.694Zm4.76-1.88a.683.683 0 0 1-.473-.194l-.087-.086a.664.664 0 1 1 .94-.94l.087.086a.664.664 0 0 1-.467 1.134Zm-9.52 0a.664.664 0 0 1-.473-1.133l.086-.087a.664.664 0 1 1 .94.94l-.086.086a.667.667 0 0 1-.467.194Zm11.427-4.76h-.054a.669.669 0 0 1-.666-.667c0-.367.3-.667.666-.667.367 0 .694.3.694.667 0 .367-.274.667-.64.667Zm-13.28 0h-.054A.669.669 0 0 1 7.667 15c0-.367.3-.667.666-.667.367 0 .694.3.694.667 0 .367-.274.667-.64.667Zm11.286-4.674A.664.664 0 0 1 19.2 9.86l.087-.087a.664.664 0 1 1 .94.94l-.087.087a.656.656 0 0 1-.467.193Zm-9.346 0a.683.683 0 0 1-.474-.193l-.086-.093a.664.664 0 1 1 .94-.94l.086.086c.26.26.26.68 0 .94-.126.134-.3.2-.466.2ZM15 9.027c-.367 0-.667-.274-.667-.64v-.054c0-.366.3-.666.667-.666.367 0 .667.3.667.666 0 .367-.3.694-.667.694Z"
          />
        </g>
      </g>
      <defs>
        <clipPath id="a">
          <rect width={56} height={30} fill="#fff" rx={15} />
        </clipPath>
        <filter
          id="b"
          width={32}
          height={32}
          x={-1}
          y={1}
          colorInterpolationFilters="sRGB"
          filterUnits="userSpaceOnUse"
        >
          <feFlood floodOpacity={0} result="BackgroundImageFix" />
          <feColorMatrix
            in="SourceAlpha"
            result="hardAlpha"
            values="0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 127 0"
          />
          <feOffset dy={2} />
          <feGaussianBlur stdDeviation={2} />
          <feComposite in2="hardAlpha" operator="out" />
          <feColorMatrix values="0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0.2 0" />
          <feBlend
            in2="BackgroundImageFix"
            mode="multiply"
            result="effect1_dropShadow_13_130"
          />
          <feBlend
            in="SourceGraphic"
            in2="effect1_dropShadow_13_130"
            result="shape"
          />
          <feColorMatrix
            in="SourceAlpha"
            result="hardAlpha"
            values="0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 127 0"
          />
          <feOffset dy={-1} />
          <feGaussianBlur stdDeviation={0.5} />
          <feComposite in2="hardAlpha" k2={-1} k3={1} operator="arithmetic" />
          <feColorMatrix values="0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0.1 0" />
          <feBlend
            in2="shape"
            mode="multiply"
            result="effect2_innerShadow_13_130"
          />
          <feColorMatrix
            in="SourceAlpha"
            result="hardAlpha"
            values="0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 127 0"
          />
          <feOffset dy={2} />
          <feGaussianBlur stdDeviation={1} />
          <feComposite in2="hardAlpha" k2={-1} k3={1} operator="arithmetic" />
          <feColorMatrix values="0 0 0 0 1 0 0 0 0 1 0 0 0 0 1 0 0 0 1 0" />
          <feBlend
            in2="effect2_innerShadow_13_130"
            result="effect3_innerShadow_13_130"
          />
        </filter>
      </defs>
    </svg>
  );

  const AlarmIcon = (
    props: React.JSX.IntrinsicAttributes & React.SVGProps<SVGSVGElement>
  ) => {
    return (
      <svg
        xmlns="http://www.w3.org/2000/svg"
        width={18}
        height={18}
        fill="#64748B"
        aria-hidden="true"
        viewBox="0 0 18 18"
        {...props}
      >
        <path d="m16.2 14.934-.563-.871a.926.926 0 0 1-.168-.535v-5.85c0-1.66-.704-3.206-1.997-4.36a6.54 6.54 0 0 0-3.825-1.63v-.563A.654.654 0 0 0 9 .478a.654.654 0 0 0-.647.647v.534c-.056 0-.112 0-.169.028-3.262.366-5.71 2.982-5.71 6.104v5.737c-.027.281-.083.422-.14.506l-.534.9a.863.863 0 0 0 0 .9c.169.253.45.422.76.422H8.38v.619c0 .337.281.647.647.647a.654.654 0 0 0 .647-.647v-.619h5.794c.309 0 .59-.169.759-.422a.808.808 0 0 0-.028-.9Zm-12.966.057.197-.338c.169-.281.253-.619.31-1.012V7.79c0-2.475 1.968-4.557 4.584-4.838 1.603-.169 3.178.31 4.331 1.322 1.013.9 1.575 2.11 1.575 3.403v5.85c0 .422.113.816.366 1.21l.168.253H3.236Z" />{" "}
      </svg>
    );
  };

  const ChatIcon = (
    props: React.JSX.IntrinsicAttributes & React.SVGProps<SVGSVGElement>
  ) => {
    return (
      <svg
        xmlns="http://www.w3.org/2000/svg"
        width={18}
        height={18}
        fill="#64748B"
        aria-hidden="true"
        viewBox="0 0 18 18"
        {...props}
      >
        <path d="M10.969 1.575H7.03c-3.6 0-6.525 2.84-6.525 6.328 0 3.488 2.25 5.935 7.763 8.41.14.056.253.084.394.084a.926.926 0 0 0 .534-.169.944.944 0 0 0 .45-.816v-1.209h1.322c3.6 0 6.553-2.84 6.553-6.328 0-3.487-2.953-6.3-6.553-6.3Zm0 11.419H9.338a.996.996 0 0 0-.985.984v1.04C3.6 12.826 1.743 10.8 1.743 7.932c0-2.784 2.363-5.062 5.288-5.062h3.938c2.897 0 5.287 2.278 5.287 5.062 0 2.785-2.39 5.063-5.287 5.063Z" />
        <path d="M5.428 7.284a.636.636 0 0 0-.647.647c0 .366.282.647.647.647a.636.636 0 0 0 .647-.647.636.636 0 0 0-.647-.647ZM9 7.284a.636.636 0 0 0-.647.647c0 .366.282.647.647.647a.654.654 0 0 0 .647-.647A.654.654 0 0 0 9 7.284ZM12.572 7.284a.636.636 0 0 0-.647.647c0 .366.281.647.647.647a.636.636 0 0 0 .647-.647.654.654 0 0 0-.647-.647Z" />{" "}
      </svg>
    );
  };

  return (
    <AppBarStyled position="sticky" color="default">
      <ToolbarStyled>
        <IconButton
          color="inherit"
          aria-label="menu"
          onClick={toggleMobileSidebar}
          sx={{
            display: {
              lg: "none",
              xs: "inline",
            },
          }}
        >
          <IconMenu width="20" height="20" />
        </IconButton>

        {/* <IconButton
          size="large"
          aria-label="show 11 new notifications"
          color="inherit"
          aria-controls="msgs-menu"
          aria-haspopup="true"
        >
          <Badge variant="dot" color="primary">
            <IconBellRinging size="21" stroke="1.5" />
          </Badge>

        </IconButton> */}
        <Box flexGrow={1} />
        <Stack spacing={2} direction="row" alignItems="center">
          <div className="cursor-pointer hidden sm:block ">
            <ToggleIcon />
          </div>
          <div className="bg-gray-100 rounded-full">
            <IconButton size="medium">
              <Badge color="primary">
                {/* <IconBellRinging /> */}
                <AlarmIcon className="w-4 h-4" />
              </Badge>
            </IconButton>
          </div>
          <div className="bg-gray-100 rounded-full">
            <IconButton size="medium">
              <Badge
                variant="dot"
                color="error"
                sx={{
                  "& .MuiBadge-dot": {
                    width: "2px", // Ubah ukuran dot
                    marginBottom: "6px",
                    border: "2px #f3f4f6 solid",
                    // height: "1px", // Ubah ukuran dot
                  },
                }}
              >
                <ChatIcon className="w-4 h-4" />
              </Badge>
            </IconButton>
          </div>
          {/* <Button
            variant="contained"
            component={Link}
            href="/authentication/login"
            disableElevation
            color="primary"
          >
            Login
          </Button> */}
          <Profile />
        </Stack>
      </ToolbarStyled>
    </AppBarStyled>
  );
};

Header.propTypes = {
  sx: PropTypes.object,
};

export default Header;
