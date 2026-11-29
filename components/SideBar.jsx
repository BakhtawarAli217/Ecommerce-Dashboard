"use client";
import {useState} from "react";
import Link from "next/link";
import React from "react";
import { usePathname , useRouter } from "next/navigation";

export default function page() {
  const location = usePathname();
  const router = useRouter();
  const [open , setOpen]=useState(false)
  return (
    <aside onClick={()=>setOpen(!open)} className={`${open ? "w-64" : "w-20"} font-[family-name:var(--inter-font)] select-none whitespace-nowrap transition-all ease-in-out h-screen bg-[#EFF4FF] p-4 hover:cursor-e-resize`}>
      <div className="space-y-2 ">
        
        <div className="w-full p-2">
          <h1 className="text-xl text-[#0B1C30] font-bold font-[family-name:var(--inter-font)]">
            {open ? "Dashboard" : "DB"}
          </h1>
        </div>

        <div className="w-full mt-2 ">
          <ul className="flex flex-col gap-3 transition cursor-default">

            <li
              className={` group relative flex items-center gap-2  hover:cursor-pointer ${open ? "rounded pl-4 p-2 w-full" : "rounded-full aspect-square w-10 h-10  flex items-center justify-center"} text-sm leading-normal ${location === "/" ? "bg-[#4F46E5] text-white hover:bg-surface-container-high hover:text-on-surface" : "bg-transparent text-[#464555] "}`}
              onClick={(e) =>{e.stopPropagation(); router.push("/")}}
            >
              <span>
                <svg
                  width="15"
                  height="15"
                  viewBox="0 0 15 15"
                  fill="none"
                  xmlns="http://www.w3.org/2000/svg"
                >
                  <path
                    d="M8.33333 5V0H15V5H8.33333V5M0 8.33333V0H6.66667V8.33333H0V8.33333M8.33333 15V6.66667H15V15H8.33333V15M0 15V10H6.66667V15H0V15M1.66667 6.66667H5V1.66667H1.66667V6.66667V6.66667M10 13.3333H13.3333V8.33333H10V13.3333V13.3333M10 3.33333H13.3333V1.66667H10V3.33333V3.33333M1.66667 13.3333H5V11.6667H1.66667V13.3333V13.3333M5 6.66667V6.66667V6.66667V6.66667V6.66667V6.66667M10 3.33333V3.33333V3.33333V3.33333V3.33333V3.33333M10 8.33333V8.33333V8.33333V8.33333V8.33333V8.33333M5 11.6667V11.6667V11.6667V11.6667V11.6667V11.6667"
                    fill={location === "/" ? "#DAD7FF" : "#464555"}
                  />
                </svg>
              </span>
              {open && (
                <p  className="font-semibold ">
                  Overview
                </p>
              )}
              {!open && (
                <span className=" absolute left-full top-1/2 z-50 ml-3 -translate-y-1/2 whitespace-nowrap rounded-md bg-[#0B1C30] px-3 py-2 text-xs font-medium text-white opacity-0 invisible group-hover:visible group-hover:opacity-100 transition-all duration-200 pointer-events-none">
                  Overview
                </span>
              )}
            </li>

            <li
              className={` group relative flex items-center gap-2  hover:cursor-pointer ${open ? "rounded pl-4 p-2 w-full" : "rounded-full aspect-square w-10 h-10  flex items-center justify-center"} text-sm leading-normal ${location === "/orders" ? "bg-[#4F46E5] text-white hover:bg-surface-container-high hover:text-on-surface" : "bg-transparent text-[#464555] "}`}
              onClick={(e) => { e.stopPropagation();; router.push("/orders"); }}
            >
              <span>
                <svg
                  width="15"
                  height="17"
                  viewBox="0 0 15 17"
                  fill="none"
                  xmlns="http://www.w3.org/2000/svg"
                >
                  <path
                    d="M2.5 16.6667C1.80556 16.6667 1.21528 16.4236 0.729167 15.9375C0.243056 15.4514 0 14.8611 0 14.1667V11.6667H2.5V0L3.75 1.25L5 0L6.25 1.25L7.5 0L8.75 1.25L10 0L11.25 1.25L12.5 0L13.75 1.25L15 0V14.1667C15 14.8611 14.7569 15.4514 14.2708 15.9375C13.7847 16.4236 13.1944 16.6667 12.5 16.6667H2.5V16.6667M12.5 15C12.7361 15 12.934 14.9201 13.0938 14.7604C13.2535 14.6007 13.3333 14.4028 13.3333 14.1667V2.5H4.16667V11.6667H11.6667V14.1667C11.6667 14.4028 11.7465 14.6007 11.9062 14.7604C12.066 14.9201 12.2639 15 12.5 15V15M5 5.83333V4.16667H10V5.83333H5V5.83333M5 8.33333V6.66667H10V8.33333H5V8.33333M11.6667 5.83333C11.4306 5.83333 11.2326 5.75347 11.0729 5.59375C10.9132 5.43403 10.8333 5.23611 10.8333 5C10.8333 4.76389 10.9132 4.56597 11.0729 4.40625C11.2326 4.24653 11.4306 4.16667 11.6667 4.16667C11.9028 4.16667 12.1007 4.24653 12.2604 4.40625C12.4201 4.56597 12.5 4.76389 12.5 5C12.5 5.23611 12.4201 5.43403 12.2604 5.59375C12.1007 5.75347 11.9028 5.83333 11.6667 5.83333V5.83333M11.6667 8.33333C11.4306 8.33333 11.2326 8.25347 11.0729 8.09375C10.9132 7.93403 10.8333 7.73611 10.8333 7.5C10.8333 7.26389 10.9132 7.06597 11.0729 6.90625C11.2326 6.74653 11.4306 6.66667 11.6667 6.66667C11.9028 6.66667 12.1007 6.74653 12.2604 6.90625C12.4201 7.06597 12.5 7.26389 12.5 7.5C12.5 7.73611 12.4201 7.93403 12.2604 8.09375C12.1007 8.25347 11.9028 8.33333 11.6667 8.33333V8.33333M2.5 15H10V13.3333H1.66667V14.1667C1.66667 14.4028 1.74653 14.6007 1.90625 14.7604C2.06597 14.9201 2.26389 15 2.5 15V15M1.66667 15C1.66667 15 1.66667 14.9201 1.66667 14.7604C1.66667 14.6007 1.66667 14.4028 1.66667 14.1667V13.3333V13.3333V15V15V15"
                    fill={location === "/orders" ? "#DAD7FF" : "#464555"}
                  />
                </svg>
              </span>
              {open && (
                <p  className="font-semibold">
                  Orders
                </p>
              )}
              {!open && (
                <span className="absolute left-full top-1/2 z-50 ml-3 -translate-y-1/2 whitespace-nowrap rounded-md bg-[#0B1C30] px-3 py-2 text-xs font-medium text-white opacity-0 invisible group-hover:visible group-hover:opacity-100 transition-all duration-200 pointer-events-none">
                  Orders
                </span>
              )}
            </li>

            <li
             className={` group relative flex items-center gap-2  hover:cursor-pointer ${open ? "rounded pl-4 p-2 w-full" : "rounded-full aspect-square w-10 h-10  flex items-center justify-center"} text-sm leading-normal ${location === "/products" ? "bg-[#4F46E5] text-white hover:bg-surface-container-high hover:text-on-surface" : "bg-transparent text-[#464555] "}`}
             onClick={(e) => { e.stopPropagation();; router.push("/products"); }}
            >
              <span>
                <svg
                  width="17"
                  height="17"
                  viewBox="0 0 17 17"
                  fill="none"
                  xmlns="http://www.w3.org/2000/svg"
                >
                  <path
                    d="M2.5 16.6667C2.04167 16.6667 1.64931 16.5035 1.32292 16.1771C0.996528 15.8507 0.833333 15.4583 0.833333 15V5.60417C0.583333 5.45139 0.381944 5.25347 0.229167 5.01042C0.0763889 4.76736 0 4.48611 0 4.16667V1.66667C0 1.20833 0.163194 0.815972 0.489583 0.489583C0.815972 0.163194 1.20833 0 1.66667 0H15C15.4583 0 15.8507 0.163194 16.1771 0.489583C16.5035 0.815972 16.6667 1.20833 16.6667 1.66667V4.16667C16.6667 4.48611 16.5903 4.76736 16.4375 5.01042C16.2847 5.25347 16.0833 5.45139 15.8333 5.60417V15C15.8333 15.4583 15.6701 15.8507 15.3438 16.1771C15.0174 16.5035 14.625 16.6667 14.1667 16.6667H2.5V16.6667M2.5 5.83333V15V15V15H14.1667V15V15V5.83333H2.5V5.83333M1.66667 4.16667H15V4.16667V4.16667V1.66667V1.66667V1.66667H1.66667V1.66667V1.66667V4.16667V4.16667V4.16667V4.16667M5.83333 10H10.8333V8.33333H5.83333V10V10M8.33333 10.4167V10.4167V10.4167V10.4167V10.4167V10.4167V10.4167V10.4167V10.4167V10.4167"
                    fill={location === "/products" ? "#DAD7FF" : "#464555"}
                  />
                </svg>
              </span>
              {open && (
                <p  className="font-semibold">
                  Products
                </p>
              )}
              {!open && (
                <span className="absolute left-full top-1/2 z-50 ml-3 -translate-y-1/2 whitespace-nowrap rounded-md bg-[#0B1C30] px-3 py-2 text-xs font-medium text-white opacity-0 invisible group-hover:visible group-hover:opacity-100 transition-all duration-200 pointer-events-none">
                  Products
                </span>
              )}
            </li>

            <li
              onClick={(e) => { e.stopPropagation();; router.push("/customers"); }}
              className={` group relative flex items-center gap-2  hover:cursor-pointer ${open ? "rounded pl-4 p-2 w-full" : "rounded-full aspect-square w-10 h-10  flex items-center justify-center"} text-sm leading-normal ${location === "/customers" ? "bg-[#4F46E5] text-white hover:bg-surface-container-high hover:text-on-surface" : "bg-transparent text-[#464555] "}`}
            >
              <span>
                <svg
                  width="19"
                  height="14"
                  viewBox="0 0 19 14"
                  fill="none"
                  xmlns="http://www.w3.org/2000/svg"
                >
                  <path
                    d="M0 13.3333V11C0 10.5278 0.121528 10.0938 0.364583 9.69792C0.607639 9.30208 0.930556 9 1.33333 8.79167C2.19444 8.36111 3.06944 8.03819 3.95833 7.82292C4.84722 7.60764 5.75 7.5 6.66667 7.5C7.58333 7.5 8.48611 7.60764 9.375 7.82292C10.2639 8.03819 11.1389 8.36111 12 8.79167C12.4028 9 12.7257 9.30208 12.9688 9.69792C13.2118 10.0938 13.3333 10.5278 13.3333 11V13.3333H0V13.3333M15 13.3333V10.8333C15 10.2222 14.8299 9.63542 14.4896 9.07292C14.1493 8.51042 13.6667 8.02778 13.0417 7.625C13.75 7.70833 14.4167 7.85069 15.0417 8.05208C15.6667 8.25347 16.25 8.5 16.7917 8.79167C17.2917 9.06944 17.6736 9.37847 17.9375 9.71875C18.2014 10.059 18.3333 10.4306 18.3333 10.8333V13.3333H15V13.3333M6.66667 6.66667C5.75 6.66667 4.96528 6.34028 4.3125 5.6875C3.65972 5.03472 3.33333 4.25 3.33333 3.33333C3.33333 2.41667 3.65972 1.63194 4.3125 0.979167C4.96528 0.326389 5.75 0 6.66667 0C7.58333 0 8.36806 0.326389 9.02083 0.979167C9.67361 1.63194 10 2.41667 10 3.33333C10 4.25 9.67361 5.03472 9.02083 5.6875C8.36806 6.34028 7.58333 6.66667 6.66667 6.66667V6.66667M15 3.33333C15 4.25 14.6736 5.03472 14.0208 5.6875C13.3681 6.34028 12.5833 6.66667 11.6667 6.66667C11.5139 6.66667 11.3194 6.64931 11.0833 6.61458C10.8472 6.57986 10.6528 6.54167 10.5 6.5C10.875 6.05556 11.1632 5.5625 11.3646 5.02083C11.566 4.47917 11.6667 3.91667 11.6667 3.33333C11.6667 2.75 11.566 2.1875 11.3646 1.64583C11.1632 1.10417 10.875 0.611111 10.5 0.166667C10.6944 0.0972222 10.8889 0.0520833 11.0833 0.03125C11.2778 0.0104167 11.4722 0 11.6667 0C12.5833 0 13.3681 0.326389 14.0208 0.979167C14.6736 1.63194 15 2.41667 15 3.33333V3.33333M1.66667 11.6667H11.6667V11C11.6667 10.8472 11.6285 10.7083 11.5521 10.5833C11.4757 10.4583 11.375 10.3611 11.25 10.2917C10.5 9.91667 9.74306 9.63542 8.97917 9.44792C8.21528 9.26042 7.44444 9.16667 6.66667 9.16667C5.88889 9.16667 5.11806 9.26042 4.35417 9.44792C3.59028 9.63542 2.83333 9.91667 2.08333 10.2917C1.95833 10.3611 1.85764 10.4583 1.78125 10.5833C1.70486 10.7083 1.66667 10.8472 1.66667 11V11.6667V11.6667M6.66667 5C7.125 5 7.51736 4.83681 7.84375 4.51042C8.17014 4.18403 8.33333 3.79167 8.33333 3.33333C8.33333 2.875 8.17014 2.48264 7.84375 2.15625C7.51736 1.82986 7.125 1.66667 6.66667 1.66667C6.20833 1.66667 5.81597 1.82986 5.48958 2.15625C5.16319 2.48264 5 2.875 5 3.33333C5 3.79167 5.16319 4.18403 5.48958 4.51042C5.81597 4.83681 6.20833 5 6.66667 5V5M6.66667 11.6667V11.6667V11.6667V11.6667V11.6667V11.6667V11.6667V11.6667V11.6667V11.6667V11.6667V11.6667V11.6667M6.66667 3.33333V3.33333V3.33333V3.33333V3.33333V3.33333V3.33333V3.33333V3.33333V3.33333"
                    fill={location === "/customers" ? "#DAD7FF" : "#464555"}
                  />
                </svg>
              </span>
              {open && (
                <p  className="font-semibold">
                  Customers
                </p>
              )}
              {!open && (
                <span className="absolute left-full top-1/2 z-50 ml-3 -translate-y-1/2 whitespace-nowrap rounded-md bg-[#0B1C30] px-3 py-2 text-xs font-medium text-white opacity-0 invisible group-hover:visible group-hover:opacity-100 transition-all duration-200 pointer-events-none">
                  Customers
                </span>
              )}
            </li>

            <li
              className={` group relative flex items-center gap-2  hover:cursor-pointer ${open ? "rounded pl-4 p-2 w-full" : "rounded-full aspect-square w-10 h-10  flex items-center justify-center"} text-sm leading-normal ${location === "/analytics" ? "bg-[#4F46E5] text-white hover:bg-surface-container-high hover:text-on-surface" : "bg-transparent text-[#464555] "}`}
              onClick={(e) => { e.stopPropagation();; router.push("/analytics"); }}
            >
              <span>
                <svg
                  width="15"
                  height="15"
                  viewBox="0 0 15 15"
                  fill="none"
                  xmlns="http://www.w3.org/2000/svg"
                >
                  <path
                    d="M0 15V13.3333L1.66667 11.6667V15H0V15M3.33333 15V10L5 8.33333V8.33333V15H3.33333V15M6.66667 15V8.33333L8.33333 10.0208V15H6.66667V15M10 15V10.0208L11.6667 8.35417V15H10V15M13.3333 15V6.66667L15 5V15H13.3333V15M0 10.6875V8.33333L5.83333 2.5L9.16667 5.83333L15 0V2.35417L9.16667 8.1875L5.83333 4.85417L0 10.6875V10.6875"
                    fill={location === "/analytics" ? "#DAD7FF" : "#464555"}
                  />
                </svg>
              </span>
              {open && (
                <p  className="font-semibold">
                  Analytics
                </p>
              )}
              {!open && (
                <span className="absolute left-full top-1/2 z-50 ml-3 -translate-y-1/2 whitespace-nowrap rounded-md bg-[#0B1C30] px-3 py-2 text-xs font-medium text-white opacity-0 invisible group-hover:visible group-hover:opacity-100 transition-all duration-200 pointer-events-none">
                  Analytics
                </span>
              )}
            </li>

            <li
              onClick={(e) => { e.stopPropagation();; router.push("/settings"); }}
              className={` group relative flex items-center gap-2  hover:cursor-pointer ${open ? "rounded pl-4 p-2 w-full" : "rounded-full aspect-square w-10 h-10  flex items-center justify-center"} text-sm leading-normal ${location === "/settings" ? "bg-[#4F46E5] text-white hover:bg-surface-container-high hover:text-on-surface" : "bg-transparent text-[#464555] "}`}
            >
              <span>
                <svg
                  width="17"
                  height="17"
                  viewBox="0 0 17 17"
                  fill="none"
                  xmlns="http://www.w3.org/2000/svg"
                >
                  <path
                    d="M6.08333 16.6667L5.75 14C5.56944 13.9306 5.39931 13.8472 5.23958 13.75C5.07986 13.6528 4.92361 13.5486 4.77083 13.4375L2.29167 14.4792L0 10.5208L2.14583 8.89583C2.13194 8.79861 2.125 8.70486 2.125 8.61458C2.125 8.52431 2.125 8.43056 2.125 8.33333C2.125 8.23611 2.125 8.14236 2.125 8.05208C2.125 7.96181 2.13194 7.86806 2.14583 7.77083L0 6.14583L2.29167 2.1875L4.77083 3.22917C4.92361 3.11806 5.08333 3.01389 5.25 2.91667C5.41667 2.81944 5.58333 2.73611 5.75 2.66667L6.08333 0H10.6667L11 2.66667C11.1806 2.73611 11.3507 2.81944 11.5104 2.91667C11.6701 3.01389 11.8264 3.11806 11.9792 3.22917L14.4583 2.1875L16.75 6.14583L14.6042 7.77083C14.6181 7.86806 14.625 7.96181 14.625 8.05208C14.625 8.14236 14.625 8.23611 14.625 8.33333C14.625 8.43056 14.625 8.52431 14.625 8.61458C14.625 8.70486 14.6111 8.79861 14.5833 8.89583L16.7292 10.5208L14.4375 14.4792L11.9792 13.4375C11.8264 13.5486 11.6667 13.6528 11.5 13.75C11.3333 13.8472 11.1667 13.9306 11 14L10.6667 16.6667H6.08333V16.6667M7.54167 15H9.1875L9.47917 12.7917C9.90972 12.6806 10.309 12.5174 10.6771 12.3021C11.0451 12.0868 11.3819 11.8264 11.6875 11.5208L13.75 12.375L14.5625 10.9583L12.7708 9.60417C12.8403 9.40972 12.8889 9.20486 12.9167 8.98958C12.9444 8.77431 12.9583 8.55556 12.9583 8.33333C12.9583 8.11111 12.9444 7.89236 12.9167 7.67708C12.8889 7.46181 12.8403 7.25694 12.7708 7.0625L14.5625 5.70833L13.75 4.29167L11.6875 5.16667C11.3819 4.84722 11.0451 4.57986 10.6771 4.36458C10.309 4.14931 9.90972 3.98611 9.47917 3.875L9.20833 1.66667H7.5625L7.27083 3.875C6.84028 3.98611 6.44097 4.14931 6.07292 4.36458C5.70486 4.57986 5.36806 4.84028 5.0625 5.14583L3 4.29167L2.1875 5.70833L3.97917 7.04167C3.90972 7.25 3.86111 7.45833 3.83333 7.66667C3.80556 7.875 3.79167 8.09722 3.79167 8.33333C3.79167 8.55556 3.80556 8.77083 3.83333 8.97917C3.86111 9.1875 3.90972 9.39583 3.97917 9.60417L2.1875 10.9583L3 12.375L5.0625 11.5C5.36806 11.8194 5.70486 12.0868 6.07292 12.3021C6.44097 12.5174 6.84028 12.6806 7.27083 12.7917L7.54167 15V15M8.41667 11.25C9.22222 11.25 9.90972 10.9653 10.4792 10.3958C11.0486 9.82639 11.3333 9.13889 11.3333 8.33333C11.3333 7.52778 11.0486 6.84028 10.4792 6.27083C9.90972 5.70139 9.22222 5.41667 8.41667 5.41667C7.59722 5.41667 6.90625 5.70139 6.34375 6.27083C5.78125 6.84028 5.5 7.52778 5.5 8.33333C5.5 9.13889 5.78125 9.82639 6.34375 10.3958C6.90625 10.9653 7.59722 11.25 8.41667 11.25V11.25M8.375 8.33333V8.33333V8.33333V8.33333V8.33333V8.33333V8.33333V8.33333V8.33333V8.33333V8.33333V8.33333V8.33333V8.33333V8.33333V8.33333V8.33333V8.33333V8.33333V8.33333V8.33333V8.33333V8.33333V8.33333V8.33333V8.33333V8.33333V8.33333V8.33333V8.33333V8.33333V8.33333V8.33333V8.33333V8.33333V8.33333"
                    fill={location === "/settings" ? "#DAD7FF" : "#464555"}
                  />
                </svg>
              </span>
              {open && (
                <p  className="font-semibold">
                  Settings
                </p>
              )}
              {!open && (
                <span className="absolute left-full top-1/2 z-50 ml-3 -translate-y-1/2 whitespace-nowrap rounded-md bg-[#0B1C30] px-3 py-2 text-xs font-medium text-white opacity-0 invisible group-hover:visible group-hover:opacity-100 transition-all duration-200 pointer-events-none">
                  Settings
                </span>
              )}
            </li>

          </ul>
        </div>
      </div>
    </aside>
  );
}
