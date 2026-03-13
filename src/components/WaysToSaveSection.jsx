import { motion } from "framer-motion";
import tradeImg from "../assets/tradein.jpg";
import carrierImg from "../assets/carrior.jpg";
import appleCard from "../assets/applecard.jpg";

export default function WaysToSaveSection() {
  const cards = [
    {
      label: "APPLE TRADE IN",
      title:
        "Get $200–$600 in credit toward iPhone 14 or iPhone 14 Pro when you trade in iPhone 11 or higher.2",
      image: tradeImg,
    },
    {
      label: "SPECIAL CARRIER DEALS AT APPLE",
      title:
        "Save up to $800 on the newest iPhone after trade-in.1",
      image: carrierImg,
    },
    {
      label: "APPLE CARD",
      title:
        "Pay 0% APR over 24 months when you choose Apple Card Monthly Installments.",
      image: appleCard,
    },
  ];

  return (
    <section className="w-full bg-white pt-16 pb-20 overflow-hidden">

      {/* HEADLINE */}
      <motion.div
        initial={{ opacity: 0, y: -80 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{
          duration: 1,
          type: "spring",
          stiffness: 70,
        }}
        className="max-w-[980px] mx-auto px-4 mb-10"
      >
        <motion.h2
          animate={{
            opacity: [0.75, 1, 0.75],
          }}
          transition={{
            repeat: Infinity,
            duration: 4,
          }}
          className="text-[34px] md:text-[48px] font-semibold text-[#1d1d1f]"
        >
          <span className="text-[#6e6e73]">Ways to save.</span>{" "}
          Find what works for you.
        </motion.h2>
      </motion.div>

      {/* CARDS */}
      <div className="max-w-[1440px] mx-auto flex flex-col lg:flex-row gap-6 px-4 justify-center">

        {cards.map((card, index) => (
          <motion.div
            key={index}
            initial={{
              opacity: 0,
              y: -120,
            }}
            whileInView={{
              opacity: 1,
              y: 0,
            }}
            viewport={{ once: true }}
            transition={{
              delay: index * 0.25,
              duration: 1,
              type: "spring",
              stiffness: 65,
            }}
            whileHover={{
              scale: 1.02,
              rotate: index === 1 ? 1 : -1,
            }}
            className="w-full max-w-[480px] h-[500px] bg-[#f5f5f7] rounded-[18px] p-8 shadow-xl flex flex-col justify-between mx-auto"
          >

            {/* TOP TEXT */}
            <div>
              <motion.p
                animate={{
                  opacity: [0.5, 1, 0.5],
                }}
                transition={{
                  repeat: Infinity,
                  duration: 2,
                }}
                className="text-[#6e6e73] text-[14px] font-semibold mb-5"
              >
                {card.label}
              </motion.p>

              <motion.h3
                animate={{
                  opacity: [0.85, 1, 0.85],
                }}
                transition={{
                  repeat: Infinity,
                  duration: 3 + index,
                }}
                className="text-[28px] font-semibold text-[#1d1d1f] leading-tight max-w-[340px]"
              >
                {card.title}
              </motion.h3>
            </div>

            {/* IMAGE */}
            <motion.div
              className="flex justify-center"
              animate={
                index === 0
                  ? { y: [0, -8, 0] }
                  : index === 1
                  ? { scale: [1, 1.05, 1] }
                  : { rotate: [0, 2, 0] }
              }
              transition={{
                repeat: Infinity,
                duration: 4,
              }}
            >
              <img
                src={card.image}
                alt=""
                className={`object-contain ${
                  index === 2
                    ? "w-[260px] h-[220px]"
                    : "w-[320px] h-[240px]"
                }`}
              />
            </motion.div>
          </motion.div>
        ))}
      </div>
    </section>
  );
}