"use client";

import React, { useState, useEffect } from "react";
import { AnimatePresence } from "framer-motion";
import { usePathname } from "next/navigation";
import Link from "next/link";

import Transition from "@/components/Transition";

const Sidebar = () => {
  const [isRouting, setIsRouting] = useState(false);

  const path = usePathname();

  useEffect(() => {
    setIsRouting((prev) => !prev);
  }, [path]);

  return (
    <AnimatePresence mode="wait">{isRouting && <Transition />}</AnimatePresence>
  );
};

export default Sidebar;
