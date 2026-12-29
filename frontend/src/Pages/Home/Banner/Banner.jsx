
import { useCallback, useEffect, useRef, useState } from "react";
import useEmblaCarousel from "embla-carousel-react";
import Autoplay from "embla-carousel-autoplay";
import { motion, AnimatePresence } from "framer-motion";
import { FiChevronLeft, FiChevronRight } from "react-icons/fi";

const SLIDES = [
  { id: 1, src: "/banner/01.jpg", alt: "Bachai BD banner 1" },
  { id: 2, src: "/banner/02.jpg", alt: "Bachai BD banner 2" },
  { id: 3, src: "/banner/03.jpg", alt: "Bachai BD banner 3" },
  { id: 4, src: "/banner/04.jpg", alt: "Bachai BD banner 4" },
  { id: 5, src: "/banner/05.jpg", alt: "Bachai BD banner 5" },
  { id: 6, src: "/banner/06.jpg", alt: "Bachai BD banner 6" },
  { id: 7, src: "/banner/07.jpg", alt: "Bachai BD banner 7" },
  { id: 8, src: "/banner/08.jpg", alt: "Bachai BD banner 8" },
];

export default function Banner() {
  const autoplay = useRef(
    Autoplay({
      delay: 3500,
      stopOnInteraction: false,
      stopOnMouseEnter: true,
    })
  );

  const [emblaRef, emblaApi] = useEmblaCarousel(
    {
      loop: true,
      align: "start",
      duration: 35,
    },
    [autoplay.current]
  );

  const [selected, setSelected] = useState(0);

  const scrollPrev = useCallback(() => {
    emblaApi?.scrollPrev();
  }, [emblaApi]);

  const scrollNext = useCallback(() => {
    emblaApi?.scrollNext();
  }, [emblaApi]);

  const scrollTo = useCallback(
    (index) => {
      emblaApi?.scrollTo(index);
    },
    [emblaApi]
  );

  useEffect(() => {
    if (!emblaApi) return;

    const onSelect = () => {
      setSelected(emblaApi.selectedScrollSnap());
    };

    onSelect();

    emblaApi.on("select", onSelect);
    emblaApi.on("reInit", onSelect);

    return () => {
      emblaApi.off("select", onSelect);
      emblaApi.off("reInit", onSelect);
    };
  }, [emblaApi]);

  return (
    <section
      aria-label="Bachai BD promotional banners"
      className="
        relative w-full overflow-hidden
        bg-white md:bg-gray-100
        h-[190px]
        sm:h-[240px]
        md:h-[clamp(300px,32vw,520px)]
      "
    >
      {/* CAROUSEL */}

      <div
        ref={emblaRef}
        className="h-full w-full overflow-hidden"
      >
        <div className="flex h-full touch-pan-y">

          {SLIDES.map((slide, index) => (
            <div
              key={slide.id}
              className="
                relative h-full min-w-0
                flex-[0_0_100%]
                overflow-hidden
                bg-white md:bg-gray-100
              "
            >

              {/* DESKTOP BLURRED BACKGROUND */}

              <img
                src={slide.src}
                alt=""
                aria-hidden="true"
                className="
                  pointer-events-none
                  absolute inset-0 hidden md:block
                  h-full w-full
                  object-cover
                  scale-110
                  blur-2xl
                  opacity-50
                "
                draggable={false}
              />

              {/* DESKTOP OVERLAY */}

              <div
                className="
                  pointer-events-none
                  absolute inset-0 hidden md:block
                  bg-black/10
                "
              />

              {/* MAIN BANNER IMAGE */}

              <motion.img
                src={slide.src}
                alt={slide.alt}
                loading={index === 0 ? "eager" : "lazy"}
                fetchPriority={index === 0 ? "high" : "auto"}
                draggable={false}
                initial={false}
                animate={{
                  opacity: selected === index ? 1 : 0.96,
                  scale: selected === index ? 1 : 0.99,
                }}
                transition={{
                  duration: 0.7,
                  ease: [0.22, 1, 0.36, 1],
                }}
                className="
                  absolute inset-0 z-10
                  h-full w-full
                 
                "
              />
 {/* object-contain
                  object-center
                  select-none ->those class is reduced*/}
            </div>
          ))}

        </div>
      </div>

      {/* TOP PROGRESS BAR */}

      <div className="
        absolute top-0 left-0 right-0
        z-30 h-[3px]
        bg-black/5
      ">
        <motion.div
          key={selected}
          initial={{ width: 0 }}
          animate={{
            width: `${((selected + 1) / SLIDES.length) * 100}%`,
          }}
          transition={{ duration: 0.5 }}
          className="h-full bg-orange-500"
        />
      </div>

      {/* PREVIOUS BUTTON */}

      <motion.button
        type="button"
        onClick={scrollPrev}
        whileHover={{ scale: 1.1 }}
        whileTap={{ scale: 0.9 }}
        aria-label="Previous banner"
        className="
          absolute left-2 sm:left-4 md:left-6
          top-1/2 z-30
          -translate-y-1/2
          flex items-center justify-center
          h-8 w-8 sm:h-10 sm:w-10 md:h-12 md:w-12
          rounded-full
          border border-white/60
          bg-white/80
          text-gray-800
          shadow-lg
          backdrop-blur-md
          transition-colors
          hover:bg-white
        "
      >
        <FiChevronLeft className="text-lg sm:text-xl md:text-2xl" />
      </motion.button>

      {/* NEXT BUTTON */}

      <motion.button
        type="button"
        onClick={scrollNext}
        whileHover={{ scale: 1.1 }}
        whileTap={{ scale: 0.9 }}
        aria-label="Next banner"
        className="
          absolute right-2 sm:right-4 md:right-6
          top-1/2 z-30
          -translate-y-1/2
          flex items-center justify-center
          h-8 w-8 sm:h-10 sm:w-10 md:h-12 md:w-12
          rounded-full
          border border-white/60
          bg-white/80
          text-gray-800
          shadow-lg
          backdrop-blur-md
          transition-colors
          hover:bg-white
        "
      >
        <FiChevronRight className="text-lg sm:text-xl md:text-2xl" />
      </motion.button>

      {/* DOT INDICATORS */}

      <div className="
        absolute bottom-2 sm:bottom-4
        left-1/2 z-30
        -translate-x-1/2
        flex items-center gap-1.5 sm:gap-2
        rounded-full
        border border-white/20
        bg-black/35
        px-2.5 py-1.5 sm:px-3 sm:py-2
        shadow-lg
        backdrop-blur-md
      ">
        {SLIDES.map((slide, index) => (
          <motion.button
            key={slide.id}
            type="button"
            onClick={() => scrollTo(index)}
            animate={{
              width: selected === index ? 20 : 6,
              opacity: selected === index ? 1 : 0.55,
            }}
            transition={{
              type: "spring",
              stiffness: 350,
              damping: 25,
            }}
            aria-label={`Go to banner ${index + 1}`}
            aria-current={
              selected === index ? "true" : undefined
            }
            className="
              h-[6px] sm:h-[7px]
              rounded-full
              bg-white
            "
          />
        ))}
      </div>

    </section>
  );
}
