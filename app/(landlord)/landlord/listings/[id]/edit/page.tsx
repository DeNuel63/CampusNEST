import { Button } from "@/components/ui/button";
import { getHostelById } from "@/lib/mock-data";

type EditListingPageProps = {
  params: {
    id: string;
  };
};

export default function EditListingPage({ params }: EditListingPageProps) {
  const hostel = getHostelById(params.id);

  return (
    <div className="container-page py-10">
      <div className="mx-auto max-w-4xl rounded-xl border border-border bg-white p-6 shadow-sm">
        <h1 className="text-2xl font-bold text-ink">Edit {hostel?.name ?? "listing"}</h1>
        <form className="mt-6 grid gap-4 md:grid-cols-2">
          <label>
            <span className="mb-1 block text-sm font-medium text-gray-700">Hostel name</span>
            <input className="field" defaultValue={hostel?.name} />
          </label>
          <label>
            <span className="mb-1 block text-sm font-medium text-gray-700">Base price</span>
            <input className="field" type="number" defaultValue={hostel?.basePrice} />
          </label>
          {hostel?.units.map((unit) => (
            <label key={unit.id}>
              <span className="mb-1 block text-sm font-medium text-gray-700">
                {unit.unitType} availability
              </span>
              <input className="field" type="number" defaultValue={unit.availableUnits} />
            </label>
          ))}
          <label className="md:col-span-2">
            <span className="mb-1 block text-sm font-medium text-gray-700">Terms</span>
            <textarea className="field-area" defaultValue={hostel?.terms} />
          </label>
          <Button type="button" className="md:col-span-2">
            Save changes
          </Button>
        </form>
      </div>
    </div>
  );
}
