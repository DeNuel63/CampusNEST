import { Button } from "@/components/ui/button";

export default function StudentRegisterPage() {
  return (
    <div className="container-page py-10">
      <div className="mx-auto max-w-2xl rounded-xl border border-border bg-white p-6 shadow-sm">
        <h1 className="text-2xl font-bold text-ink">Student registration</h1>
        <p className="mt-2 text-sm text-gray-600">
          Students verify with their university email before saving favorites, chatting, or booking.
        </p>
        <form className="mt-6 grid gap-4 md:grid-cols-2">
          <label>
            <span className="mb-1 block text-sm font-medium text-gray-700">Full name</span>
            <input className="field" placeholder="Ada Balogun" />
          </label>
          <label>
            <span className="mb-1 block text-sm font-medium text-gray-700">University email</span>
            <input className="field" type="email" placeholder="ada@university.edu" />
          </label>
          <label>
            <span className="mb-1 block text-sm font-medium text-gray-700">University</span>
            <input className="field" placeholder="University of Lagos" />
          </label>
          <label>
            <span className="mb-1 block text-sm font-medium text-gray-700">Course</span>
            <input className="field" placeholder="Computer Science" />
          </label>
          <label className="md:col-span-2">
            <span className="mb-1 block text-sm font-medium text-gray-700">Password</span>
            <input className="field" type="password" placeholder="Create password" />
          </label>
          <Button type="button" className="md:col-span-2">
            Create student account
          </Button>
        </form>
      </div>
    </div>
  );
}
