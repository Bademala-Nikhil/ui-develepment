import { motion } from "framer-motion";
import businessImg from "../assets/businessimg.jpg";
import governmentImg from "../assets/governmentimg.jpg";
import militaryImg from "../assets/militaryimg.jpg";

export default function SpecialStoresSection() {
  return (
    <section className="w-full bg-white pt-16 pb-20 overflow-hidden">

      {/* HEADLINE */}
      <motion.div
        initial={{ opacity: 0, y: -40 }}
        whileInView={{ opacity: 1, y: 0 }}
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
          <span className="text-[#6e6e73]">Special stores.</span>{" "}
          Exclusive savings for businesses, the military, and more.
        </motion.h2>
      </motion.div>

      {/* CARDS */}
      <div className="max-w-[1440px] mx-auto px-4 flex flex-col lg:flex-row gap-6 justify-center overflow-hidden">

        {/* CARD 1 */}
        <motion.div
          initial={{ opacity: 0, x: -100, rotate: -2 }}
          whileInView={{ opacity: 1, x: 0, rotate: 0 }}
          transition={{ duration: 1 }}
          whileHover={{
            y: -10,
            scale: 1.02,
          }}
          className="w-full max-w-[400px] h-[500px] rounded-[18px] bg-[#1d1d1f] overflow-hidden shadow-xl flex flex-col justify-between"
        >
          <div className="p-10 text-white">
            <motion.p
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              className="text-[14px] font-semibold text-[#86868b] mb-4"
            >
              BUSINESS
            </motion.p>

            <motion.h3
              initial={{ y: 30 }}
              whileInView={{ y: 0 }}
              transition={{ delay: 0.3 }}
              className="text-[28px] font-semibold max-w-[300px]"
            >
              From enterprise to small business, we’ll work with you.5
            </motion.h3>
          </div>

          <motion.img
            initial={{ y: 60, opacity: 0 }}
            whileInView={{ y: 0, opacity: 1 }}
            transition={{ duration: 1 }}
            whileHover={{ scale: 1.04 }}
            src={businessImg}
            alt=""
            className="w-full h-[280px] object-cover"
          />
        </motion.div>

        {/* CARD 2 */}
        <motion.div
          initial={{ opacity: 0, y: 100 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 1.2 }}
          whileHover={{
            y: -10,
            rotate: 0.5,
          }}
          className="w-full max-w-[400px] h-[500px] rounded-[18px] bg-[#f5f5f7] overflow-hidden shadow-xl flex flex-col justify-between"
        >
          <div className="p-10">
            <motion.p
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              className="text-[14px] font-semibold text-[#6e6e73] mb-4"
            >
              GOVERNMENT
            </motion.p>

            <motion.h3
              initial={{ x: 40 }}
              whileInView={{ x: 0 }}
              transition={{ delay: 0.3 }}
              className="text-[28px] font-semibold text-[#1d1d1f] max-w-[320px]"
            >
              Special pricing is available for state, local, and federal agencies.5
            </motion.h3>
          </div>

          <motion.img
            initial={{ scale: 1.12 }}
            whileInView={{ scale: 1 }}
            transition={{ duration: 1.2 }}
            whileHover={{ scale: 1.04 }}
            src={governmentImg}
            alt=""
            className="w-full h-[280px] object-cover"
          />
        </motion.div>

        {/* HALF CARD */}
        <motion.div
          initial={{ opacity: 0, x: 120 }}
          whileInView={{ opacity: 1, x: 0 }}
          transition={{ duration: 1.4 }}
          whileHover={{
            x: -5,
          }}
          className="hidden xl:flex w-[220px] h-[500px] rounded-[18px] bg-[#f5f5f7] overflow-hidden shadow-xl flex-col justify-between"
        >
          <div className="p-10">
            <motion.p
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              className="text-[14px] font-semibold text-[#6e6e73] mb-4"
            >
              VETERANS AND MILITARY
            </motion.p>

            <motion.h3
              initial={{ y: 20 }}
              whileInView={{ y: 0 }}
              transition={{ delay: 0.3 }}
              className="text-[28px] font-semibold text-[#1d1d1f]"
            >
              Active and veteran members may be eligible for exclusive savings.5
            </motion.h3>
          </div>

          <motion.img
            initial={{ scale: 1.1 }}
            whileInView={{ scale: 1 }}
            transition={{ duration: 1 }}
            src={militaryImg}
            alt=""
            className="w-[260px] h-[220px] object-contain -ml-6"
          />
        </motion.div>
      </div>
    </section>
  );
}