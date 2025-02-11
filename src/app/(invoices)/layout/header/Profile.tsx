import React from "react";
import { Avatar } from "@mui/material";

import { IconChevronDown } from "@tabler/icons-react";

const Profile = () => {
  return (
    <div className="flex items-center cursor-pointer gap-2 sm:gap-3  hover:bg-gray-100 p-4">
      <div className="flex flex-col items-end text-right">
        <div className="font-semibold text-gray-700 text-sm">John Doe</div>
        <div className="text-xs text-gray-500">Verified Member</div>
      </div>
      <Avatar
        src="/images/profile/user.png"
        alt="image"
        sx={{
          width: 30,
          height: 30,
          "@media (min-width: 640px)": { width: 35, height: 35 },
        }}
      />
      <IconChevronDown className="w-3 h-3 sm:w-4 sm:h-4 text-gray-800" />
    </div>
  );
};

export default Profile;
