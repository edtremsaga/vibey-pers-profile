import Image from "next/image";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "DRVR.8 Shows",
  description:
    "Upcoming DRVR.8 shows in Bellingham, Washington, with Bands Don’t Cry.",
};

export default function Drvr8ShowsPage() {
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
              aria-current="page"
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

        <section className="mx-auto mt-10 w-full max-w-xl">
          <h1 className="text-center text-4xl font-semibold tracking-tight text-[#f3ebdd]">
            Upcoming Shows
          </h1>

          <div className="mt-8 space-y-14">
            <article className="rounded-lg border border-[#51463e] bg-[#24211f] p-5 sm:p-7" aria-labelledby="shakedown-show">
              <div className="grid items-center gap-4 sm:grid-cols-2">
                <Image
                  src="/drvr8/bands-dont-cry-shakedown-january-9-2027.png"
                  alt="Bands Don’t Cry and DRVR.8 concert poster with red roses, shattered glass, and a dark forest. Event details follow below."
                  width={1036}
                  height={1610}
                  sizes="(max-width: 330px) calc(100vw - 90px), (max-width: 639px) 240px, 224px"
                  className="mx-auto h-auto w-full max-w-[240px]"
                />
                <Image
                  src="/drvr8/shakedown-official-january-9-2027.png"
                  alt="Official Shakedown poster for Bands Don’t Cry and DRVR.8, featuring photos of The Cure and R.E.M."
                  width={1250}
                  height={1548}
                  sizes="(max-width: 330px) calc(100vw - 90px), (max-width: 639px) 240px, 224px"
                  className="mx-auto h-auto w-full max-w-[240px]"
                />
              </div>
              <div className="mt-6 text-center">
                <h2
                  id="shakedown-show"
                  className="text-2xl font-semibold tracking-tight text-[#f3ebdd]"
                >
                  DRVR.8 with Bands Don’t Cry
                </h2>
                <dl className="mt-5 space-y-4 text-base leading-relaxed text-[#ded0c2]">
                  <div>
                    <dt className="font-semibold text-[#f3ebdd]">Date and time</dt>
                    <dd>
                      <time dateTime="2027-01-09T20:00:00-08:00">
                        Saturday, January 9, 2027 · Doors 7 PM · Show 8 PM
                      </time>
                    </dd>
                  </div>
                  <div>
                    <dt className="font-semibold text-[#f3ebdd]">Venue</dt>
                    <dd>
                      The Shakedown Music Venue &amp; Bar
                      <br />
                      1212 N State St, Bellingham, WA 98225
                    </dd>
                  </div>
                  <div>
                    <dt className="font-semibold text-[#f3ebdd]">Tickets</dt>
                    <dd>$12 advance · $15 day of show</dd>
                  </div>
                  <div>
                    <dt className="font-semibold text-[#f3ebdd]">Ages</dt>
                    <dd>21 and over</dd>
                  </div>
                </dl>
              </div>
            </article>
          </div>

          <section className="mt-16 border-t border-[#51463e] pt-12" aria-labelledby="past-shows">
            <h2
              id="past-shows"
              className="text-center text-3xl font-semibold tracking-tight text-[#f3ebdd]"
            >
              Past Shows
            </h2>
            <article className="mt-8 rounded-lg border border-[#51463e] bg-[#24211f] p-5 sm:p-7" aria-labelledby="bar-two-eleven-show">
              <Image
                src="/drvr8/bands-dont-cry-bar-two-eleven-november-14-2026.png"
                alt="Bands Don’t Cry and DRVR.8 concert poster with red roses, railroad tracks, and a moonlit forest. Event details follow below."
                width={1036}
                height={1610}
                sizes="(max-width: 288px) calc(100vw - 48px), 240px"
                className="mx-auto h-auto w-full max-w-[240px]"
              />
              <div className="mt-6 text-center">
                <h3
                  id="bar-two-eleven-show"
                  className="text-2xl font-semibold tracking-tight text-[#f3ebdd]"
                >
                  DRVR.8 with Bands Don’t Cry
                </h3>
                <dl className="mt-5 space-y-4 text-base leading-relaxed text-[#ded0c2]">
                  <div>
                    <dt className="font-semibold text-[#f3ebdd]">Date and time</dt>
                    <dd>
                      <time dateTime="2026-11-14T21:00:00-08:00">
                        Saturday, November 14, 2026 · Doors 8 PM · Show 9 PM
                      </time>
                    </dd>
                  </div>
                  <div>
                    <dt className="font-semibold text-[#f3ebdd]">Venue</dt>
                    <dd>Bar Two Eleven · Bellingham, WA</dd>
                  </div>
                  <div>
                    <dt className="font-semibold text-[#f3ebdd]">Tickets</dt>
                    <dd>$10 advance · $15 at the show</dd>
                  </div>
                  <div>
                    <dt className="font-semibold text-[#f3ebdd]">Ages</dt>
                    <dd>21 and over</dd>
                  </div>
                </dl>
              </div>
            </article>

            <ul className="mx-auto mt-7 max-w-md space-y-4 text-center text-base leading-relaxed text-[#ded0c2]">
              <li>
                <span className="font-semibold text-[#f3ebdd]">Central Saloon</span>
                <br />
                Seattle · February 21, 2026
              </li>
              <li>
                <span className="font-semibold text-[#f3ebdd]">The Skylark</span>
                <br />
                Seattle · July 2026
              </li>
              <li>
                <span className="font-semibold text-[#f3ebdd]">Slim’s Last Chance</span>
                <br />
                Seattle · September 4, 2026
              </li>
              <li>
                <article className="rounded-lg border border-[#51463e] bg-[#24211f] p-5 sm:p-7" aria-labelledby="bandmixers-skylark-show">
                  <Image
                    src="/drvr8/bandmixers-skylark-may-29-2026.png"
                    alt="Festival of Friends Bandmixers poster featuring a live photo of DRVR.8 and the band’s train artwork."
                    width={1046}
                    height={1750}
                    sizes="(max-width: 288px) calc(100vw - 48px), 240px"
                    className="mx-auto mt-4 h-auto w-full max-w-[240px]"
                  />
                  <h3 id="bandmixers-skylark-show" className="mt-4 font-semibold text-[#f3ebdd]">
                    DRVR.8 at Bandmixers
                  </h3>
                  <p>The Skylark · West Seattle, WA</p>
                  <p><time dateTime="2026-05-29">Friday, May 29, 2026</time></p>
                </article>
              </li>
            </ul>
          </section>
        </section>
      </div>
    </main>
  );
}
