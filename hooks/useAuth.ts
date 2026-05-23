"use client";

import { useMemo } from "react";
import type { Profile, UserRole } from "@/types";

const mockProfiles: Record<UserRole, Profile> = {
  student: {
    id: "student-1",
    role: "student",
    fullName: "Ada Balogun",
    email: "ada@university.edu",
    university: "University of Lagos",
    course: "Computer Science",
    isActive: true,
    verified: true
  },
  landlord: {
    id: "landlord-1",
    role: "landlord",
    fullName: "Grace Adeniyi",
    email: "grace@sunrisehomes.test",
    phone: "+234 801 555 0120",
    isActive: true,
    verified: true
  },
  admin: {
    id: "admin-1",
    role: "admin",
    fullName: "CampusNEST Admin",
    email: "admin@campusnest.test",
    isActive: true,
    verified: true
  }
};

export function useAuth(role: UserRole = "student") {
  return useMemo(
    () => ({
      user: mockProfiles[role],
      role,
      isAuthenticated: true,
      isLoading: false
    }),
    [role]
  );
}
