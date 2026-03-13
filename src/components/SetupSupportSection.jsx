import { motion } from "framer-motion";
import esimImg from "../assets/esimphones.jpg";

export default function SetupSupportSection() {
  return (
    <section className="w-full bg-white pt-16 pb-20 overflow-hidden">
      
      {/* HEADLINE */}
      <motion.div
        initial={{ opacity: 0, y: -30 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 1 }}
        className="max-w-[980px] mx-auto px-4 mb-10"
      >
        <motion.h2
          animate={{
            backgroundPosition: ["0% 50%", "100% 50%", "0% 50%"],
          }}
          transition={{
            repeat: Infinity,
            duration: 6,
          }}
          className="text-[34px] md:text-[48px] font-semibold bg-gradient-to-r from-[#6e6e73] via-[#1d1d1f] to-[#6e6e73] bg-[length:200%_200%] bg-clip-text text-transparent"
        >
          Setup and support. Our Specialists are here to help.
        </motion.h2>
      </motion.div>

      {/* CARDS */}
      <div className="max-w-[1440px] mx-auto px-4 flex flex-col lg:flex-row gap-6 justify-center overflow-hidden">

        {/* CARD 1 */}
        <motion.div
          whileHover={{
            y: -10,
            rotate: -1,
          }}
          className="w-full max-w-[480px] h-[500px] bg-[#f5f5f7] rounded-[18px] p-8 shadow-xl flex flex-col justify-between mx-auto"
        >
          <div>
            <motion.p
              animate={{
                opacity: [0.4, 1, 0.4],
              }}
              transition={{
                repeat: Infinity,
                duration: 3,
              }}
              className="text-[#6e6e73] text-[14px] font-semibold mb-5"
            >
              CARRIER CONNECTIVITY
            </motion.p>

            <motion.h3
              animate={{
                x: [0, 2, 0],
              }}
              transition={{
                repeat: Infinity,
                duration: 4,
              }}
              className="text-[28px] font-semibold text-[#1d1d1f] leading-tight max-w-[360px]"
            >
              iPhone and eSIM — a new, simpler way to connect to your carrier.
            </motion.h3>
          </div>

          <motion.img
            animate={{
              x: [0, 8, 0],
              y: [0, -4, 0],
            }}
            transition={{
              repeat: Infinity,
              duration: 5,
            }}
            src={esimImg}
            alt=""
            className="w-full h-[280px] object-contain"
          />
        </motion.div>

        {/* CARD 2 */}
        <motion.div
          whileHover={{
            scale: 1.02,
            rotate: 1,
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
              WATCH AND LEARN
            </motion.p>

            <motion.h3
              animate={{
                letterSpacing: ["0px", "0.5px", "0px"],
              }}
              transition={{
                repeat: Infinity,
                duration: 4,
              }}
              className="text-[28px] font-semibold text-[#1d1d1f] leading-tight max-w-[340px]"
            >
              Use Quick Start to set up and transfer data.
            </motion.h3>
          </div>

          <div className="flex justify-between items-end">
            <motion.p
              animate={{
                opacity: [0.6, 1, 0.6],
              }}
              transition={{
                repeat: Infinity,
                duration: 4,
              }}
              className="text-[16px] text-[#1d1d1f] max-w-[280px]"
            >
              Watch Jeannie’s one-minute overview on how easy it can be.
            </motion.p>

            <motion.div
              animate={{
                scale: [1, 1.2, 1],
                opacity: [0.5, 1, 0.5],
              }}
              transition={{
                repeat: Infinity,
                duration: 2,
              }}
              className="w-[44px] h-[44px] rounded-full bg-[#7b7278]"
            />
          </div>
        </motion.div>

        {/* CARD 3 partial */}
        <motion.div
          whileHover={{
            x: 4,
            scale: 1.01,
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
              animate={{
                y: [0, -2, 0],
              }}
              transition={{
                repeat: Infinity,
                duration: 4,
              }}
              className="text-[28px] font-semibold text-[#1d1d1f] leading-tight"
            >
              Want to activate eSIM on a new iPhone?
            </motion.h3>
          </div>

          <motion.p
            animate={{
              opacity: [0.6, 1, 0.6],
            }}
            transition={{
              repeat: Infinity,
              duration: 4,
            }}
            className="text-[16px] text-[#1d1d1f]"
          >
            Watch this simple 40-second overview from TJ.
          </motion.p>
        </motion.div>
      </div>
    </section>
  );
}