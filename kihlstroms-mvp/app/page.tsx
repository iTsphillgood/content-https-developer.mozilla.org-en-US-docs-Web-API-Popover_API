import { VehicleCard } from '@/components/VehicleCard';
import { getVehicles } from '@/lib/vehicleService';
import { Phone, Clock } from 'lucide-react';

export default async function Home() {
  const vehicles = await getVehicles();

  return (
    <main className="min-h-screen bg-gray-50 pb-20">
      {/* Header / Hero */}
      <header className="bg-slate-900 text-white p-6 shadow-lg">
        <div className="container mx-auto">
          <div className="flex justify-between items-center mb-8">
            <h1 className="text-2xl font-bold tracking-tight">Kihlströms Transport & Lastbilscenter</h1>
            <div className="flex gap-4 text-sm">
              <div className="flex items-center gap-2 text-green-400">
                <Clock className="w-4 h-4" />
                <span className="font-bold">Jour dygnet runt</span>
              </div>
              <div className="flex items-center gap-2">
                <Phone className="w-4 h-4" />
                <span>08-123 45 67</span>
              </div>
            </div>
          </div>
          <div className="text-center py-10">
            <h2 className="text-4xl font-extrabold mb-4">Hitta din nästa arbetsbil</h2>
            <p className="text-slate-300 max-w-2xl mx-auto">
              Vi är specialister på Iveco och Isuzu. Hantverksmässig service och bilar som tål att jobbas med.
            </p>
          </div>
        </div>
      </header>

      {/* Inventory Section */}
      <div className="container mx-auto px-4 -mt-8">
        <div className="bg-white p-6 rounded-lg shadow-lg mb-8">
          <h3 className="text-xl font-bold text-gray-800 mb-4">Lagerbilar för omgående leverans</h3>
          {/* Filters could go here */}
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {vehicles.map((vehicle) => (
            <VehicleCard key={vehicle.id} vehicle={vehicle} />
          ))}
        </div>
      </div>
    </main>
  );
}
