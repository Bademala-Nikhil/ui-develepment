import { motion } from "framer-motion";

export default function IphoneHeroSection() {
  const tabs = [
    "All Models",
    "Ways to Save",
    "Shopping Guides",
    "Setup and Support",
    "Accessories",
    "The iPhone Experience",
  ];

  return (
    <div className="w-full bg-white overflow-hidden">

      {/* TOP TRADE BANNER */}
      <motion.div
        initial={{ y: -30, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.8 }}
        className="w-full h-[52px] bg-[#f5f5f7] flex items-center justify-center px-4"
      >
        <motion.div
          animate={{
            opacity: [1, 0.6, 1],
          }}
          transition={{
            repeat: Infinity,
            duration: 2,
          }}
          className="max-w-[980px] w-full text-center text-[14px] text-[#1d1d1f] font-medium"
        >
          Get $200–$600 in credit toward iPhone 14 or iPhone 14 Pro when you
          trade in iPhone 11 or higher.
          <sup className="text-[10px] ml-1">2</sup>
        </motion.div>
      </motion.div>

      {/* HERO SECTION */}
      <section className="w-full bg-white">
        <div className="max-w-[980px] mx-auto px-6 md:px-0 py-10 flex flex-col md:flex-row justify-between items-start md:items-center">

          {/* LEFT TITLE */}
          <motion.div
            initial={{ x: -100, opacity: 0 }}
            animate={{ x: 0, opacity: 1 }}
            transition={{ duration: 1 }}
          >
            <motion.h1
              animate={{
                y: [0, -6, 0],
                opacity: [1, 0.85, 1],
                textShadow: [
                  "0px 0px 0px rgba(0,0,0,0)",
                  "0px 0px 12px rgba(0,0,0,0.18)",
                  "0px 0px 0px rgba(0,0,0,0)",
                ],
              }}
              transition={{
                repeat: Infinity,
                duration: 3,
              }}
              className="text-[52px] sm:text-[72px] md:text-[84px] font-semibold tracking-tight text-[#1d1d1f] leading-none"
            >
              Shop iPhone
            </motion.h1>
          </motion.div>

          {/* RIGHT SUPPORT */}
          <div className="mt-10 md:mt-0 flex flex-col gap-8">

            {/* HELP */}
            <motion.div
              initial={{ x: 80, opacity: 0 }}
              animate={{ x: 0, opacity: 1 }}
              transition={{ duration: 1 }}
              whileHover={{ x: 6 }}
              className="flex items-start gap-4 group cursor-pointer"
            >
              <motion.img
                animate={{
                  y: [0, -5, 0],
                  rotate: [0, 2, 0],
                }}
                transition={{
                  repeat: Infinity,
                  duration: 3,
                }}
                src="https://store.storeimages.cdn-apple.com/4668/as-images.apple.com/is/store-chat-specialist-icon-202309_AV1?wid=70&hei=70&fmt=jpeg&qlt=90&.v=1692710174411"
                alt=""
                className="w-[42px] h-[42px] rounded-full"
              />

              <div>
                <motion.p
                  animate={{
                    opacity: [1, 0.7, 1],
                  }}
                  transition={{
                    repeat: Infinity,
                    duration: 2,
                  }}
                  className="text-[#6e6e73] text-[14px] font-medium"
                >
                  Need shopping help?
                </motion.p>

                <motion.p
                  animate={{
                    x: [0, 2, 0],
                  }}
                  transition={{
                    repeat: Infinity,
                    duration: 2,
                  }}
                  className="text-[#2997ff] text-[14px] font-medium relative inline-block"
                >
                  Ask an iPhone Specialist
                  <span className="absolute left-0 bottom-0 w-full h-[1px] bg-[#2997ff]"></span>
                </motion.p>
              </div>
            </motion.div>

            {/* STORE */}
            <motion.div
              initial={{ x: 80, opacity: 0 }}
              animate={{ x: 0, opacity: 1 }}
              transition={{ duration: 1.2 }}
              whileHover={{ x: 6 }}
              className="pl-[58px] group cursor-pointer"
            >
              <motion.p
                animate={{
                  opacity: [1, 0.7, 1],
                }}
                transition={{
                  repeat: Infinity,
                  duration: 2.5,
                }}
                className="text-[#6e6e73] text-[14px] font-medium"
              >
                Visit an Apple Store
              </motion.p>

              <motion.p
                animate={{
                  x: [0, 2, 0],
                }}
                transition={{
                  repeat: Infinity,
                  duration: 2.5,
                }}
                className="text-[#2997ff] text-[14px] font-medium relative inline-block"
              >
                Find one near you
                <span className="absolute left-0 bottom-0 w-full h-[1px] bg-[#2997ff]"></span>
              </motion.p>
            </motion.div>
          </div>
        </div>
      </section>

      {/* TABS */}
      <motion.div
        initial={{ y: 30, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 1 }}
        className="w-full bg-[#f5f5f7] border-b border-gray-200"
      >
        <div className="max-w-[946px] mx-auto px-4 min-h-[61px] flex flex-wrap md:flex-nowrap justify-center md:justify-between items-center gap-6 py-4 md:py-0">

          {tabs.map((item, index) => (
            <motion.button
              key={index}
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{
                delay: index * 0.08,
              }}
              whileHover={{
                y: -3,
                scale: 1.03,
              }}
              className={`relative text-[17px] font-medium text-[#1d1d1f] ${
                index === 0 ? "font-semibold" : ""
              }`}
            >
              <motion.span
                animate={{
                  opacity: [1, 0.7, 1],
                }}
                transition={{
                  repeat: Infinity,
                  duration: 3,
                }}
              >
                {item}
              </motion.span>

              {index === 0 && (
                <motion.div
                  animate={{
                    scaleX: [1, 1.08, 1],
                  }}
                  transition={{
                    repeat: Infinity,
                    duration: 2,
                  }}
                  className="absolute left-0 right-0 -bottom-2 h-[2px] bg-black"
                />
              )}
            </motion.button>
          ))}
        </div>
      </motion.div>
    </div>
  );
}