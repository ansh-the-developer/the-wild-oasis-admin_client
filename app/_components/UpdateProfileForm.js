"use client";

import Image from "next/image";

import { updateGuest } from "@/app/_actions/updateGuest";
import { getCountryFlagByName, isImageUrl } from "@/app/_lib/countries";
import SubmitButton from "./SubmitButton";

export default function UpdateProfileForm({ guest, children }) {
  const { id, fullName, email, nationality, countryFlag } = guest;
  const flagSrc = isImageUrl(countryFlag)
    ? countryFlag
    : getCountryFlagByName(nationality);

  return (
    <form
      action={updateGuest}
      className="bg-primary-900 py-8 px-12 text-lg flex gap-6 flex-col"
    >
      <input type="hidden" name="id" value={id || ""} />

      <div className="space-y-2">
        <label>Full name</label>
        <input
          type="text"
          defaultValue={fullName}
          disabled
          name="fullName"
          className="px-5 py-3 bg-primary-200 text-primary-800 w-full shadow-sm rounded-sm disabled:cursor-not-allowed disabled:bg-gray-600 disabled:text-gray-400"
        />
      </div>

      <div className="space-y-2">
        <label>Email address</label>
        <input
          type="email"
          defaultValue={email}
          disabled
          name="email"
          className="px-5 py-3 bg-primary-200 text-primary-800 w-full shadow-sm rounded-sm disabled:cursor-not-allowed disabled:bg-gray-600 disabled:text-gray-400"
        />
      </div>

      <div className="space-y-2">
        <div className="flex items-center justify-between gap-3">
          <label htmlFor="nationality">Where are you from?</label>
          {flagSrc && (
            <Image
              unoptimized
              src={flagSrc}
              alt={`${nationality} flag`}
              width={24}
              height={16}
              className="h-5 w-auto rounded-sm"
            />
          )}
        </div>

        {children}
      </div>

      <div className="space-y-2">
        <label htmlFor="nationalID">National ID number</label>
        <input
          name="nationalID"
          defaultValue={guest?.nationalID || ""}
          className="px-5 py-3 bg-primary-200 text-primary-800 w-full shadow-sm rounded-sm"
        />
      </div>

      <div className="flex justify-end items-center gap-6">
        <SubmitButton pendingLabel="Updating...">Update Profile</SubmitButton>
      </div>
    </form>
  );
}

