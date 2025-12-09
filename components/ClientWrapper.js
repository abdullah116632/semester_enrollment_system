"use client";

import { initializeAuth } from "@/utils/authInitializer";
import { useEffect } from "react";


export default function ClientWrapper({ children }) {
  useEffect(() => {
    initializeAuth();
  }, []);

  return <>{children}</>;
}
