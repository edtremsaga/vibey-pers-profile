import type { Metadata } from "next";
import Image from "next/image";
import { SlowMovingBirdMusicLinks, SlowMovingBirdShell } from "./_components";

export const metadata: Metadata = {
  title: "Slow Moving Bird",
  description:
    "Slow Moving Bird is a rock band exploring the trials, tribulations, and quiet victories of life in America.",
  openGraph: {
    type: "website",
    url: "https://slowmovingbird.band/",
    images: [
      {
        url: "https://slowmovingbird.band/slowmovingbird/slow-moving-bird-sharing.jpg",
        width: 1200,
        height: 630,
        alt: "Slow Moving Bird Seattle logo with a cream bird skull and red lettering",
      },
    ],
  },
};


export default function SlowMovingBirdPage() {
  return (
    <SlowMovingBirdShell activePage="home">
      <div className="mx-auto mt-8 w-full max-w-xl text-center">
        <Image
          src="/slowmovingbird/photos/slow-moving-bird-home-live.png"
          alt="Slow Moving Bird performing live with saxophone, guitars, and drums"
          width={1262}
          height={986}
          sizes="(min-width: 624px) 576px, calc(100vw - 48px)"
          className="h-auto w-full"
        />
        <a
          href="/slowmovingbird/contact#promo-video"
          className="mt-4 inline-block text-lg font-semibold text-[#8adbd0] underline underline-offset-4 hover:text-[#b6f0e8]"
        >
          Watch us live
        </a>
      </div>
      <section className="mx-auto mt-10 w-full max-w-xl text-center">
        <h1 className="text-4xl font-semibold tracking-tight text-[#f6eedf]">
          About the Band
        </h1>
        <div className="mx-auto mt-5 max-w-xl space-y-4 text-lg leading-relaxed text-[#e7ddcb]">
          <p>
            Slow Moving Bird is a Seattle band playing big, melodic rock songs
            with roots in Springsteen, Wilco, and Pearl Jam.
          </p>
          <p>
            The band released Once In a Daydream in 2020. SMB has finished
            recording a new album at Seattle’s London Bridge Studio, due for an
            early 2027 release. You can find our music on{" "}
            <SlowMovingBirdMusicLinks inline />, and other streaming platforms.
          </p>
        </div>
        <section className="mx-auto mt-8 max-w-md" aria-labelledby="music-social">
          <h2
            id="music-social"
            className="text-center text-2xl font-semibold tracking-tight text-[#f6eedf]"
          >
            Music &amp; Social
          </h2>
          <p className="mt-4 text-base">
            <SlowMovingBirdMusicLinks />
            <span className="mx-2 text-[#a99b89]">·</span>
            <a
              href="https://www.instagram.com/slowmovingbird.band/"
              className="text-[#8adbd0] underline underline-offset-4 hover:text-[#b6f0e8]"
            >
              Instagram
            </a>
          </p>
        </section>
        <div className="mx-auto mt-8 max-w-md text-left">
          <h2 className="text-center text-2xl font-semibold tracking-tight text-[#f6eedf]">
            Band Members
          </h2>
          <dl className="mt-5 space-y-3 text-base leading-relaxed text-[#e7ddcb]">
            <div>
              <dt className="font-semibold text-[#f6eedf]">Gabe Sheffer</dt>
              <dd>Rhythm Guitar/Vocals/Songwriter</dd>
            </div>
            <div>
              <dt className="font-semibold text-[#f6eedf]">Josh Cohen</dt>
              <dd>Lead Guitar/Backing Vocals</dd>
            </div>
            <div>
              <dt className="font-semibold text-[#f6eedf]">Neel Blair</dt>
              <dd>Piano/Keys/Organ</dd>
            </div>
            <div>
              <dt className="font-semibold text-[#f6eedf]">Paul Berkelhamer</dt>
              <dd>Sax/Keys</dd>
            </div>
            <div>
              <dt className="font-semibold text-[#f6eedf]">
                Andrew Zimmerman
              </dt>
              <dd>Slide Guitar</dd>
            </div>
            <div>
              <dt className="font-semibold text-[#f6eedf]">Fritz Marial</dt>
              <dd>Bass Guitar</dd>
            </div>
            <div>
              <dt className="font-semibold text-[#f6eedf]">Ed Tremblay</dt>
              <dd>Bass Guitar</dd>
            </div>
            <div>
              <dt className="font-semibold text-[#f6eedf]">Brian Compton</dt>
              <dd>Drums/Percussion</dd>
            </div>
          </dl>
        </div>
      </section>

    </SlowMovingBirdShell>
  );
}
