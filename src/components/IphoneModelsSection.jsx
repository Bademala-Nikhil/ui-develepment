import { motion } from "framer-motion";
import pro14 from "../assets/pro14.jpg";
import i14 from "../assets/i14.jpg";
import i15 from "../assets/i15.jpg";

export default function IphoneModelsSection() {
  const phones = [
    {
      tag: "NEW",
      title: "iPhone 14 Pro &\niPhone 14 Pro Max",
      image: pro14,
      price: "From $999 or $41.62/mo. for 24 mo.\nbefore trade-in *",
      colors: 4,
    },
    {
      tag: "NEW",
      title: "iPhone 14 &\niPhone 14 Plus",
      image: i14,
      price: "From $799 or $33.29/mo. for 24 mo.\nbefore trade-in *",
      colors: 5,
    },
    {
      tag: "",
      title: "iPhone 13 mini &\niPhone 13",
      image: i15,
      price: "From $599 or $24.95/mo. for 24 mo.\nbefore trade-in *",
      colors: 6,
    },
  ];

  return (
    <section className="w-full bg-white pt-8 pb-16 px-4 overflow-hidden">

      {/* HEADLINE */}
      <motion.div
        initial={{ y: 80, opacity: 0 }}
        whileInView={{ y: 0, opacity: 1 }}
        viewport={{ once: true }}
        transition={{
          duration: 1,
          type: "spring",
          stiffness: 70,
        }}
        className="max-w-[980px] mx-auto mb-10"
      >
        <motion.h2
          animate={{
            opacity: [0.7, 1, 0.7],
          }}
          transition={{
            repeat: Infinity,
            duration: 3,
          }}
          className="text-[34px] md:text-[48px] font-semibold text-[#1d1d1f]"
        >
          All models. <span className="text-black">Take your pick.</span>
        </motion.h2>
      </motion.div>

      {/* CARDS */}
      <div className="max-w-[1440px] mx-auto flex flex-col lg:flex-row gap-6 justify-center">

        {phones.map((phone, index) => (
          <motion.div
            key={index}
            initial={{
              y: 120,
              opacity: 0,
            }}
            whileInView={{
              y: 0,
              opacity: 1,
            }}
            viewport={{ once: true }}
            transition={{
              delay: index * 0.25,
              duration: 1,
              type: "spring",
              stiffness: 65,
            }}
            whileHover={{
              y: -10,
              scale: 1.02,
            }}
            className="w-full max-w-[400px] h-[500px] bg-[#f5f5f7] rounded-[18px] p-10 flex flex-col justify-between shadow-xl mx-auto"
          >

            {/* TOP TEXT */}
            <div>
              {phone.tag && (
                <motion.p
                  animate={{
                    opacity: [0.4, 1, 0.4],
                  }}
                  transition={{
                    repeat: Infinity,
                    duration: 2,
                  }}
                  className="text-[#bf4800] text-[14px] font-semibold mb-4"
                >
                  {phone.tag}
                </motion.p>
              )}

              <motion.h3
                animate={{
                  opacity: [0.85, 1, 0.85],
                }}
                transition={{
                  repeat: Infinity,
                  duration: 4,
                }}
                className="text-[28px] font-semibold text-[#1d1d1f] whitespace-pre-line leading-tight"
              >
                {phone.title}
              </motion.h3>
            </div>

            {/* IMAGE */}
            <motion.div
              animate={{
                y: [0, -10, 0],
                scale: [1, 1.03, 1],
              }}
              transition={{
                repeat: Infinity,
                duration: 4,
              }}
              className="flex justify-center"
            >
              <img
                src={phone.image}
                alt=""
                className="w-[280px] h-[230px] object-contain"
              />
            </motion.div>

            {/* COLORS */}
            <div className="flex justify-center gap-3 py-2">
              {Array.from({ length: phone.colors }).map((_, i) => (
                <motion.div
                  key={i}
                  whileHover={{
                    scale: 1.3,
                  }}
                  className="w-3 h-3 rounded-full bg-gray-400"
                />
              ))}
            </div>

            {/* PRICE */}
            <div className="flex justify-between items-end pt-4">
              <motion.p
                animate={{
                  opacity: [0.7, 1, 0.7],
                }}
                transition={{
                  repeat: Infinity,
                  duration: 3,
                }}
                className="text-[14px] text-[#1d1d1f] whitespace-pre-line leading-6"
              >
                {phone.price}
              </motion.p>

              <motion.button
                whileHover={{
                  scale: 1.08,
                  boxShadow: "0px 8px 20px rgba(0,122,255,0.35)",
                }}
                whileTap={{
                  scale: 0.96,
                }}
                className="bg-[#0071e3] text-white px-6 py-2 rounded-full text-[17px] font-medium"
              >
                Buy
              </motion.button>
            </div>
          </motion.div>
        ))}
      </div>
    </section>
  );
}