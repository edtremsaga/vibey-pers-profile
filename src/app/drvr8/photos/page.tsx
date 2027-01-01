import Image from "next/image";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "DRVR.8 Photos",
  description: "Photos of DRVR.8, an R.E.M. tribute band.",
};

export default function Drvr8PhotosPage() {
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
              aria-current="page"
            >
              Photos
            </a>
            <span className="mx-1 text-[#a39080]">·</span>
            <a
              href="/drvr8/songs"
              className="text-[#f28a4b] aria-[current=page]:font-semibold underline underline-offset-4 hover:text-[#ffc39b]"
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

        <section className="mx-auto mt-8 w-full max-w-md text-center">
          <h1 className="text-2xl font-semibold tracking-tight text-[#f3ebdd]">
            Live Shows
          </h1>
          <figure className="mt-6">
            <Image
              src="/drvr8/central-saloon-band-original.jpg"
              alt="The four members of DRVR.8 together on stage under blue lights at the Central Saloon in Seattle, WA, in spring 2026."
              width={3024}
              height={4032}
              quality={90}
              sizes="(max-width: 496px) calc(100vw - 48px), 448px"
              className="aspect-[100/77] w-full object-cover object-[center_78%]"
            />
            <figcaption className="mt-3 text-sm text-[#ded0c2]">
              Central Saloon — Seattle, WA, Spring 2026
            </figcaption>
          </figure>
          <figure className="mt-6">
            <Image
              src="/drvr8/last-chance-saloon-2026-09-04.png"
              alt="All four members of DRVR.8 performing at Slim’s Last Chance Saloon in Seattle on September 4, 2026."
              width={1404}
              height={1120}
              quality={90}
              sizes="(max-width: 496px) calc(100vw - 48px), 448px"
              className="h-auto w-full"
            />
            <figcaption className="mt-3 text-sm text-[#ded0c2]">
              Slim’s Last Chance Saloon — Seattle, September 4, 2026
            </figcaption>
          </figure>
          <figure className="mt-6">
            <Image
              src="/drvr8/andrew-bar-two-eleven-guitar.jpg"
              alt="Andrew playing a white electric guitar at Bar Two Eleven, wearing a black hat and sunglasses."
              width={2048}
              height={1365}
              quality={90}
              sizes="(max-width: 496px) calc(100vw - 48px), 448px"
              className="h-auto w-full"
            />
            <figcaption className="mt-3 text-sm text-[#ded0c2]">
              Andrew getting jangly on guitar at Bar Two Eleven
            </figcaption>
          </figure>
          <section className="mt-12 border-t border-[#51463e] pt-10">
            <h2 className="text-2xl font-semibold tracking-tight text-[#f3ebdd]">
              Logos
            </h2>
            <Image
              src="/drvr8/drvr8-logo.png"
              alt="Original black-and-white DRVR.8 train logo."
              width={326}
              height={308}
              unoptimized
              className="mx-auto mt-6 h-auto w-full max-w-[280px]"
            />
            <Image
              src="/drvr8/drvr8-train-banner-logo.png"
              alt="DRVR.8 — A Tribute to R.E.M. banner logo with cream lettering, an orange 8, and a train approaching through a dark forest."
              width={1556}
              height={690}
              unoptimized
              className="mx-auto mt-8 h-auto w-full"
            />
          </section>
        </section>
      </div>
    </main>
  );
}
