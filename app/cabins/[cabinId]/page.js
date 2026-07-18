import TextExpander from "@/app/_components/TextExpander";
import { getCabin, getCabins } from "@/app/_lib/data-service";
import { EyeSlashIcon, MapPinIcon, UsersIcon } from "@heroicons/react/24/solid";
import Image from "next/image";
import Reservation from "./../../_components/Reservation";
import { Suspense } from "react";
import Spinner from "@/app/_components/Spinner";
import Cabin from "./../../_components/Cabin";
import ReservationReminder from "@/starter/components/ReservationReminder";

export async function generateMetadata({ params }) {
  const { name } = await getCabin(params.cabinId);
  return { title: `Cabin ${name}` };
}

export async function generateStaticParams() {
  const cabins = await getCabins();
  const iDs = cabins.map((item) => ({ cabinId: String(item.id) }));
  return iDs;
}

export default async function Page({ params }) {
  const cabin = await getCabin(params.cabinId);

  return (
    <>
      <div className="max-w-6xl mx-auto mt-8">
        <Cabin cabin={cabin} />
      </div>

      <div>
        <h2
          className="text-5xl
         font-semibold text-center mb-10 text-accent-400"
        >
          Reserve {cabin.name} today. Pay on arrival.
        </h2>
        {/* <div className="grid grid-cols-2 border border-primary-800 min-h-[400px] ">
          <DateSelector />
          <ReservationForm />
        </div> */}
        <Suspense fallback={<Spinner />}>
          <Reservation cabin={cabin} />
          <ReservationReminder/>
        </Suspense>
      </div>
    </>
  );
}
