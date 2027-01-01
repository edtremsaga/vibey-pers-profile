import Image from "next/image";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "DRVR.8 Booking & Contact",
  description: "Book DRVR.8, a Seattle-based R.E.M. tribute band offering 60-minute sets from Portland to Bellingham. Live video, promotional photos, logos, and booking contact.",
};

export default function Drvr8ContactPage() {
  return (
    <main className="min-h-screen bg-[#171615] text-[#f3ebdd]">
      <div className="mx-auto max-w-2xl px-6 py-8 sm:py-10">
        <header className="mt-2 text-center sm:mt-4">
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
            >
              Songs
            </a>
            <span className="mx-1 text-[#a39080]">·</span>
            <a
              href="/drvr8/contact"
              className="text-[#f28a4b] aria-[current=page]:font-semibold underline underline-offset-4 hover:text-[#ffc39b]"
              aria-current="page"
            >
              Contact
            </a>
          </nav>
        </header>

        <section className="mx-auto mt-10 w-full max-w-xl text-center">
          <h1 className="text-4xl font-semibold tracking-tight text-[#f3ebdd]">
            Booking &amp; Contact
          </h1>
          <p className="mt-6 text-lg leading-relaxed text-[#ded0c2]">
            DRVR.8 is a Seattle-based, four-piece R.E.M. tribute band celebrating
            the raw energy of their early I.R.S. years.
          </p>
          <div className="mt-5 flex flex-wrap justify-center gap-x-6 gap-y-3 text-base">
            <a
              href="#booking"
              className="text-[#f28a4b] aria-[current=page]:font-semibold underline underline-offset-4 hover:text-[#ffc39b]"
            >
              Booking contact
            </a>
          </div>
          <Image
            src="/drvr8/last-chance-saloon-2026-09-04.png"
            alt="All four members of DRVR.8 performing at Slim’s Last Chance Saloon in Seattle."
            width={1404}
            height={1120}
            sizes="(max-width: 624px) calc(100vw - 48px), 576px"
            priority
            className="mt-8 h-auto w-full"
          />

          <section className="mt-10" aria-labelledby="live-video">
            <h2 id="live-video" className="text-2xl font-semibold tracking-tight text-[#f3ebdd]">
              DRVR.8 Promotional Video
            </h2>
            <p className="mt-2 text-base text-[#d5c5b7]">Performance footage from DRVR.8’s inaugural gig at the historic Central Saloon · Seattle, WA</p>
            <video
              controls
              playsInline
              preload="metadata"
              aria-label="DRVR.8 Central Saloon performance promo"
              className="mx-auto mt-5 h-auto w-full max-w-[300px] bg-black"
            >
              <source src="/drvr8/central-saloon-the-one-i-love-promo.mp4" type="video/mp4" />
              <a href="/drvr8/central-saloon-the-one-i-love-promo.mp4">Watch the Central Saloon promo video</a>
            </video>
          </section>

          <section className="mt-10 border-y border-[#51463e] py-8" aria-labelledby="booking">
            <h2 id="booking" className="text-2xl font-semibold tracking-tight text-[#f3ebdd]">
              Book DRVR.8
            </h2>
            <p className="mt-4 text-base leading-relaxed text-[#ded0c2]">
              Available for 60-minute sets at venues from Portland through Seattle
              to Bellingham. Opening slots and co-bills welcome.
            </p>
            <p className="mt-5 text-base leading-relaxed text-[#ded0c2]">
              For booking and promoter inquiries, contact Ed Tremblay:
            </p>
            <a
              href="mailto:edtrem@outlook.com"
              className="mt-2 inline-block text-xl text-[#f28a4b] aria-[current=page]:font-semibold underline underline-offset-4 hover:text-[#ffc39b]"
            >
              edtrem@outlook.com
            </a>
            <p className="mt-4 text-base leading-relaxed text-[#d5c5b7]">
              Please include the venue, city, proposed date, set length, and any
              production details.
            </p>
          </section>

          <section className="mt-10" aria-labelledby="promo-materials">
            <h2 id="promo-materials" className="text-2xl font-semibold tracking-tight text-[#f3ebdd]">
              Promotional materials
            </h2>
            <ul className="mt-4 space-y-3 text-base">
              <li>
                <a href="https://photos.google.com/share/AF1QipPsMkXC1ZR9UNbB74Yvg8hHriS9ptY_ckqRareLH32TxRivUGXWeuf4GrfdaS7LYg/photo/AF1QipPvWdgDgs_kD3ekMyUr88uE5Rp-flGek44SHiqt?key=QVNhaTVPRmxEQmhrNVhjdGhtbTVrSjdSOWxFZThB" className="text-[#f28a4b] aria-[current=page]:font-semibold underline underline-offset-4 hover:text-[#ffc39b]">
                  Download band group photo
                </a>
              </li>
              <li>
                <a href="/drvr8/last-chance-saloon-2026-09-04.png" download="DRVR8-band-photo.png" className="text-[#f28a4b] aria-[current=page]:font-semibold underline underline-offset-4 hover:text-[#ffc39b]">
                  Download band concert photo
                </a>
              </li>
              <li>
                <a href="/drvr8/drvr8-logo.png" download="DRVR8-train-logo.png" className="text-[#f28a4b] aria-[current=page]:font-semibold underline underline-offset-4 hover:text-[#ffc39b]">
                  Download DRVR.8 black and white train logo
                </a>
              </li>
              <li>
                <a href="/drvr8/drvr8-train-banner-logo.png" download="DRVR8-banner-logo.png" className="text-[#f28a4b] aria-[current=page]:font-semibold underline underline-offset-4 hover:text-[#ffc39b]">
                  Download DRVR.8 train banner logo
                </a>
              </li>
            </ul>
            <p className="mt-8 text-base text-[#ded0c2]">Follow DRVR.8 on social media</p>
            <p className="mt-2 text-base">
              <a href="https://www.facebook.com/profile.php?id=61573335818180" className="text-[#f28a4b] aria-[current=page]:font-semibold underline underline-offset-4 hover:text-[#ffc39b]">Facebook</a>
              <span className="mx-2 text-[#a39080]">·</span>
              <a href="https://www.instagram.com/drvr8.8/" className="text-[#f28a4b] aria-[current=page]:font-semibold underline underline-offset-4 hover:text-[#ffc39b]">Instagram</a>
            </p>
          </section>
        </section>
      </div>
    </main>
  );
}
