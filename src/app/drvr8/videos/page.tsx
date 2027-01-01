import Image from "next/image";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "DRVR.8 Live Videos",
  description: "Live performance videos from DRVR.8, an R.E.M. tribute band.",
};

const featuredVideo = {
  title: "Full Set — The Central Saloon",
  location: "Seattle, WA",
  embedUrl: "https://www.youtube.com/embed/7euWw0VrBzo",
};

const videos = [
  {
    title: "Fall on Me",
    location: "The Skylark · Seattle, WA",
    embedUrl: "https://www.youtube.com/embed/0gUU8VVMUJQ",
  },
  {
    title: "It's the End of the World as We Know It",
    location: "The Skylark · Seattle, WA",
    embedUrl: "https://www.youtube.com/embed/IEdqrmrAX-E",
  },
  {
    title: "Gardening at Night",
    location: "The Skylark · Seattle, WA",
    embedUrl: "https://www.youtube.com/embed/_jyvCezyzSE",
  },
];

function VideoEmbed({
  title,
  location,
  embedUrl,
  featured = false,
  portrait = false,
}: {
  title: string;
  location: string;
  embedUrl: string;
  featured?: boolean;
  portrait?: boolean;
}) {
  return (
    <section className={featured ? "space-y-4" : "space-y-3"}>
      <div className="text-center">
        <h2
          className={
            featured
              ? "text-2xl font-semibold tracking-tight text-[#f3ebdd]"
              : "text-xl font-semibold tracking-tight text-[#f3ebdd]"
          }
        >
          {title}
        </h2>
        <p className="mt-1 text-base leading-relaxed text-[#c6b5a6]">
          {location}
        </p>
      </div>
      <div
        className={portrait
          ? "mx-auto aspect-[9/16] w-full max-w-[216px] overflow-hidden bg-[#24211f]"
          : "aspect-video w-full overflow-hidden bg-[#24211f]"}
      >
        <iframe
          src={embedUrl}
          title={title}
          className="h-full w-full"
          allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
          allowFullScreen
        />
      </div>
    </section>
  );
}

export default function Drvr8VideosPage() {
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
              aria-current="page"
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
          <h1 className="mt-10 text-4xl font-semibold tracking-tight text-[#f3ebdd]">
            DRVR.8 Live
          </h1>
        </header>

        <div className="mt-10 space-y-12">
          <div className="space-y-10">
            <section className="space-y-3">
              <div className="text-center">
                <h2 className="text-xl font-semibold tracking-tight text-[#f3ebdd]">
                  Orange Crush
                </h2>
                <p className="mt-1 text-base leading-relaxed text-[#c6b5a6]">
                  Bar Two Eleven · Bellingham, WA · November 14, 2026
                </p>
              </div>
              <video
                controls
                playsInline
                preload="metadata"
                aria-label="DRVR.8 performing Orange Crush at Bar Two Eleven"
                className="mx-auto h-auto w-full max-w-[300px] bg-black"
              >
                <source src="/drvr8/orange-crush-bar-two-eleven.mp4" type="video/mp4" />
                <a href="/drvr8/orange-crush-bar-two-eleven.mp4">Watch Orange Crush</a>
              </video>
            </section>
            <VideoEmbed
              title="Pretty Persuasion"
              location="Slim’s Last Chance · Seattle, WA · September 4, 2026"
              embedUrl="https://www.youtube.com/embed/_a4suadxWHo"
              portrait
            />
            <VideoEmbed
              title="Gardening at Night"
              location="Slim’s Last Chance · Seattle, WA · September 4, 2026"
              embedUrl="https://www.youtube.com/embed/USuS5M94tTc"
              portrait
            />
            {videos.map((video) => (
              <VideoEmbed
                key={video.embedUrl}
                title={video.title}
                location={video.location}
                embedUrl={video.embedUrl}
              />
            ))}
          </div>
          <VideoEmbed
            title={featuredVideo.title}
            location={featuredVideo.location}
            embedUrl={featuredVideo.embedUrl}
            featured
          />
        </div>
      </div>
    </main>
  );
}
