"use client";

import { useState } from "react";
import { UserRoundCheck } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";

type MatchStatus = "pending" | "accepted" | "confirmed" | "declined";

export function MatchFlow() {
  const [status, setStatus] = useState<MatchStatus>("pending");

  return (
    <article className="rounded-xl border border-border bg-white p-6 shadow-sm">
      <div className="flex items-start justify-between gap-4">
        <div>
          <h2 className="text-xl font-bold text-ink">Tomi - Sunrise Court</h2>
          <p className="mt-2 text-sm text-gray-600">
            Interested profile shared. Both students must accept before chat unlocks.
          </p>
        </div>
        <Badge
          variant={
            status === "confirmed" ? "success" : status === "declined" ? "danger" : "warning"
          }
        >
          {status}
        </Badge>
      </div>

      <div className="mt-5 flex flex-wrap gap-3">
        <Button type="button" onClick={() => setStatus("accepted")} disabled={status !== "pending"}>
          Accept
        </Button>
        <Button type="button" variant="neutral" onClick={() => setStatus("declined")} disabled={status !== "pending"}>
          Decline
        </Button>
        <Button type="button" onClick={() => setStatus("confirmed")} disabled={status !== "accepted"}>
          <UserRoundCheck className="h-4 w-4" />
          Confirm Roommate
        </Button>
      </div>
    </article>
  );
}
