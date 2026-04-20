"use client";
import { useEffect, useState } from "react";

type SaveListingButtonProps = {
  listingId: number;
};

export default function SaveListingButton({
  listingId,
}: SaveListingButtonProps) {
  const [saveIds, setSaveIds] = useState<number[]>([]);

  useEffect(() => {
    const stored = localStorage.getItem("saved-listings");
    if (stored) {
      setSaveIds(JSON.parse(stored));
    }
  }, []);

  const isSaved = saveIds.includes(listingId);

  const handleToggleSave = () => {
    const stored = localStorage.getItem("saved-listings");
    const currentIds: number[] = stored ? JSON.parse(stored) : [];

    let updated: number[];

    if (currentIds.includes(listingId)) {
      updated = currentIds.filter((id) => id !== listingId);
    } else {
      updated = [...currentIds, listingId];
    }

    setSaveIds(updated);
    localStorage.setItem("saved-listings", JSON.stringify(updated));
  };

  return (
    <button
      onClick={handleToggleSave}
      className="rounded-xl bg-green-600 px-4 py-2 font-medium text-white transition"
    >
      {isSaved ? "Saved" : "Save"}
    </button>
  );
}