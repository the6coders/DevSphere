import {
  FaHome,
  FaSearch,
  FaRegFileAlt,
  FaEllipsisH,
} from "react-icons/fa";

import { MdOutlineWorkspacePremium } from "react-icons/md";

import { HiOutlinePencilSquare } from "react-icons/hi2";

import { IoColorPaletteOutline } from "react-icons/io5";

import { FiHash } from "react-icons/fi";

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
    title: "Tags",
    icon: FiHash,
    path: "/tags",
  },
  {
    id: 5,
    title: "Write",
    icon: HiOutlinePencilSquare,
    path: "/write",
  },
  {
    id: 6,
    title: "Drafts",
    icon: FaRegFileAlt,
    path: "/drafts",
  },
  {
    id: 7,
    title: "Theme",
    icon: IoColorPaletteOutline,
    path: "/theme",
  },
  {
    id: 8,
    title: "More",
    icon: FaEllipsisH,
    path: "/more",
  },
];