import React from "react";

export default function page() {
  return (
    <div className="w-full h-full flex flex-col items-start p-3 bg-[#F8F9FF] ">
      <div className="w-full p-4 flex flex-col">
        <div className="w-full flex justify-between items-center">
          <h2 className="text-2xl font-semibold text-[#0B1C30]">Overview</h2>
          <div className="flex gap-2 items-center">

            <div className="bg-[#FFFFFF] shadow-[0_1px_2px_0_rgba(0,0,0,0.05)] w-65 border border-[#E5E7EB] rounded-lg flex items-center gap-1 px-2">
              <span>
                <svg
                  width="14"
                  height="14"
                  viewBox="0 0 14 14"
                  fill="none"
                  xmlns="http://www.w3.org/2000/svg"
                >
                  <path
                    d="M12.45 13.5L7.725 8.775C7.35 9.075 6.91875 9.3125 6.43125 9.4875C5.94375 9.6625 5.425 9.75 4.875 9.75C3.5125 9.75 2.35938 9.27813 1.41562 8.33438C0.471875 7.39063 0 6.2375 0 4.875C0 3.5125 0.471875 2.35938 1.41562 1.41562C2.35938 0.471875 3.5125 0 4.875 0C6.2375 0 7.39063 0.471875 8.33438 1.41562C9.27813 2.35938 9.75 3.5125 9.75 4.875C9.75 5.425 9.6625 5.94375 9.4875 6.43125C9.3125 6.91875 9.075 7.35 8.775 7.725L13.5 12.45L12.45 13.5V13.5M4.875 8.25C5.8125 8.25 6.60938 7.92188 7.26562 7.26562C7.92188 6.60938 8.25 5.8125 8.25 4.875C8.25 3.9375 7.92188 3.14062 7.26562 2.48438C6.60938 1.82812 5.8125 1.5 4.875 1.5C3.9375 1.5 3.14062 1.82812 2.48438 2.48438C1.82812 3.14062 1.5 3.9375 1.5 4.875C1.5 5.8125 1.82812 6.60938 2.48438 7.26562C3.14062 7.92188 3.9375 8.25 4.875 8.25V8.25"
                    fill="#464555"
                  />
                </svg>
              </span>
              <input
                type="text"
                className="text-sm text-[#464555] outline-none border-none placeholder:text-[#9CA3AF] focus:outline-none  p-2 w-55 "
                placeholder="Filter orders ,SKUs ,customers..."
              />
            </div>

            <div className="flex gap-2 items-center">
              <button className="bg-[#FFFFFF] hover:cursor-pointer hover:bg-[#4F46E5] hover:text-[#FFFFFF] rounded group transition shadow-[0_1px_2px_0_rgba(0,0,0,0.05)] flex items-center gap-2 p-2">
                <span>
                  <svg
                    width="12"
                    height="12"
                    viewBox="0 0 12 12"
                    fill="none"
                    xmlns="http://www.w3.org/2000/svg"
                  >
                    <path
                      d="M6 9L2.25 5.25L3.3 4.1625L5.25 6.1125V0H6.75V6.1125L8.7 4.1625L9.75 5.25L6 9V9M1.5 12C1.0875 12 0.734375 11.8531 0.440625 11.5594C0.146875 11.2656 0 10.9125 0 10.5V8.25H1.5V10.5V10.5V10.5H10.5V10.5V10.5V8.25H12V10.5C12 10.9125 11.8531 11.2656 11.5594 11.5594C11.2656 11.8531 10.9125 12 10.5 12H1.5V12"
                      fill="#0B1C30"
                      className="group-hover:fill-[#FFFFFF] transition-all duration-200"
                    />
                  </svg>
                </span>
                <p className="font-sm text-[#0B1C30] group-hover:text-[#FFFFFF] transition-all duration-200">Export Report</p>
              </button>

              <button className="bg-[#4F46E5] hover:cursor-pointer rounded group transition shadow-[0_1px_2px_0_rgba(0,0,0,0.05)] flex items-center gap-2 p-2">
                <span><svg width="11" height="11" viewBox="0 0 11 11" fill="none" xmlns="http://www.w3.org/2000/svg">
<path d="M4.5 6H0V4.5H4.5V0H6V4.5H10.5V6H6V10.5H4.5V6V6" fill="white"/>
</svg>
</span><p className="font-sm text-[#FFFFFF] ">Add Product</p>
              </button>

            </div>

          </div>
        </div>
      </div>
    </div>
  );
}
