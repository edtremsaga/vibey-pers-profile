import Image from "next/image";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "DRVR.8 Songs",
  description: "Songs played by DRVR.8, an R.E.M. tribute band.",
};

const songs = [
  "Radio Free Europe",
  "Driver 8",
  "So. Central Rain",
  "The One I Love",
  "Fall on Me",
  "It's the End of the World as We Know It (And I Feel Fine)",
  "Pretty Persuasion",
  "Begin the Begin",
  "Carnival of Sorts",
  "Finest Worksong",
  "Gardening at Night",
  "Maps and Legends",
  "Sitting Still",
  "Harborcoat",
  "Orange Crush",
  "Wolves, Lower",
];

export default function Drvr8SongsPage() {
  return (
    <main className="min-h-screen bg-[#171615] text-[#f3ebdd]">
      <div className="mx-auto max-w-2xl px-6 py-8 sm:py-10">
        <header className="mt-2 text-center sm:mt-4">
          <Image
            src="/drvr8/drvr8-poster-rich.png"
            alt="DRVR.8 performing live above a DRVR.8 A Tribute to R.E.M. train poster."
            width={1254}
            height={1254}
            priority
            unoptimized
            className="mx-auto h-auto w-full max-w-[180px]"
          />
          <p className="mx-auto mt-5 max-w-xl text-xl leading-relaxed text-[#ded0c2]">
            Seattle’s R.E.M. tribute band, bringing the raw energy of the early I.R.S. years to the stage.
          </p>
          <nav
            aria-label="DRVR.8"
            className="mt-6 flex flex-wrap items-center justify-center gap-y-2 text-sm text-[#c6b5a6]"
          >
            <a
              href="/drvr8"
              className="text-[#f28a4b] aria-[current=page]:font-semibold underline underline-offset-4 hover:text-[#ffc39b]"
            >
              Home
            </a>
            <span className="mx-1 text-[#a39080]">·</span>
            <a
              href="/drvr8/shows"
              className="text-[#f28a4b] aria-[current=page]:font-semibold underline underline-offset-4 hover:text-[#ffc39b]"
            >
              Shows
            </a>
            <span className="mx-1 text-[#a39080]">·</span>
            <a
              href="/drvr8/videos"
              className="text-[#f28a4b] aria-[current=page]:font-semibold underline underline-offset-4 hover:text-[#ffc39b]"
            >
              Videos
            </a>
            <span className="mx-1 text-[#a39080]">·</span>
            <a
              href="/drvr8/photos"
              className="text-[#f28a4b] aria-[current=page]:font-semibold underline underline-offset-4 hover:text-[#ffc39b]"
            >
              Photos
            </a>
            <span className="mx-1 text-[#a39080]">·</span>
            <a
              href="/drvr8/songs"
              className="text-[#f28a4b] aria-[current=page]:font-semibold underline underline-offset-4 hover:text-[#ffc39b]"
              aria-current="page"
            >
              Songs
            </a>
            <span className="mx-1 text-[#a39080]">·</span>
            <a
              href="/drvr8/contact"
              className="text-[#f28a4b] aria-[current=page]:font-semibold underline underline-offset-4 hover:text-[#ffc39b]"
            >
              Contact
            </a>
          </nav>
        </header>

        <section className="mx-auto mt-8 w-full max-w-md">
          <h1 className="mb-6 text-center text-2xl font-semibold tracking-tight text-[#f3ebdd]">
            Songs We Play
          </h1>
          <ol className="list-decimal space-y-3 pl-6 text-base leading-relaxed text-[#ded0c2]">
            {songs.map((song) => (
              <li key={song} className="pl-1">
                {song}
              </li>
            ))}
          </ol>
        </section>
      </div>
    </main>
  );
}
