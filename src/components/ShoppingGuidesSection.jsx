import { motion } from "framer-motion";
import compareImg from "../assets/compareiphone.jpg";
import specialistImg from "../assets/specialistvideo.jpg";

export default function ShoppingGuidesSection() {
  return (
    <section className="w-full bg-white pt-16 pb-20 overflow-hidden">

      {/* HEADLINE */}
      <motion.div
        initial={{ opacity: 0, scale: 0.7 }}
        whileInView={{ opacity: 1, scale: 1 }}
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
            letterSpacing: ["0px", "1px", "0px"],
          }}
          transition={{
            repeat: Infinity,
            duration: 4,
          }}
          className="text-[34px] md:text-[48px] font-semibold text-[#1d1d1f]"
        >
          <span className="text-[#6e6e73]">Shopping guides.</span>{" "}
          Can’t decide? Start here.
        </motion.h2>
      </motion.div>

      {/* CARDS */}
      <div className="max-w-[1440px] mx-auto px-4 flex flex-col lg:flex-row gap-6 justify-center overflow-hidden">

        {/* CARD 1 */}
        <motion.div
          initial={{
            opacity: 0,
            scale: 0.6,
          }}
          whileInView={{
            opacity: 1,
            scale: 1,
          }}
          viewport={{ once: true }}
          transition={{
            duration: 1,
            delay: 0.1,
            type: "spring",
            stiffness: 65,
          }}
          whileHover={{
            scale: 1.02,
            y: -8,
          }}
          className="w-full max-w-[480px] h-[500px] bg-[#f5f5f7] rounded-[18px] p-8 shadow-xl flex flex-col justify-between mx-auto"
        >
          <div>
            <motion.p
              animate={{
                opacity: [0.5, 1, 0.5],
              }}
              transition={{
                repeat: Infinity,
                duration: 3,
              }}
              className="text-[#6e6e73] text-[14px] font-semibold mb-5"
            >
              COMPARE ALL MODELS
            </motion.p>

            <motion.h3
              initial={{ scale: 0.8 }}
              whileInView={{ scale: 1 }}
              transition={{ duration: 1 }}
              className="text-[28px] font-semibold text-[#1d1d1f] leading-tight max-w-[300px]"
            >
              Which iPhone is right for you?
            </motion.h3>
          </div>

          <motion.img
            whileHover={{ scale: 1.04 }}
            animate={{
              y: [0, -6, 0],
            }}
            transition={{
              repeat: Infinity,
              duration: 5,
            }}
            src={compareImg}
            alt=""
            className="w-full h-[280px] object-contain"
          />
        </motion.div>

        {/* CARD 2 */}
        <motion.div
          initial={{
            opacity: 0,
            scale: 0.6,
          }}
          whileInView={{
            opacity: 1,
            scale: 1,
          }}
          viewport={{ once: true }}
          transition={{
            duration: 1,
            delay: 0.25,
            type: "spring",
            stiffness: 65,
          }}
          whileHover={{
            scale: 1.02,
            rotate: 1,
          }}
          className="w-full max-w-[480px] h-[500px] rounded-[18px] p-8 shadow-xl flex flex-col justify-between relative overflow-hidden mx-auto bg-gradient-to-br from-[#1b0a05] via-[#032235] to-[#021622]"
        >
          <motion.div
            animate={{
              opacity: [0.4, 0.7, 0.4],
            }}
            transition={{
              repeat: Infinity,
              duration: 4,
            }}
            className="absolute inset-0 bg-[radial-gradient(circle_at_top_left,rgba(255,120,0,0.15),transparent)]"
          />

          <div className="relative z-10">
            <p className="text-[#ff7b00] text-[14px] font-semibold mb-5">
              NEW
            </p>

            <motion.h3
              initial={{ scale: 0.8 }}
              whileInView={{ scale: 1 }}
              transition={{ duration: 1 }}
              className="text-[28px] font-semibold text-white leading-tight max-w-[320px]"
            >
              Shop with a Specialist over video.
            </motion.h3>

            <p className="text-white text-[16px] mt-4 max-w-[260px]">
              Choose your next iPhone in a guided, one-way video session.
            </p>
          </div>

          <motion.img
            animate={{
              rotate: [0, 1, 0],
              scale: [1, 1.03, 1],
            }}
            transition={{
              repeat: Infinity,
              duration: 5,
            }}
            src={specialistImg}
            alt=""
            className="w-full h-[280px] object-contain relative z-10"
          />
        </motion.div>

        {/* CARD 3 */}
        <motion.div
          initial={{
            opacity: 0,
            scale: 0.6,
          }}
          whileInView={{
            opacity: 1,
            scale: 1,
          }}
          viewport={{ once: true }}
          transition={{
            duration: 1,
            delay: 0.4,
            type: "spring",
            stiffness: 65,
          }}
          whileHover={{
            scale: 1.02,
            x: 4,
          }}
          className="w-full max-w-[320px] h-[500px] bg-[#f5f5f7] rounded-[18px] p-8 shadow-xl mx-auto flex flex-col justify-between"
        >
          <div>
            <motion.p
              animate={{
                opacity: [0.5, 1, 0.5],
              }}
              transition={{
                repeat: Infinity,
                duration: 3,
              }}
              className="text-[#6e6e73] text-[14px] font-semibold mb-5"
            >
              WATCH AND LEARN
            </motion.p>

            <motion.h3
              initial={{ scale: 0.8 }}
              whileInView={{ scale: 1 }}
              transition={{ duration: 1 }}
              className="text-[28px] font-semibold text-[#1d1d1f] leading-tight"
            >
              How to trade in your iPhone.
            </motion.h3>

            <motion.p
              animate={{
                opacity: [0.7, 1, 0.7],
              }}
              transition={{
                repeat: Infinity,
                duration: 4,
              }}
              className="text-[#1d1d1f] text-[16px] mt-6"
            >
              Get a quick one-minute overview.
            </motion.p>
          </div>

          <motion.div
            animate={{
              scale: [1, 1.04, 1],
            }}
            transition={{
              repeat: Infinity,
              duration: 4,
            }}
            className="w-[80px] h-[80px] rounded-full bg-white shadow-lg mx-auto"
          />
        </motion.div>
      </div>
    </section>
  );
}