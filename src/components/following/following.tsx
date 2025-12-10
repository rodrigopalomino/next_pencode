import { Switch } from "../ui/switch";

export const Following = () => {
  return (
    <>
      <div className="h-10 bg-[#1e1f26] flex items-center gap-2 ps-3.5 rounded-[5px]">
        <span>Recent</span>
        <Switch className="bg-[#5a5f73]!" size="following" />
        <span>Top</span>
      </div>
    </>
  );
};
