import useEmblaCarousel from "embla-carousel-react";
import Autoplay from "embla-carousel-autoplay";
import { Link } from "react-router-dom";
import { FiChevronLeft, FiChevronRight } from "react-icons/fi";
import { useRef } from "react";

const categories = [
  {
    name: "Honey",
    slug: "honey",
    emoji: "🍯",
    image: "/categories/honey.png",
  },
  {
    name: "Gurr",
    slug: "gurr",
    emoji: "🍬",
    image: "/categories/gurr.png",
  },
  {
    name: "Oil & Ghee",
    slug: "oil-ghee",
    emoji: "🫙",
    image: "/categories/oil-ghee.png",
  },
  {
    name: "Nuts & Seeds",
    slug: "nuts-seeds",
    emoji: "🥜",
    image: "/categories/nuts-seeds.png",
  },
  {
    name: "Pickles",
    slug: "pickles",
    emoji: "🥭",
    image: "/categories/pickles.png",
  },
  {
    name: "Healthy Foods",
    slug: "healthy-foods-powders",
    emoji: "🥗",
    image: "/categories/healthy-foods.png",
  },
  {
    name: "Spices",
    slug: "spices",
    emoji: "🌶️",
    image: "/categories/spices.png",
  },
  {
    name: "Vinegar",
    slug: "vinegar",
    emoji: "🍶",
    image: "/categories/vinegar.png",
  },
  {
    name: "Flours & Lentils",
    slug: "flours-lentils",
    emoji: "🌾",
    image: "/categories/flours-lentils.png",
  },
];

const Features = () => {
  const autoplay = useRef(
    Autoplay({
      delay: 2500,
      stopOnInteraction: false,
      stopOnMouseEnter: true,
    })
  );

  const [emblaRef, emblaApi] = useEmblaCarousel(
    {
      align: "start",
      loop: true,
      dragFree: true,
    },
    [autoplay.current]
  );

  return (
    <section className="bg-[#FFF7F0] pt-10 pb-5">
      <div className="max-w-7xl mx-auto px-4 xl:px-6">

        {/* SECTION HEADER */}
        <div className="text-center mb-8 md:mb-10">
          <h2 className="text-2xl md:text-3xl font-bold text-[#17212B]">
            Featured Categories
          </h2>

          <p className="mt-2 text-sm md:text-base text-gray-500">
            Explore our natural and healthy product collections
          </p>
        </div>

        {/* CAROUSEL */}
        <div className="relative">

          {/* PREVIOUS BUTTON */}
          <button
            type="button"
            onClick={() => emblaApi?.scrollPrev()}
            aria-label="Previous categories"
            className="
              absolute left-0 top-[35%] -translate-y-1/2 z-10
              w-10 h-10 rounded-full
              bg-[#F58220] text-white
              flex items-center justify-center
              shadow-md
              hover:bg-[#df7015]
              transition-all duration-200
            "
          >
            <FiChevronLeft size={24} />
          </button>

          {/* NEXT BUTTON */}
          <button
            type="button"
            onClick={() => emblaApi?.scrollNext()}
            aria-label="Next categories"
            className="
              absolute right-0 top-[35%] -translate-y-1/2 z-10
              w-10 h-10 rounded-full
              bg-[#F58220] text-white
              flex items-center justify-center
              shadow-md
              hover:bg-[#df7015]
              transition-all duration-200
            "
          >
            <FiChevronRight size={24} />
          </button>

          {/* EMBLA VIEWPORT */}
          <div className="overflow-hidden mx-5" ref={emblaRef}>
            <div className="flex -ml-4">

              {categories.map((category) => (
                <div
                  key={category.slug}
                  className="
                    min-w-0 pl-4
                    flex-[0_0_50%]
                    sm:flex-[0_0_33.333%]
                    md:flex-[0_0_25%]
                    lg:flex-[0_0_20%]
                    xl:flex-[0_0_16.666%]
                  "
                >
                  <Link
                    to={`/products?category=${category.slug}`}
                    className="flex flex-col items-center text-center group"
                  >
                    {/* CATEGORY IMAGE */}
                    <div
                      className="
                        relative w-full h-32 aspect-square
                        max-w-[180px]
                        rounded-2xl
                        bg-white
                        flex items-center justify-center
                        overflow-hidden
                        transition-all duration-300
                        group-hover:shadow-lg
                        group-hover:-translate-y-1
                      "
                    >
                      <span className="text-6xl md:text-7xl">
                        {category.emoji}
                      </span>

                      <img
                        src={category.image}
                        alt={category.name}
                        loading="lazy"
                        onError={(e) => {
                          e.currentTarget.style.display = "none";
                        }}
                        className="
                          absolute inset-0
                          w-full h-1/2
                          object-contain p-3
                          transition-transform duration-300
                          group-hover:scale-110
                        "
                      />
                    </div>

                    {/* CATEGORY NAME */}
                    <h3
                      className="
                        mt-3 text-sm md:text-base
                        font-medium
                        text-[#17212B]
                        group-hover:text-[#F58220]
                        transition-colors duration-200
                      "
                    >
                      {category.name}
                    </h3>
                  </Link>
                </div>
              ))}

            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Features;