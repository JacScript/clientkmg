import React, { useState } from "react";
import { IoMdHeart, IoMdHeartEmpty, IoMdStar, IoMdPin } from "react-icons/io";
import { FaWhatsapp } from "react-icons/fa";
import Link from "../../LinkComponent";

const FeatureCard = ({ data }) => {
  const [liked, setLiked] = useState(false);

  const title = data?.title || "Featured tour";
  const rating = Math.min(5, Math.max(0, Number(data?.rate ?? 5)));
  const filledStars = Math.round(rating);

  return (
    <article className="group relative h-[26rem] w-full overflow-hidden rounded-3xl bg-slate-200 shadow-[0_15px_40px_-20px_rgba(0,0,64,0.45)] ring-1 ring-black/5 transition-all duration-500 hover:-translate-y-1.5 hover:shadow-[0_30px_60px_-20px_rgba(0,0,64,0.55)] sm:h-[28rem]">
      {/* Photo */}
      {data?.url && (
        <img
          src={data.url}
          alt={title}
          loading="lazy"
          decoding="async"
          draggable={false}
          className="absolute inset-0 h-full w-full object-cover transition-transform duration-[1.2s] ease-out group-hover:scale-110"
        />
      )}

      {/* Readability gradients */}
      <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#000030]/90 via-[#000030]/20 to-transparent" />
      <div className="pointer-events-none absolute inset-x-0 top-0 h-24 bg-gradient-to-b from-black/30 to-transparent" />

      {/* Top row */}
      <div className="absolute inset-x-0 top-0 flex items-center justify-between p-4 sm:p-5">
        <span className="rounded-full bg-white/90 px-3 py-1 text-[11px] font-bold uppercase tracking-[0.14em] text-[#000080] shadow-sm backdrop-blur-md">
          {data?.badge || "Featured"}
        </span>

        <button
          type="button"
          onClick={() => setLiked((v) => !v)}
          aria-pressed={liked}
          aria-label={liked ? `Remove ${title} from favourites` : `Save ${title} to favourites`}
          className={`flex h-10 w-10 items-center justify-center rounded-full backdrop-blur-md transition-all duration-300 active:scale-90 ${
            liked ? "bg-white text-red-500" : "bg-white/20 text-white hover:bg-white/35"
          }`}
        >
          {liked ? <IoMdHeart className="text-xl" /> : <IoMdHeartEmpty className="text-xl" />}
        </button>
      </div>

      {/* Bottom content: always visible (no hover needed on phones) */}
      <div className="absolute inset-x-0 bottom-0 p-5 text-white sm:p-6">
        {data?.location && (
          <p className="mb-1.5 flex items-center gap-1 text-xs font-medium text-white/75">
            <IoMdPin /> {data.location}
          </p>
        )}

        <h3 className="text-xl font-bold leading-snug sm:text-2xl">{title}</h3>

        <div className="mt-2 flex items-center gap-2">
          <div className="flex" aria-label={`Rated ${rating.toFixed(1)} out of 5`}>
            {Array.from({ length: 5 }, (_, i) => (
              <IoMdStar
                key={i}
                aria-hidden="true"
                className={`text-base ${i < filledStars ? "text-yellow-400" : "text-white/30"}`}
              />
            ))}
          </div>
          <span className="text-sm font-semibold text-white/90">{rating.toFixed(1)}</span>
        </div>

        {/* Divider grows on hover */}
        <div className="my-4 h-px w-10 bg-white/40 transition-all duration-500 group-hover:w-full" />

        <Link
          message={`Hello, I would like to inquire about the "${title}" tour.`}
          isWhatsApp={true}
          className="flex w-full items-center justify-center gap-2 rounded-full bg-white py-3 text-sm font-bold text-[#000080] shadow-lg transition-all duration-300 hover:bg-[#000080] hover:text-white"
        >
          <FaWhatsapp className="text-lg" />
          Book Now
        </Link>
      </div>
    </article>
  );
};

export default FeatureCard;