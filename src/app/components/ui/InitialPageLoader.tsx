"use client";

import { useEffect, useState } from "react";
import Loader from "./Loader";

const LOADER_DURATION_MS = 400;

export default function InitialPageLoader() {
  const [isVisible, setIsVisible] = useState(true);
  const [fading, setFading] = useState(false);

  useEffect(() => {
    const timer = window.setTimeout(() => setFading(true), LOADER_DURATION_MS);
    const removeTimer = window.setTimeout(() => setIsVisible(false), LOADER_DURATION_MS + 200);

    return () => {
      window.clearTimeout(timer);
      window.clearTimeout(removeTimer);
    };
  }, []);

  return isVisible ? <Loader fading={fading} /> : null;
}
