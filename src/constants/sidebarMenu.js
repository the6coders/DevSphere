import {
  FaHome,
  FaSearch,
  FaRegFileAlt,
  FaEllipsisH,
} from "react-icons/fa";

import { MdOutlineWorkspacePremium } from "react-icons/md";

import { HiOutlinePencilSquare } from "react-icons/hi2";

import { IoColorPaletteOutline } from "react-icons/io5";

export const sidebarMenu = [
  {
    id: 1,
    title: "Feed",
    icon: FaHome,
    path: "/",
  },
  {
    id: 2,
    title: "Pro",
    icon: MdOutlineWorkspacePremium,
    path: "/pro",
  },
  {
    id: 3,
    title: "Search",
    icon: FaSearch,
    path: "/search",
  },
  {
    id: 4,
    title: "Write",
    icon: HiOutlinePencilSquare,
    path: "/write",
  },
  {
    id: 5,
    title: "Drafts",
    icon: FaRegFileAlt,
    path: "/drafts",
  },
  {
    id: 6,
    title: "Theme",
    icon: IoColorPaletteOutline,
    path: "/theme",
  },
  {
    id: 7,
    title: "More",
    icon: FaEllipsisH,
    path: "/more",
  },
];