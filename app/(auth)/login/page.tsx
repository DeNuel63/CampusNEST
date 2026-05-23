import { Building2 } from "lucide-react";
import { Button, ButtonLink } from "@/components/ui/button";

export default function LoginPage() {
  return (
    <div className="container-page grid min-h-[70vh] place-items-center py-10">
      <div className="w-full max-w-md rounded-xl border border-border bg-white p-6 shadow-sm">
        <div className="grid h-12 w-12 place-items-center rounded-lg bg-primary text-white">
          <Building2 className="h-6 w-6" />
        </div>
        <h1 className="mt-5 text-2xl font-bold text-ink">Login to CampusNEST</h1>
        <p className="mt-2 text-sm leading-6 text-gray-600">
          Supabase Auth will detect whether you are a student, landlord, or admin after sign-in.
        </p>
        <form className="mt-6 grid gap-4">
          <label>
            <span className="mb-1 block text-sm font-medium text-gray-700">Email</span>
            <input className="field" type="email" placeholder="you@university.edu" />
          </label>
          <label>
            <span className="mb-1 block text-sm font-medium text-gray-700">Password</span>
            <input className="field" type="password" placeholder="Enter password" />
          </label>
          <Button type="button">Login</Button>
        </form>
        <div className="mt-5 grid grid-cols-2 gap-2">
          <ButtonLink href="/register/student" variant="secondary">
            Student signup
          </ButtonLink>
          <ButtonLink href="/register/landlord" variant="neutral">
            Landlord signup
          </ButtonLink>
        </div>
      </div>
    </div>
  );
}
