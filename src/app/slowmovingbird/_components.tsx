import Image from "next/image";
import { Fragment } from "react";

const musicLinks = [
  { label: "Apple Music", href: "https://music.apple.com/us/album/once-in-a-daydream/1542117499" },
  { label: "Spotify", href: "https://open.spotify.com/artist/1kcw9lACARZIdln9Dx2YDz" },
  { label: "YouTube", href: "https://www.youtube.com/channel/UCAgDOpo7J8Ji5A2En1Jsu_w" },
];

export function SlowMovingBirdMusicLinks({ inline = false }: { inline?: boolean }) {
  return musicLinks.map(({ label, href }, index) => (
    <Fragment key={href}>
      {index > 0 && (inline ? ", " : <span className="mx-2 text-neutral-300">·</span>)}
      <a href={href} className="text-[#087f8c] underline underline-offset-4 hover:text-[#a32987]">
        {label}
      </a>
    </Fragment>
  ));
}

type ActivePage = "home" | "shows" | "videos" | "photos" | "songs" | "contact";

const navItems = [
  { label: "Home", href: "/slowmovingbird", page: "home" },
  { label: "Shows", href: "/slowmovingbird/shows", page: "shows" },
  { label: "Videos", href: "/slowmovingbird/videos", page: "videos" },
  { label: "Photos", href: "/slowmovingbird/photos", page: "photos" },
  { label: "Songs", href: "/slowmovingbird/songs", page: "songs" },
  { label: "Contact", href: "/slowmovingbird/contact", page: "contact" },
];

export function SlowMovingBirdHeader({ activePage }: { activePage: ActivePage }) {
  return (
    <header id="home" className="text-center">
      <Image
        src="/slowmovingbird/smb-seattle-black-logo.png"
        alt="Slow Moving Bird"
        width={1254}
        height={1254}
        priority
        className="mx-auto h-auto w-full max-w-[140px] sm:max-w-[180px]"
      />
      <nav
        aria-label="Slow Moving Bird"
        className="mt-4 text-sm text-neutral-500"
      >
        {navItems.map((item, index) => (
          <span key={item.href}>
            <a
              href={item.href}
              aria-current={item.page === activePage ? "page" : undefined}
              className={
                item.page === activePage
                  ? "text-[#087f8c] underline underline-offset-4 hover:text-[#a32987]"
                  : "text-[#087f8c] underline underline-offset-4 hover:text-[#a32987]"
              }
            >
              {item.label}
            </a>
            {index < navItems.length - 1 ? (
              <span className="mx-2 text-neutral-300">·</span>
            ) : null}
          </span>
        ))}
      </nav>
    </header>
  );
}

export function SlowMovingBirdShell({
  activePage,
  children,
}: {
  activePage: ActivePage;
  children: React.ReactNode;
}) {
  return (
    <main className="min-h-screen bg-white text-neutral-900">
      <div className="mx-auto max-w-2xl px-6 py-8 sm:py-10">
        <SlowMovingBirdHeader activePage={activePage} />
        {children}
      </div>
    </main>
  );
}
