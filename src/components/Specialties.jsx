
import {
  UserRound,
  Baby,
  HeartPulse,
  Smile,
  Microscope,
} from "lucide-react";

const specialties = [
  {
    icon: UserRound,
    title: "General Physician",
    description: "Complete primary healthcare",
  },
  {
    icon: Baby,
    title: "Pediatrics",
    description: "Expert care for children",
  },
  {
    icon: HeartPulse,
    title: "Cardiology",
    description: "Specialized heart care",
  },
  {
    icon: Smile,
    title: "Dentistry",
    description: "Healthy smiles for everyone",
  },
  {
    icon: Microscope,
    title: "Dermatology",
    description: "Healthy skin and care",
  },
];

function Specialties() {
  return (
    <section className="bg-white px-6 py-14">
      <div className="mx-auto max-w-6xl">

        {/* Section Heading */}
        <div className="mb-8 text-center">
          <p className="text-rose-800 text-xl font-bold uppercase">
            Our Services
          </p>

          <h1 className="mt-2 text-rose-900 text-2xl font-bold">
            Explore Our Medical Specialties
          </h1>

          <p className="mx-auto mt-3 max-w-2xl text-sm text-gray-700">
            Find the right specialist for your healthcare needs and get
            professional care from trusted doctors.
          </p>
        </div>

        {/* Specialties Grid */}
        <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-5">

          {specialties.map((specialty) => {
            const Icon = specialty.icon;

            return (
              <div
                key={specialty.title}
                className="rounded-2xl border border-gray-100 bg-white p-6 text-center shadow-sm transition hover:-translate-y-1 hover:shadow-md"
              >
                <Icon
                  size={28}
                  className="mx-auto mb-4 text-rose-800"
                />

                <h2 className="text-sm font-bold text-rose-950">
                  {specialty.title}
                </h2>

                <p className="mt-2 text-xs text-gray-500">
                  {specialty.description}
                </p>

                <p className="mt-4 text-xs font-semibold text-rose-800">
                  View Doctors →
                </p>
              </div>
            );
          })}

        </div>
      </div>
    </section>
  );
}

export default Specialties;
