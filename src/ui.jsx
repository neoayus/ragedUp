import { createContext, useContext, useState } from "react";
import { Link } from "react-router-dom";
import { motion, AnimatePresence } from "framer-motion";
import { clsx } from "clsx";
import { twMerge } from "tailwind-merge";
import {
  Play,
  X,
  Youtube,
  Instagram,
  Music,
  Music2,
  AudioLines,
  BookOpen,
  Link2,
} from "lucide-react";
import { art, links } from "./data/content";
export const cn = (...a) => twMerge(clsx(a));
export const Player = createContext(() => {});
export function Tracks({ release }) {
  const play = useContext(Player);
  if (!release.tracks.length)
    return <p className="text-white/60">Tracklist coming soon.</p>;
  return (
    <ol>
      {release.tracks.map((t, i) => (
        <motion.li
          key={t.title}
          initial={{ opacity: 0, x: -12 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ delay: i * 0.06 }}
          className="flex items-center gap-4 border-b border-white/20 py-3"
        >
          <span className="w-6 font-d">{i + 1}</span>{" "}
          <span className="flex-1">
            {t.title} {t.feat?.length > 0 && ` (feat. ${t.feat})`}{" "}
            {t.note && (
              <small className="block text-white/60">{t.note}</small>
            )}
          </span>
          <span>{t.duration}</span>
          {t.audio && (
            <button
              aria-label={`Play ${t.title}`}
              onClick={() => play({ ...t, cover: release.cover })}
            >
              <Play size={18} />
            </button>
          )}
        </motion.li>
      ))}
    </ol>
  );
}
export function VinylRelease({ release: r, expanded = false }) {
  const [open, setOpen] = useState(expanded),
    [hover, setHover] = useState(false);
  const out = open || hover;
  return (
    <article>
      <button
        className="relative block w-[68%] aspect-square text-left"
        aria-expanded={open}
        aria-label={`${open ? "Close" : "Open"} ${r.title}`}
        onClick={() => setOpen(!open)}
        onPointerEnter={(e) => e.pointerType === "mouse" && setHover(true)}
        onPointerLeave={() => setHover(false)}
      >
        <motion.div
          className="absolute inset-[2%]"
          animate={{
            x: open ? "46%" : out ? "34%" : "0%",
            rotate: out ? 100 : 0,
          }}
          transition={{ type: "spring", stiffness: 70, damping: 15 }}
        >
          <div className={cn("disc relative h-full", open && "spin")}>
            <img src={art(r.cover)} alt="" loading="lazy" />
          </div>
        </motion.div>
        <img
          src={art(r.cover)}
          alt={`${r.title} artwork`}
          loading="lazy"
          className={cn(
            "relative h-full w-full object-cover shadow-2xl",
            r.cover === "mark" && "bg-red p-8 object-contain",
          )}
        />
      </button>
      <h3 className="mt-5 text-4xl">
        <Link to={`/release/${r.slug}`}>{r.title}</Link>
      </h3>
      <p className="text-white/60">
        {r.type}
        {r.year ? `, ${r.year}` : ""}. {r.status}.
      </p>
      <AnimatePresence>
        {open && !expanded && (
          <motion.div
            initial={{ height: 0 }}
            animate={{ height: "auto" }}
            exit={{ height: 0 }}
            className="overflow-hidden"
          >
            <p className="py-3">Rage{r.credits && `. ${r.credits}`}</p>
            <Tracks release={r} />
            <Link
              className="inline-block mt-4 underline"
              to={`/release/${r.slug}`}
            >
              Enter this release
            </Link>
          </motion.div>
        )}
      </AnimatePresence>
    </article>
  );
}
const XLogo = ({ size = 24 }) => (
  <svg
    width={size}
    height={size}
    viewBox="0 0 24 24"
    fill="currentColor"
    aria-hidden="true"
  >
    <path d="M18.2 2h3.3l-7.2 8.3L23 22h-6.8l-5-6.6L5.300 22H2l7.800-8.800L1.500 2h6.900l4.700 6.200L18.200 2Zm-1.200 18h1.800L7.200 3.900H5.200L17 20Z" />
  </svg>
);
const icons = {
  youtube: Youtube,
  instagram: Instagram,
  x: XLogo,
  spotify: AudioLines,
  appleMusic: Music,
  deezer: Music2,
  genius: BookOpen,
};
export const PlatformIcon = ({ id, size = 22 }) => {
  const I = icons[id] || Link2;
  return <I size={size} aria-hidden="true" />;
};
export const platformNames = {
  spotify: "Spotify",
  appleMusic: "Apple Music",
  youtube: "YouTube",
  deezer: "Deezer",
};
export const Socials = () => (
  <ul className="flex flex-wrap gap-3">
    {links
      .filter((l) => l.url)
      .map((l) => (
        <li key={l.id}>
          <a
            href={l.url}
            target="_blank"
            rel="noreferrer"
            aria-label={`${l.label} (${l.handle})`}
            title={l.label}
            className="grid h-11 w-11 place-items-center rounded-full border border-white/40 transition hover:bg-white hover:text-ink"
          >
            <PlatformIcon id={l.id} />
          </a>
        </li>
      ))}
  </ul>
);
export function Lightbox({ item, close }) {
  return (
    <AnimatePresence>
      {item && (
        <motion.div
          role="dialog"
          aria-modal="true"
          aria-label={item[1]}
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={close}
          onKeyDown={(e) => e.key === "Escape" && close()}
          className="fixed inset-0 z-50 grid place-items-center bg-black/95 p-6"
        >
          <button
            autoFocus
            aria-label="Close"
            className="absolute right-5 top-5"
          >
            <X />
          </button>
          <img src={art(item[0])} alt={item[1]} className="max-h-[85vh]" />
        </motion.div>
      )}
    </AnimatePresence>
  );
}
