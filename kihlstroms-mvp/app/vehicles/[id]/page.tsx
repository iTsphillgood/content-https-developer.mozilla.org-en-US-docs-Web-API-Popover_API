import { getVehicleById, getVehicles } from '@/lib/vehicleService';
import { VehicleDetailView } from '@/components/VehicleDetailView';
import { notFound } from 'next/navigation';

export async function generateStaticParams() {
  const vehicles = await getVehicles();
  return vehicles.map((vehicle) => ({
    id: vehicle.id,
  }));
}

export default async function VehiclePage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  const vehicle = await getVehicleById(id);

  if (!vehicle) {
    notFound();
  }

  return (
    <div className="min-h-screen bg-gray-50 py-12">
      <div className="container mx-auto px-4">
        <VehicleDetailView vehicle={vehicle} />
      </div>
    </div>
  );
}
