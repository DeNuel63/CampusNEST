import { roommateRequests } from "@/lib/mock-data";

export async function listActiveRoommateRequests() {
  return roommateRequests.filter((request) => request.status === "active");
}

export async function studentHasActiveRoommateRequest(studentId: string) {
  return roommateRequests.some(
    (request) => request.studentId === studentId && request.status === "active"
  );
}
