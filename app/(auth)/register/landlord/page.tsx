import { UploadCloud } from "lucide-react";
import { Button } from "@/components/ui/button";

export default function LandlordRegisterPage() {
  return (
    <div className="container-page py-10">
      <div className="mx-auto max-w-3xl rounded-xl border border-border bg-white p-6 shadow-sm">
        <h1 className="text-2xl font-bold text-ink">Landlord application</h1>
        <p className="mt-2 text-sm text-gray-600">
          Landlord accounts stay pending until admin approval. Approved landlords can create listings
          and receive 90% payouts through Flutterwave split payments.
        </p>
        <form className="mt-6 grid gap-4 md:grid-cols-2">
          <label>
            <span className="mb-1 block text-sm font-medium text-gray-700">Full name</span>
            <input className="field" placeholder="Grace Adeniyi" />
          </label>
          <label>
            <span className="mb-1 block text-sm font-medium text-gray-700">Email</span>
            <input className="field" type="email" placeholder="landlord@example.com" />
          </label>
          <label>
            <span className="mb-1 block text-sm font-medium text-gray-700">Phone</span>
            <input className="field" placeholder="+234..." />
          </label>
          <label>
            <span className="mb-1 block text-sm font-medium text-gray-700">Business name</span>
            <input className="field" placeholder="Sunrise Homes" />
          </label>
          <label className="md:col-span-2">
            <span className="mb-1 block text-sm font-medium text-gray-700">Address</span>
            <input className="field" placeholder="Business or hostel address" />
          </label>
          <div className="rounded-xl border border-dashed border-gray-300 bg-gray-50 p-6 text-center md:col-span-2">
            <UploadCloud className="mx-auto h-8 w-8 text-primary" />
            <p className="mt-2 text-sm font-medium text-ink">Upload government ID</p>
            <p className="mt-1 text-xs text-gray-500">Cloudinary upload endpoint will store this securely.</p>
          </div>
          <Button type="button" className="md:col-span-2">
            Submit application
          </Button>
        </form>
      </div>
    </div>
  );
}
