import { RoommateRequestForm } from "@/components/roommate/roommate-request-form";

export default function PostRoommateRequestPage() {
  return (
    <div className="container-page py-10">
      <div className="mx-auto max-w-3xl rounded-xl border border-border bg-white p-6 shadow-sm">
        <h1 className="text-2xl font-bold text-ink">Post roommate request</h1>
        <p className="mt-2 text-sm text-gray-600">
          One active request is allowed per student. Requests are visible to verified students.
        </p>
        <RoommateRequestForm />
      </div>
    </div>
  );
}
