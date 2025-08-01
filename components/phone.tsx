"use client";

import type { ReactNode } from "react";

interface PhoneProps {
  children?: ReactNode;
}

export default function Phone({ children }: PhoneProps) {
  return (
    <div className="relative flex-shrink-0 flex items-center justify-center h-full">
      {/* Responsive Phone Structure - Reduced scale */}
      <div className="relative scale-70 sm:scale-75 lg:scale-80 xl:scale-90 2xl:scale-100">
        {/* Phone Body - 10% larger (374x748) */}
        <div className="relative w-[374px] h-[748px] bg-gradient-to-br from-gray-700 via-gray-800 to-gray-900 rounded-[44px] shadow-2xl border border-gray-600/30">
          {/* Phone Depth/Side */}
          <div className="absolute -top-1 -left-1 w-[376px] h-[750px] bg-gradient-to-br from-gray-500 to-gray-700 rounded-[45px] -z-10 border border-gray-500/20"></div>

          {/* Screen Bezel - Slightly thinner bezel for more content space */}
          <div className="absolute inset-2.5 bg-black rounded-[36px] p-1 shadow-inner">
            {/* Actual Screen Content */}
            <div className="relative w-full h-full rounded-[32px] overflow-hidden bg-background">
              <div className="h-full flex flex-col bg-background">
                {/* Scrollable Content Area */}
                <div className="flex-1 min-h-0 phone-content-scrollable">
                  {children ? children : <></>}
                </div>
              </div>
            </div>
          </div>

          {/* Phone Details */}
          {/* Notch with Camera and Speaker */}
          <div className="absolute top-0 left-1/2 transform -translate-x-1/2 w-[132px] h-[33px] bg-black rounded-b-[22px] z-10 border-b border-gray-700">
            {/* Camera */}
            <div className="absolute top-[9px] right-[16px] w-[9px] h-[9px] bg-gray-900 rounded-full border border-gray-700">
              <div className="absolute inset-[1.5px] bg-gray-800 rounded-full"></div>
            </div>

            {/* Speaker */}
            <div className="absolute top-[13px] left-1/2 transform -translate-x-1/2 w-[55px] h-[4px] bg-gray-800 rounded-full border border-gray-700"></div>
          </div>

          {/* Side Buttons */}
          <div className="absolute top-[132px] -right-[2px] w-[4px] h-[66px] bg-gray-600 rounded-r-sm shadow-sm"></div>
          <div className="absolute top-[220px] -right-[2px] w-[4px] h-[66px] bg-gray-600 rounded-r-sm shadow-sm"></div>
          <div className="absolute top-[165px] -left-[2px] w-[4px] h-[88px] bg-gray-600 rounded-l-sm shadow-sm"></div>
        </div>

        {/* Enhanced Bottom Shadow */}
        <div className="absolute top-[760px] left-[11px] w-[330px] h-[33px] bg-black/50 blur-2xl rounded-full"></div>
        <div className="absolute top-[765px] left-[22px] w-[308px] h-[22px] bg-black/40 blur-xl rounded-full"></div>
        <div className="absolute top-[770px] left-[33px] w-[286px] h-[11px] bg-black/30 blur-lg rounded-full"></div>
      </div>
    </div>
  );
}
