import { Bookmark, Chat, Event, Group, HelpOutline, PlayCircleFilledOutlined, RssFeed, School, WorkOutline } from "@mui/icons-material";
import React from "react";
import "./sidebar.css"
import { Users } from "@/dummyData";
import CloseFriend from "./CloseFriend";


export default function Sidebar() {
  return (
    <div className="sidebar w-[25vw] px-5 font-semibold">
      <div className="">
        <ul>
        </ul>
          <li className=" flex items-center my-4 gap-2 cursor-pointer ">
            <RssFeed sx={ {fontSize: 25} }/>
            <span>Feed</span>
          </li>
          <li className=" flex items-center my-4 gap-2 cursor-pointer ">
            <Chat sx={ {fontSize: 25} }/>
            <span>chat</span>
          </li>
          <li className=" flex items-center my-4 gap-2 cursor-pointer ">
            <PlayCircleFilledOutlined sx={ {fontSize: 25} }/>
            <span>Videos</span>
          </li>
          <li className=" flex items-center my-4 gap-2 cursor-pointer ">
            <Group sx={ {fontSize: 25} }/>
            <span>Groups</span>
          </li>
          <li className=" flex items-center my-4 gap-2 cursor-pointer ">
            <Bookmark sx={ {fontSize: 25} }/>
            <span>Bookmark</span>
          </li>
          <li className=" flex items-center my-4 gap-2 cursor-pointer ">
            <HelpOutline sx={ {fontSize: 25} }/>
            <span>Questions</span>
          </li>
          <li className=" flex items-center my-4 gap-2 cursor-pointer ">
            <WorkOutline sx={ {fontSize: 25} }/>
            <span>Jobs</span>
          </li>
          <li className=" flex items-center my-4 gap-2 cursor-pointer ">
            <School sx={ {fontSize: 25} }/>
            <span>Courses</span>
          </li>
          <li className=" flex items-center my-4 gap-2 cursor-pointer ">
            <Event sx={ {fontSize: 25} }/>
            <span>Events</span>
          </li>
          <button className="mb -4 mt -2 border border-black bg-[#F0F0F0] px-10 py-2 text-sm font-semibold rounded-md">
            Read More
          </button>
          <hr />
          <ul className="mb-3 mt-6">
            {Users.map(u => (
              <CloseFriend key={u.id} user={u}/>
            ))}
          </ul>
      </div>
     
    </div>
  )
}
 