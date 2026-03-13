import { motion } from "framer-motion";
import magsafeSet from "../assets/magsafeset.jpg";
import yellowCase from "../assets/yellowcase.jpg";
import inkCase from "../assets/inkcase.jpg";
import greenCase from "../assets/blackcase.jpg";

export default function AccessoriesSection() {
  const cardVariants = {
    hiddenLeft: { opacity: 0, x: -80 },
    hiddenRight: { opacity: 0, x: 80 },
    visible: {
      opacity: 1,
      x: 0,
      transition: {
        duration: 1,
      },
    },
  };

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
            opacity: [0.75, 1, 0.75],
          }}
          transition={{
            repeat: Infinity,
            duration: 4,
          }}
          className="text-[34px] md:text-[48px] font-semibold text-[#1d1d1f]"
        >
          <span className="text-[#6e6e73]">Accessories.</span>{" "}
          Essentials that pair perfectly with your favorite devices.
        </motion.h2>
      </motion.div>

      {/* CARDS */}
      <div className="max-w-[1440px] mx-auto px-4 flex flex-col lg:flex-row gap-6 justify-center overflow-hidden">

        {/* BIG CARD */}
        <motion.div
          variants={cardVariants}
          initial="hiddenLeft"
          whileInView="visible"
          whileHover={{
            y: -10,
            scale: 1.02,
          }}
          className="w-full max-w-[400px] h-[500px] bg-[#f5f5f7] rounded-[18px] p-8 shadow-xl flex flex-col justify-between"
        >
          <div>
            <motion.h3
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.2 }}
              className="text-[28px] font-semibold text-[#1d1d1f] mb-4"
            >
              All in a snap.
            </motion.h3>

            <motion.p
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              transition={{ delay: 0.4 }}
              className="text-[16px] text-[#1d1d1f] max-w-[300px]"
            >
              Attach a MagSafe case, wallet, or both. There’s a mix to match any style.
            </motion.p>
          </div>

          <motion.img
            initial={{ x: -60, opacity: 0 }}
            whileInView={{ x: 0, opacity: 1 }}
            transition={{ duration: 1 }}
            whileHover={{ scale: 1.05 }}
            src={magsafeSet}
            alt=""
            className="w-full h-[280px] object-contain"
          />
        </motion.div>

        {/* PRODUCT CARD 1 */}
        <motion.div
          variants={cardVariants}
          initial="hiddenLeft"
          whileInView="visible"
          transition={{ delay: 0.2 }}
          whileHover={{
            rotate: -1,
            y: -8,
          }}
          className="w-full max-w-[313px] h-[500px] bg-[#f5f5f7] rounded-[18px] p-8 shadow-xl flex flex-col justify-between"
        >
          <motion.img
            initial={{ y: 50, opacity: 0 }}
            whileInView={{ y: 0, opacity: 1 }}
            transition={{ duration: 1 }}
            whileHover={{ scale: 1.05 }}
            src={yellowCase}
            alt=""
            className="w-full h-[220px] object-contain"
          />

          <div className="flex gap-2 justify-center py-2">
            {["#e5d15d", "#7b836a", "#aebfd7", "#a69ac7", "#f3d2a4"].map(
              (c, i) => (
                <motion.div
                  key={i}
                  initial={{ scale: 0 }}
                  whileInView={{ scale: 1 }}
                  transition={{ delay: i * 0.1 }}
                  whileHover={{ scale: 1.5 }}
                  style={{ backgroundColor: c }}
                  className="w-3 h-3 rounded-full"
                />
              )
            )}
          </div>

          <div>
            <motion.p
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              className="text-[#bf4800] text-[14px] mb-3"
            >
              New
            </motion.p>

            <h4 className="text-[18px] font-semibold text-[#1d1d1f]">
              iPhone 14 Silicone Case with MagSafe - Canary Yellow
            </h4>

            <p className="text-[16px] mt-6">$49.00</p>
          </div>
        </motion.div>

        {/* PRODUCT CARD 2 */}
        <motion.div
          variants={cardVariants}
          initial="hiddenRight"
          whileInView="visible"
          transition={{ delay: 0.4 }}
          whileHover={{
            rotate: 1,
            y: -8,
          }}
          className="w-full max-w-[313px] h-[500px] bg-[#f5f5f7] rounded-[18px] p-8 shadow-xl flex flex-col justify-between"
        >
          <motion.img
            initial={{ x: 60, opacity: 0 }}
            whileInView={{ x: 0, opacity: 1 }}
            transition={{ duration: 1 }}
            whileHover={{ scale: 1.05 }}
            src={inkCase}
            alt=""
            className="w-full h-[220px] object-contain"
          />

          <div className="flex gap-2 justify-center py-2">
            {["#7d5144", "#4d5b57", "#646775", "#4d4d4d", "#f58245"].map(
              (c, i) => (
                <motion.div
                  key={i}
                  initial={{ scale: 0 }}
                  whileInView={{ scale: 1 }}
                  transition={{ delay: i * 0.1 }}
                  whileHover={{ scale: 1.5 }}
                  style={{ backgroundColor: c }}
                  className="w-3 h-3 rounded-full"
                />
              )
            )}
          </div>

          <div>
            <h4 className="text-[18px] font-semibold text-[#1d1d1f]">
              iPhone 14 Pro Leather Case with MagSafe - Ink
            </h4>

            <p className="text-[16px] mt-6">$59.00</p>
          </div>
        </motion.div>

        {/* HALF CARD */}
        <motion.div
          variants={cardVariants}
          initial="hiddenRight"
          whileInView="visible"
          transition={{ delay: 0.6 }}
          className="hidden xl:flex w-[180px] h-[500px] bg-[#f5f5f7] rounded-[18px] p-8 shadow-xl flex-col justify-between overflow-hidden"
        >
          <motion.img
            initial={{ x: 40, opacity: 0 }}
            whileInView={{ x: 0, opacity: 1 }}
            transition={{ duration: 1 }}
            src={greenCase}
            alt=""
            className="w-[220px] h-[220px] object-contain -ml-10"
          />

          <div>
            <h4 className="text-[18px] font-semibold text-[#1d1d1f]">
              iPhone Leather Wallet with MagSafe - Forest Green
            </h4>

            <p className="text-[16px] mt-6">$59.00</p>
          </div>
        </motion.div>
      </div>
    </section>
  );
}