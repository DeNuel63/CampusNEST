"use client";

import { useEffect, useState } from "react";

type RealtimeStatus = "idle" | "subscribed" | "unsubscribed";

export function useRealtime(channelName: string) {
  const [status, setStatus] = useState<RealtimeStatus>("idle");

  useEffect(() => {
    setStatus("subscribed");

    return () => {
      setStatus("unsubscribed");
    };
  }, [channelName]);

  return {
    channelName,
    status
  };
}
