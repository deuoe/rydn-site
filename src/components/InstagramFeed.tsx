import { motion } from "motion/react"
import { ArrowRight, Copy, Play } from "lucide-react"
import { FaInstagram } from "react-icons/fa"
import { useTranslation } from "../i18n/useTranslation"
import Container from "./Container"
import Heading from "./Heading"
import { INSTAGRAM_POSTS } from "../data/instagram"

const IG_HANDLE = "rydn.ca"
const IG_URL = "https://instagram.com/rydn.ca"

export default function InstagramFeed() {
  const { t } = useTranslation()

  return (
    <section className="py-20 bg-gradient-to-br from-rose-50 via-white to-violet-50 dark:from-rydn-navy-deep dark:via-rydn-navy dark:to-rydn-navy-deep">
      <Container>
        <Heading eyebrow={t("instagram.eyebrow")} text={t("instagram.title")} />
        <p className="mt-6 text-center text-slate-600 dark:text-slate-400 max-w-2xl mx-auto leading-relaxed text-base md:text-lg">
          {t("instagram.subtitle")}
        </p>

        {/* Handle / follow strip */}
        <div className="mt-8 flex flex-col sm:flex-row items-center justify-center gap-3">
          <a
            href={IG_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 rounded-full bg-white border border-slate-200 px-5 py-2.5 text-sm font-semibold text-slate-700 hover:bg-slate-50 hover:border-pink-300 transition shadow-sm dark:bg-white/10 dark:border-white/20 dark:text-white dark:hover:bg-white/15"
          >
            <FaInstagram className="h-4 w-4 text-pink-600" />
            @{IG_HANDLE}
          </a>
        </div>

        {/* Real posts from @rydn.ca, images stored locally in src/assets/images/instagram/ */}
        <div className="mt-10 grid grid-cols-2 md:grid-cols-3 gap-3 md:gap-4">
          {INSTAGRAM_POSTS.map((post, i) => (
            <motion.a
              key={post.id}
              href={post.permalink}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={post.title}
              initial={{ opacity: 0, scale: 0.95 }}
              whileInView={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.4, delay: i * 0.05 }}
              viewport={{ once: true }}
              whileHover={{ y: -4 }}
              className="group relative aspect-square overflow-hidden rounded-2xl shadow-md hover:shadow-2xl transition-shadow"
            >
              <img
                src={post.image}
                alt={post.title}
                loading="lazy"
                className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
              />

              {post.mediaType !== "IMAGE" && (
                <span
                  className="absolute right-3 top-3 flex h-8 w-8 items-center justify-center rounded-full bg-black/50 text-white"
                  aria-hidden
                >
                  {post.mediaType === "VIDEO" ? (
                    <Play size={14} className="ml-0.5" />
                  ) : (
                    <Copy size={14} />
                  )}
                </span>
              )}

              <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/75 via-black/40 to-transparent px-4 pb-4 pt-10">
                <p className="text-sm font-semibold leading-snug text-white line-clamp-2">{post.title}</p>
                <p className="mt-1 inline-flex items-center gap-1 text-[11px] font-semibold text-white/80 group-hover:text-white transition-colors">
                  <FaInstagram className="h-3 w-3" />
                  @{IG_HANDLE}
                </p>
              </div>
            </motion.a>
          ))}
        </div>

        {/* Big follow CTA */}
        <div className="mt-12 flex justify-center">
          <a
            href={IG_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 rounded-full bg-gradient-to-r from-pink-500 via-rose-500 to-violet-600 hover:from-pink-600 hover:to-violet-700 text-white px-8 py-3.5 font-semibold shadow-md hover:shadow-xl transition"
          >
            <FaInstagram className="h-5 w-5" />
            {t("instagram.follow")}
            <ArrowRight size={16} />
          </a>
        </div>
      </Container>
    </section>
  )
}
