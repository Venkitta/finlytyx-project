import Image from "next/image";
import { Header } from "./components/Header";
import { Hero } from "./components/Hero";

export default function Home() {
  return (
   <div className="w-screen h-screen flex flex-col items-center bg-[linear-gradient(to_bottom,#010518_0%,#172554_40%,#1e3a8a_60%,white_100%)]">
    <Header />
    <Hero />
   </div>
  );
}
