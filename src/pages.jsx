import { motion } from "framer-motion";
import { useEffect, useRef, useState } from "react";
import { Link, useParams } from "react-router-dom";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import {
  releases,
  shows,
  vault,
  videos,
  visuals,
  art,
  info,
  links,
} from "./data/content";
import {
  VinylRelease,
  Tracks,
  Lightbox,
  Socials,
  PlatformIcon,
  platformNames,
  cn,
} from "./ui";
gsap.registerPlugin(ScrollTrigger);
const Title = ({ children }) => <h1 className="big mb-10">{children}</h1>;
const Grid = ({ items }) => (
  <div className="grid gap-x-10 gap-y-20 md:grid-cols-2 xl:grid-cols-3">
    {items.map((r) => (
      <VinylRelease key={r.slug} release={r} />
    ))}
  </div>
);
export function Home() {
  const root = useRef();
  useEffect(() => {
    const mm = gsap.matchMedia(root);
    mm.add("(prefers-reduced-motion: no-preference)", () => {
      gsap.from(".in", {
        yPercent: 25,
        opacity: 0,
        stagger: 0.15,
        duration: 1,
        ease: "power4.out",
      });
    });
    mm.add(
      "(min-width:768px) and (prefers-reduced-motion: no-preference)",
      () => {
        gsap.to(".hero-face", {
          scale: 1.18,
          yPercent: 8,
          scrollTrigger: {
            trigger: ".hero",
            start: "top top",
            end: "bottom top",
            scrub: true,
          },
        });
        const t = root.current.querySelector(".track");
        gsap.to(t, {
          x: () => -(t.scrollWidth - innerWidth),
          ease: "none",
          scrollTrigger: {
            trigger: ".reel",
            pin: true,
            scrub: true,
            end: () => "+=" + (t.scrollWidth - innerWidth),
            invalidateOnRefresh: true,
          },
        });
      },
    );
    return () => mm.revert();
  }, []);
  return (
    <div ref={root}>
      <section className="hero relative flex h-[100svh] min-h-[32rem] flex-col gap-3 overflow-hidden bg-red pt-24 md:block md:pt-0">
        <img
          src={art("logo")}
          alt="Rage"
          className="in mx-auto w-[92%] md:absolute md:top-[16%] md:left-[3%] md:w-[94%]"
        />
        <img
          src={art("face")}
          alt="Illustrated profile of Rage"
          className="hero-face order-3 min-h-0 w-full flex-1 object-contain object-bottom md:absolute md:bottom-0 md:right-[18%] md:h-[68%] md:w-auto"
        />
        <h1 className="in order-2 px-5 text-4xl md:absolute md:bottom-6 md:left-12 md:max-w-[8ch] md:px-0 md:text-7xl md:drop-shadow-lg">
          KUMAON CULTURE CAPITAL!
        </h1>
      </section>
      <section className="pad grid items-center gap-10 md:grid-cols-[1.2fr_1fr]">
        <h2 className="big">MYAAR ALMAAD!</h2>
        <p className="max-w-md text-xl">
          RAGE is all you gotta know for know.
          <br />
          <Link className="underline" to="/about">
            JUSS PLAYING..
          </Link>
        </p>
      </section>
      <section className="pad bg-[#f5f5f5] text-ink">
        <h2 className="big mb-10">Latest: Thass</h2>
        <div className="max-w-xl [&_p]:!text-black/60">
          <VinylRelease release={releases.find((r) => r.slug === "thass")} />
        </div>
      </section>
      <section
        className="reel overflow-x-auto md:overflow-hidden py-16 md:h-screen md:flex md:flex-col md:justify-center"
        aria-label="Discography preview"
      >
        <div className="track flex w-max gap-6 px-5 md:px-12">
          <h2 className="big self-center mr-8">
            The
            <br />
            records
          </h2>
          {releases.map((r) => (
            <Link
              key={r.slug}
              to={`/release/${r.slug}`}
              className="w-[75vw] md:w-[55vh]"
            >
              <img
                src={art(r.cover)}
                alt=""
                loading="lazy"
                className={cn(
                  "aspect-square w-full object-cover",
                  r.cover === "mark" && "bg-red p-10 object-contain",
                )}
              />
              <h3 className="text-4xl mt-3">{r.title}</h3>
            </Link>
          ))}
        </div>
      </section>
      <section className="pad grid gap-10 md:grid-cols-2 bg-[#f1dfae] text-red">
        <img
          src={art("capital")}
          alt="Kumaon Capital artwork"
          loading="lazy"
          className="w-full max-w-md -rotate-2"
        />
        <div className="self-center">
          <h2 className="big">Walk the gallery</h2>
          <Link to="/visuals" className="underline text-2xl">
            See all artwork
          </Link>
        </div>
      </section>
      <section className="pad grid gap-10 md:grid-cols-2">
        <div>
          <h2 className="big">Live</h2>
          <p className="text-xl my-4">
            Feel This Rage, Neelansh Restro Pub & Bar, 26 December 2026.
          </p>
          <Link className="underline" to="/live">
            See performances
          </Link>
        </div>
        <img
          src={art("show")}
          alt="Feel This Rage poster"
          loading="lazy"
          className="max-w-sm w-full"
        />
      </section>
    </div>
  );
}
export const Discography = () => (
  <div className="pad pt-28">
    <Title>Discography</Title>
    <Grid items={releases} />
  </div>
);
export function Release() {
  const r = releases.find((x) => x.slug === useParams().slug);
  if (!r) return <NotFound />;
  return (
    <div
      className="pad pt-28 min-h-screen overflow-x-clip"
      style={{ background: `linear-gradient(${r.color} 55%,#080808)` }}
    >
      <Title>{r.title}</Title>
      <div
        className={cn(
          "grid gap-12 lg:grid-cols-2",
          r.type === "Mixtape" && "lg:[&>*:first-child]:order-2",
        )}
      >
        <VinylRelease key={r.slug} release={r} expanded />
        <div>
          <p className="text-xl mb-3">{r.about}</p>
          <p className="mb-6">{r.credits}</p>
          <Tracks release={r} />
          <ul className="mt-6 flex flex-wrap gap-3">
            {Object.entries(r.links || {})
              .filter(([, url]) => url)
              .map(([id, url]) => (
                <li key={id}>
                  <a
                    href={url}
                    target="_blank"
                    rel="noreferrer"
                    className="flex items-center gap-2 border border-white/40 px-4 py-2 hover:bg-white hover:text-ink"
                  >
                    <PlatformIcon id={id} size={18} />
                    {platformNames[id] || id}
                  </a>
                </li>
              ))}
          </ul>
        </div>
      </div>
      <h2 className="text-4xl mt-20 mb-5">More from Rage</h2>
      <ul className="flex flex-wrap gap-5">
        {releases
          .filter((x) => x !== r)
          .map((x) => (
            <li key={x.slug}>
              <Link className="underline" to={`/release/${x.slug}`}>
                {x.title}
              </Link>
            </li>
          ))}
      </ul>
    </div>
  );
}
export function Archive() {
  const [f, setF] = useState("All"),
    [q, setQ] = useState("");
  const rows = releases
    .flatMap((r) => (r.tracks || []).map((t) => ({ ...t, r })))
    .filter(
      (t) =>
        (f === "All" || t.r.type === f) &&
        t.title.toLowerCase().includes(q.toLowerCase()),
    );
  return (
    <div className="pad pt-28 min-h-screen">
      <Title>Music archive</Title>
      <input
        value={q}
        onChange={(e) => setQ(e.target.value)}
        placeholder="Search tracks"
        aria-label="Search tracks"
        className="w-full max-w-md border-b-2 border-red bg-transparent py-2"
      />
      <div className="my-5 flex flex-wrap gap-3">
        {["All", ...new Set(releases.map((r) => r.type))].map((x) => (
          <button
            key={x}
            aria-pressed={f === x}
            onClick={() => setF(x)}
            className={cn(
              "border border-white/30 px-4 py-2",
              f === x && "bg-red",
            )}
          >
            {x}
          </button>
        ))}
      </div>
      <ul>
        {rows.map((t) => (
          <li key={t.r.slug + t.title} className="border-b border-white/15">
            <Link
              to={`/release/${t.r.slug}`}
              className="flex flex-wrap justify-between gap-2 py-4 hover:bg-red"
            >
              <h2 className="text-3xl md:text-6xl">{t.title}</h2>
              <span className="self-end text-white/60">
                {t.r.title}, {t.note || t.r.status}
              </span>
            </Link>
          </li>
        ))}
      </ul>
      {!rows.length && <p>No tracks match. Try another search or filter.</p>}
    </div>
  );
}
export function Vault() {
  const items = vault.filter((v) => v.visibility === "public");
  return (
    <div className="pad pt-28 min-h-screen bg-black font-mono">
      <Title>The vault</Title>
      {items.length ? (
        items.map((v) => (
          <div key={v.id} className="border-t border-red py-5">
            <p className="text-red">
              {v.id}, {v.category}
            </p>
            <h2 className="text-3xl">{v.title}</h2>
            {v.audio && <audio controls src={v.audio} />}
          </div>
        ))
      ) : (
        <p className="border-l-4 border-red pl-5 max-w-md">
          The vault is sealed. No unreleased material has been made public yet.
        </p>
      )}
    </div>
  );
}
export function Visuals() {
  const [item, setItem] = useState(null);
  return (
    <div className="pad pt-28">
      <Title>Visuals</Title>
      <div className="columns-1 md:columns-3 gap-6">
        {visuals.map((v, i) => (
          <figure
            key={v[0]}
            className={cn(
              "mb-10 break-inside-avoid",
              i === 0 && "[column-span:all]",
            )}
          >
            <button
              onClick={() => setItem(v)}
              className="block w-full overflow-hidden"
            >
              <img
                src={art(v[0])}
                alt={v[1]}
                loading="lazy"
                className="w-full transition duration-700 hover:scale-105"
              />
            </button>
            <figcaption className="mt-2 text-white/60">{v[1]}</figcaption>
          </figure>
        ))}
      </div>
      <Lightbox item={item} close={() => setItem(null)} />
    </div>
  );
}
export const Videos = () => (
  <div className="pad pt-28 min-h-screen">
    <Title>Videos</Title>
    {videos.length ? (
      <div className="grid md:grid-cols-2 gap-6">
        {videos.map((v) => (
          <iframe
            key={v.youtubeId}
            title={v.title}
            loading="lazy"
            allowFullScreen
            className="w-full aspect-video"
            src={`https://www.youtube-nocookie.com/embed/${v.youtubeId}`}
          />
        ))}
      </div>
    ) : (
      <>
        <p className="mb-6">
          Video links haven’t been added yet. Find Rage on YouTube as Full of
          Rage.
        </p>
        <Socials />
      </>
    )}
  </div>
);
export const Live = () => {
  const today = new Date().toLocaleDateString("en-CA");
  return (
    <div className="pad pt-28">
      <Title>Live</Title>
      {shows.map((s) => (
        <article
          key={s.venue}
          className="grid gap-8 border-t border-white/20 py-10 md:grid-cols-2"
        >
          <div>
            <p className="text-red">
              {s.date >= today ? "Upcoming" : "Past show"}
            </p>
            <h2 className="text-5xl">{s.title}</h2>
            <p className="text-xl mt-3">{s.venue}</p>
            <p>
              {s.date &&
                new Date(s.date + "T12:00").toLocaleDateString("en-IN", {
                  dateStyle: "long",
                })}{" "}
              {s.note}
            </p>
          </div>
          {s.poster && (
            <img
              src={art(s.poster)}
              alt={`${s.title} poster`}
              className="max-w-sm w-full"
            />
          )}
        </article>
      ))}
    </div>
  );
};
export const About = () => (
  <div className="pt-28">
    <div className="pad !pt-0">
      <Title>Rage</Title>
      <div className="grid md:grid-cols-2 gap-10 items-end">
        <div className="text-xl space-y-4 max-w-lg">
          <p>
            Rage, also known as Full of Rage, is a Day Zero architect of the Pahadi hip-hop movement, pushing the boundaries of regional rap through experimental production, uncompromising lyricism and an ever-evolving sound.
          </p>
          <p>
            His debut album, Gau Chu Kumaon (गौं छु कुमाऊँ), was a statement of where he comes from and what he stands for. With The Glue, an ongoing mixtape project, he's been exploring another side of his sound, with a few records already out in the world.
          </p>
          <p>
            Now stepping into a new chapter as Mr. Kumao, Rage is gearing up for his sophomore album of the same name. More than just another project, Mr. Kumao is an extension of his identity, his roots and the culture he carries with him.
          </p>
          <p>
           The album's first glimpse has already arrived with Saras, an early release from the project. 
          </p>
          <Socials />
        </div>
        <img
          src={art("character")}
          alt="Rage sitting, in a red hoodie"
          className="w-full"
        />
      </div>
    </div>
    <section className="pad bg-red">
      <h2 className="big mb-8">Catalog so far</h2>
      <ol className="border-l-4 border-white">
        {info.timeline.map((r) => (
          <li key={r.title} className="pl-6 py-4">
            <h3 className="text-4xl md:text-7xl">{r.title}</h3>
            <p>
              {[r.from && `From ${r.from}`, r.year].filter(Boolean).join(", ")}
            </p>
          </li>
        ))}
      </ol>
    </section>
  </div>
);
export const NotFound = () => (
  <div className="pad pt-28 min-h-screen">
    <Title>Lost file</Title>
    <Link className="underline" to="/">
      Go home
    </Link>
  </div>
);
const list = {
  show: { transition: { staggerChildren: 0.08, delayChildren: 0.15 } },
};
const row = {
  hidden: { opacity: 0, y: 28, rotateX: -70 },
  show: {
    opacity: 1,
    y: 0,
    rotateX: 0,
    transition: { type: "spring", stiffness: 120, damping: 16 },
  },
};
export const Links = () => (
  <div className="min-h-screen bg-red px-5 pt-28 pb-16">
    <div className="mx-auto max-w-md text-center">
      <motion.img
        src={art("face")}
        alt=""
        className="mx-auto h-28 w-28 rounded-full bg-ink object-cover object-top"
        initial={{ scale: 0, rotate: -120 }}
        animate={{ scale: 1, rotate: 0 }}
        transition={{ type: "spring", stiffness: 90 }}
      />
      <h1 className="mt-4 text-6xl">Rage</h1>
      <p className="mb-8">Hip hop from Almora, Kumaon</p>
      <motion.ul
        variants={list}
        initial="hidden"
        animate="show"
        className="space-y-3 text-left [perspective:800px]"
      >
        {links
          .filter((l) => l.url)
          .map((l) => (
            <motion.li key={l.id} variants={row} whileTap={{ scale: 0.97 }}>
              <a
                href={l.url}
                target="_blank"
                rel="noreferrer"
                className="group relative flex items-center gap-4 overflow-hidden border-2 border-white p-4"
              >
                <span
                  aria-hidden="true"
                  className="absolute inset-0 origin-left scale-x-0 bg-white transition-transform duration-300 group-hover:scale-x-100 group-focus-visible:scale-x-100"
                />
                <span className="relative flex w-full items-center gap-4 group-hover:text-ink group-focus-visible:text-ink">
                  <PlatformIcon id={l.id} />
                  <span className="font-d text-2xl uppercase">{l.label}</span>
                  <span className="ml-auto text-right text-sm">{l.handle}</span>
                </span>
              </a>
            </motion.li>
          ))}
      </motion.ul>
    </div>
  </div>
);
