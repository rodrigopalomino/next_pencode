import { Checkbox } from "@/components/ui/checkbox";
import { Separator } from "@/components/ui/separator";

export default function SidebarPlan() {
  return (
    <div className="bg-[#444857] px-4 pt-4">
      <div className="mb-4">
        <p className="font-bold">Free</p>
        <Separator className="my-2 bg-white/20 h-0.5!" />
        <div className="flex justify-between">
          <p className="text-white/40">Deploys</p>
          <p className="text-white/40">0</p>
        </div>
        <div className="flex justify-between">
          <p className="text-white/40">Custom Domains</p>
          <p className="text-white/40">0</p>
        </div>
      </div>

      <div className="mb-3">
        <p className="font-bold">PEN & PROJECT VIEWS</p>
        <Separator className="my-2 bg-white/20 h-0.5!" />
        <div className="flex justify-between">
          <p className="text-white/40">Editor View</p>
          <Checkbox
            checked
            className="h-5 w-5 rounded-sm border-white/20 
                  data-[state=checked]:bg-emerald-500 
                  data-[state=checked]:border-emerald-500
                  data-[state=checked]:text-white"
          />
        </div>

        <div className="flex justify-between">
          <p className="text-white/40">Full View</p>
          <Checkbox
            checked
            className="h-5 w-5 rounded-sm border-white/20 
                  data-[state=checked]:bg-emerald-500 
                  data-[state=checked]:border-emerald-500
                  data-[state=checked]:text-white"
          />
        </div>
        <div className="flex justify-between">
          <p className="text-white/40">Details View</p>
          <Checkbox
            checked
            className="h-5 w-5 rounded-sm border-white/20 
                  data-[state=checked]:bg-emerald-500 
                  data-[state=checked]:border-emerald-500
                  data-[state=checked]:text-white"
          />
        </div>
        <div className="flex justify-between">
          <p className="text-white/40">Shareable Debug</p>
          <Checkbox
            checked
            className="h-5 w-5 rounded-sm border-white/20 
                  data-[state=checked]:bg-emerald-500 
                  data-[state=checked]:border-emerald-500
                  data-[state=checked]:text-white"
          />
        </div>
        <div className="flex justify-between">
          <p className="text-white/40">View</p>
          <div className="flex justify-between items-center">
            <div className="h-5 w-5 rounded-full bg-red-500 flex items-center justify-center">
              <span className="h-0.5 w-3 bg-white rounded-sm"></span>
            </div>
          </div>
        </div>
      </div>

      <div className="mb-3">
        <p className="font-bold">PEN FEATURES</p>
        <Separator className="my-2 bg-white/20 h-0.5!" />

        <div className="flex justify-between">
          <p className="text-white/40">Collab Mode</p>
          <div className="flex justify-between items-center">
            <div className="h-5 w-5 rounded-full bg-red-500 flex items-center justify-center">
              <span className="h-0.5 w-3 bg-white rounded-sm"></span>
            </div>
          </div>
        </div>

        <div className="flex justify-between">
          <p className="text-white/40">Professor Mode</p>
          <div className="flex justify-between items-center">
            <div className="h-5 w-5 rounded-full bg-red-500 flex items-center justify-center">
              <span className="h-0.5 w-3 bg-white rounded-sm"></span>
            </div>
          </div>
        </div>

        <div className="flex justify-between">
          <p className="text-white/40">Presentation View</p>
          <div className="flex justify-between items-center">
            <div className="h-5 w-5 rounded-full bg-red-500 flex items-center justify-center">
              <span className="h-0.5 w-3 bg-white rounded-sm"></span>
            </div>
          </div>
        </div>
      </div>

      <div className="mb-3">
        <p className="font-bold">ASSET HOSTING</p>
        <Separator className="my-2 bg-white/20 h-0.5!" />

        <div className="flex justify-between">
          <p className="text-white/40">Storage</p>
          <div className="flex justify-between items-center">
            <div className="h-5 w-5 rounded-full bg-red-500 flex items-center justify-center">
              <span className="h-0.5 w-3 bg-white rounded-sm"></span>
            </div>
          </div>
        </div>
      </div>

      <div className="mb-3">
        <p className="font-bold">NEED MORE?</p>
        <Separator className="my-2 bg-white/20 h-0.5!" />

        <p className="text-white/40">
          Unlock the full power of CodePen with our PRO plans.
        </p>
      </div>
    </div>
  );
}
