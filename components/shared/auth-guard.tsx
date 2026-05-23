import type { ReactNode } from "react";
import type { UserRole } from "@/types";

type AuthGuardProps = {
  allowedRoles: UserRole[];
  children: ReactNode;
};

export function AuthGuard({ allowedRoles, children }: AuthGuardProps) {
  void allowedRoles;
  return <>{children}</>;
}
