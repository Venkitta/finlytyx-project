import { useState } from "react"
import { Menu } from 'lucide-react';

export const HamburgerMenu = () => {
    const [isNavOpen, setIsNavOpen] = useState(false);

    return (
        <nav>
            <section className="flex lg:hidden">
                <div className="p-2 bg-transparent backdrop-blur-sm border-[1px] border-white/50 rounded-md cursor-pointer">
                    <Menu className="z-10" size={25} color="white"/>
                </div>
            </section>

        </nav>
    )
}