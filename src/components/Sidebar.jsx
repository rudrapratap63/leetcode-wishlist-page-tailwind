import { Lock, PanelLeft } from "lucide-react";
import React, { useContext } from "react";
import favorite from "../assets/default_favorite_cover.png";
import { SideBarContext } from "../App";

function Sidebar() {
  const { expanded, setExpanded } = useContext(SideBarContext);
  return (
    <>
      {expanded ? (
        <aside className="flex flex-col h-screen leading-tight text-white bg-[#333333] p-2 px-3">
          <div className="flex justify-between space-x-28 p-2 items-center text-white ">
            <h1 className="font-semibold text-lg">My Lists</h1>
            <button
              className="cursor-pointer"
              onClick={() => setExpanded((curr) => !curr)}
            >
              <PanelLeft size={20} />
            </button>
          </div>
          <h1 className="p-2 py-0 font-semibold mb-4">Created by me</h1>
          <button className="flex justify-between items-center rounded-md bg-[#434343] p-2 ">
            <div className="flex space-x-1 items-center">
              <img className="w-7 h-7" src={favorite} alt="" />
              <p className="font-medium">Favorite</p>
            </div>
            <Lock size={20} />
          </button>
        </aside>
      ) : (
        <div className={`hidden text-white lg:flex justify-center items-center
         p-2 relative left-7 top-13 border-2 border-[#363636] h-10 rounded-lg`}>
          <button
              className="cursor-pointer "
              onClick={() => setExpanded((curr) => !curr)}
            >
              <PanelLeft size={18} />
            </button>
        </div>
      )}
    </>
  );
}

export default Sidebar;
