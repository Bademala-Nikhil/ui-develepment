import { motion } from "framer-motion";
import musicImg from "../assets/musicimg.jpg";
import fitnessImg from "../assets/fitnessimg.jpg";
import airpodsImg from "../assets/airpords.jpg";

export default function IphoneExperienceSection() {
  return (
    <section className="w-full bg-white pt-16 pb-20 overflow-hidden">

      {/* HEADLINE */}
      <motion.div
        initial={{ opacity: 0, x: 80 }}
        whileInView={{ opacity: 1, x: 0 }}
        transition={{ duration: 1 }}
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
          <span className="text-[#6e6e73]">The iPhone experience.</span>{" "}
          Designed to connect with everything Apple.
        </motion.h2>
      </motion.div>

      {/* CARDS */}
      <div className="max-w-[1440px] mx-auto px-4 flex flex-col lg:flex-row gap-6 justify-center overflow-hidden">

        {/* CARD 1 */}
        <motion.div
          initial={{ opacity: 0, x: 120 }}
          whileInView={{ opacity: 1, x: 0 }}
          transition={{ duration: 1 }}
          whileHover={{
            y: -8,
            scale: 1.02,
          }}
          className="w-full max-w-[480px] h-[500px] rounded-[18px] overflow-hidden shadow-xl relative"
        >
          <motion.img
            initial={{ scale: 1.15 }}
            whileInView={{ scale: 1 }}
            transition={{ duration: 1.5 }}
            src={musicImg}
            alt=""
            className="w-full h-full object-cover"
          />

          <div className="absolute top-10 left-10 text-white z-10">
            <motion.p
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              transition={{ delay: 0.3 }}
              className="text-[14px] font-semibold mb-4"
            >
              APPLE MUSIC
            </motion.p>

            <motion.h3
              initial={{ y: 20, opacity: 0 }}
              whileInView={{ y: 0, opacity: 1 }}
              transition={{ delay: 0.5 }}
              className="text-[28px] font-semibold leading-tight max-w-[300px]"
            >
              Rihanna’s iconic hits now in Spatial Audio. ^
            </motion.h3>
          </div>
        </motion.div>

        {/* CARD 2 */}
        <motion.div
          initial={{ opacity: 0, x: 140 }}
          whileInView={{ opacity: 1, x: 0 }}
          transition={{ duration: 1.2 }}
          whileHover={{
            y: -8,
            rotate: 0.5,
          }}
          className="w-full max-w-[480px] h-[500px] rounded-[18px] bg-[#f5f5f7] shadow-xl overflow-hidden flex flex-col justify-between"
        >
          <div className="p-10">
            <motion.p
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              className="text-[14px] font-semibold text-[#6e6e73] mb-4"
            >
              FITNESS+
            </motion.p>

            <motion.h3
              initial={{ x: 40, opacity: 0 }}
              whileInView={{ x: 0, opacity: 1 }}
              transition={{ delay: 0.3 }}
              className="text-[28px] font-semibold text-[#1d1d1f] max-w-[320px]"
            >
              Get 3 months free when you buy an iPhone.6
            </motion.h3>
          </div>

          <motion.img
            initial={{ y: 60, opacity: 0 }}
            whileInView={{ y: 0, opacity: 1 }}
            transition={{ duration: 1 }}
            whileHover={{ scale: 1.03 }}
            src={fitnessImg}
            alt=""
            className="w-full h-[280px] object-cover"
          />
        </motion.div>

        {/* HALF HIDDEN CARD */}
        <motion.div
          initial={{ opacity: 0, x: 160 }}
          whileInView={{ opacity: 1, x: 0 }}
          transition={{ duration: 1.4 }}
          whileHover={{
            x: -4,
          }}
          className="hidden xl:flex w-[220px] h-[500px] rounded-[18px] bg-[#f5f5f7] shadow-xl overflow-hidden flex-col justify-between"
        >
          <div className="p-10">
            <motion.p
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              className="text-[14px] font-semibold text-[#6e6e73] mb-4"
            >
              AIRPODS
            </motion.p>

            <motion.h3
              initial={{ x: 40 }}
              whileInView={{ x: 0 }}
              transition={{ delay: 0.3 }}
              className="text-[28px] font-semibold text-[#1d1d1f]"
            >
              Magic runs in the family.
            </motion.h3>
          </div>

          <motion.img
            initial={{ scale: 1.1 }}
            whileInView={{ scale: 1 }}
            transition={{ duration: 1 }}
            src={airpodsImg}
            alt=""
            className="w-[260px] h-[260px] object-contain -ml-8"
          />
        </motion.div>
      </div>
    </section>
  );
}