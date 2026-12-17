import type { Metadata } from "next";
import { SlowMovingBirdShell } from "../_components";

export const metadata: Metadata = {
  title: "Slow Moving Bird Songs",
  description: "Songs by Slow Moving Bird.",
};

const songs = [
  "Who Killed Biggie Smalls",
  "Miss Communication",
  "49",
  "Penitentiary (written by Houndmouth)",
  "A Country That Makes No Sense",
  "The Pawns That Punish The King",
  "Level Set",
  "Zero Contact",
  "Walkin On Water",
  "Mookie Betts",
  "Here’s To You When I Woke Up",
  "Ramifications",
];

export default function SlowMovingBirdSongsPage() {
  return (
    <SlowMovingBirdShell activePage="songs">
      <section className="mx-auto mt-8 w-full max-w-md">
        <h1 className="mb-6 text-center text-4xl font-semibold tracking-tight text-[#f6eedf]">
          Songs
        </h1>
        <ol className="list-decimal space-y-3 pl-6 text-base leading-relaxed text-[#e7ddcb]">
          {songs.map((song) => (
            <li key={song} className="pl-1">
              {song}
            </li>
          ))}
        </ol>
      </section>
    </SlowMovingBirdShell>
  );
}
