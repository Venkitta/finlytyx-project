"use client"
import Image from "next/image"
import { HamburgerMenu } from "./HamburgerMenu"

export const Header = () => {
    return (
        <div className="w-full fixed inset-0 h-25 border-transparent border-b-1 flex items-center justify-between p-5 bg-transparent">
            <Image alt="logo" src={"https://finlytyx.com/wp-content/uploads/2022/01/logo.svg"} width={100} height={100}/>
            <div className="flex gap-3 items-center justify-center">
                <button type="button" className="font-archivo bg-[lab(92.1406%_-20.4979_84.7726)] cursor-pointer text-black box-border border border-transparent hover:bg-[lab(97.2856%_-16.4927_62.0693)] focus:ring-1 focus:ring-[#0C1933] shadow-sm font-semibold leading-5 rounded-lg text-sm px-4 py-2.5 focus:outline-none 500 shadow-lg shadow-lime-500/50 hover:-translate-y-1 duration-500 transition ease-in-out">
                    Book a Demo
                </button>
                
                <HamburgerMenu />
            </div>
        </div>
    )
}