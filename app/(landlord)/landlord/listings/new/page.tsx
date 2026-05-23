import { UploadCloud } from "lucide-react";
import { Button } from "@/components/ui/button";

export default function NewListingPage() {
  return (
    <div className="container-page py-10">
      <div className="mx-auto max-w-4xl rounded-xl border border-border bg-white p-6 shadow-sm">
        <h1 className="text-2xl font-bold text-ink">Create hostel listing</h1>
        <p className="mt-2 text-sm text-gray-600">
          New listings require admin approval before they appear publicly.
        </p>
        <form className="mt-6 grid gap-4 md:grid-cols-2">
          <label>
            <span className="mb-1 block text-sm font-medium text-gray-700">Hostel name</span>
            <input className="field" placeholder="Sunrise Court" />
          </label>
          <label>
            <span className="mb-1 block text-sm font-medium text-gray-700">Base price</span>
            <input className="field" type="number" placeholder="500000" />
          </label>
          <label className="md:col-span-2">
            <span className="mb-1 block text-sm font-medium text-gray-700">Address</span>
            <input className="field" placeholder="12 Campus Gate Road" />
          </label>
          <label>
            <span className="mb-1 block text-sm font-medium text-gray-700">Distance from campus</span>
            <input className="field" type="number" step="0.1" placeholder="0.7" />
          </label>
          <label>
            <span className="mb-1 block text-sm font-medium text-gray-700">Gender policy</span>
            <select className="field">
              <option>Mixed</option>
              <option>Male</option>
              <option>Female</option>
            </select>
          </label>
          <label className="md:col-span-2">
            <span className="mb-1 block text-sm font-medium text-gray-700">Description</span>
            <textarea className="field-area" placeholder="Describe the hostel" />
          </label>
          <label className="md:col-span-2">
            <span className="mb-1 block text-sm font-medium text-gray-700">Terms & Conditions</span>
            <textarea className="field-area" placeholder="Landlord terms students must accept" />
          </label>
          <div className="rounded-xl border border-dashed border-gray-300 bg-gray-50 p-6 text-center md:col-span-2">
            <UploadCloud className="mx-auto h-8 w-8 text-primary" />
            <p className="mt-2 text-sm font-medium text-ink">Upload up to 10 images and 2 videos</p>
            <p className="mt-1 text-xs text-gray-500">Cloudinary unsigned upload preset will be used.</p>
          </div>
          <Button type="button" className="md:col-span-2">
            Submit for approval
          </Button>
        </form>
      </div>
    </div>
  );
}
