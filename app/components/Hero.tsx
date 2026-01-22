import { InteractiveGridPattern } from "@/components/ui/interactive-grid-pattern"
import { RetroGrid } from "@/components/ui/retro-grid"

export const Hero = () => {
    return (<div className="flex w-full lg:items-start mt-2">
        <div className="p-4 flex flex-col gap-6 mt-35">
            <h1 className="text-4xl text-white md:text-5xl font-archivo flex flex-col gap-2"><span>Build a smarter, </span><span>automated enterprise.</span></h1>
            <p className="text-2xl md:text-3xl font-archivo text-zinc-400 max-w-2xl">We integrate Artificial Intelligence, Jedox EPM, and advanced analytics to help you automate manual workflows andunlock hidden insights across your entire organization.
            </p>
        </div>
           <RetroGrid opacity={0.4} angle={10} lightLineColor="gray" darkLineColor="gray"/>
        </div>
        
    )
}