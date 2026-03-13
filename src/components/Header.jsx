import { motion, AnimatePresence } from "framer-motion";
import {
  Search,
  ShoppingBag,
  Menu,
  X,
} from "lucide-react";
import { useState } from "react";

export default function Header() {
  const [mobileOpen, setMobileOpen] = useState(false);

  const navItems = [
    "Store",
    "Mac",
    "iPad",
    "iPhone",
    "Watch",
    "AirPods",
    "TV & Home",
    "Entertainment",
    "Accessories",
    "Support",
  ];

  const containerVariants = {
    hidden: {},
    visible: {
      transition: {
        staggerChildren: 0.08,
      },
    },
  };

  const itemVariants = {
    hidden: {
      opacity: 0,
      x: -60,
    },
    visible: {
      opacity: 1,
      x: 0,
      transition: {
        type: "spring",
        stiffness: 120,
      },
    },
  };

  return (
    <header className="w-full bg-white fixed top-0 left-0 z-50 border-b border-gray-200 shadow-sm overflow-hidden">

      {/* HEADER */}
      <motion.div
        initial="hidden"
        animate="visible"
        variants={containerVariants}
        className="max-w-[998px] h-[44px] mx-auto flex items-center justify-between px-4"
      >

        {/* LOGO */}
        <motion.div
          variants={itemVariants}
          whileHover={{
            scale: 1.12,
            rotate: 2,
            backgroundColor: "#f5f5f7",
          }}
          className="w-[48px] h-[44px] flex items-center justify-center cursor-pointer rounded-md"
        >
          <svg
            height="18"
            viewBox="0 0 14 18"
            fill="black"
          >
            <path d="M11.2 9.5c0-2.2 1.8-3.3 1.9-3.4-1-1.5-2.7-1.7-3.3-1.7-1.4-.1-2.7.8-3.4.8-.7 0-1.8-.8-3-.8C1.3 4.4 0 5.7 0 8c0 2.4 1.8 4.8 2.6 5.9.8 1.1 1.8 2.3 3.1 2.2 1.2-.1 1.7-.8 3.1-.8s1.8.8 3.1.8c1.3 0 2.1-1.1 2.9-2.2.9-1.2 1.2-2.4 1.2-2.5-.1 0-2.3-.9-2.3-3.9z" />
          </svg>
        </motion.div>

        {/* DESKTOP NAV */}
        <nav className="hidden lg:flex items-center flex-1 justify-center">
          {navItems.map((item, index) => (
            <motion.button
              key={index}
              initial={{ opacity: 0, y: -20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{
                delay: index * 0.08,
              }}
              whileHover={{
                scale: 1.08,
                backgroundColor: "#f5f5f7",
              }}
              className="h-[44px] px-[14px] text-[12px] font-medium rounded-md"
            >
              {item}
            </motion.button>
          ))}
        </nav>

        {/* DESKTOP ICONS */}
        <div className="hidden lg:flex items-center gap-3">

          <motion.div
            initial={{ opacity: 0, x: 60 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.7 }}
            whileHover={{ scale: 1.15 }}
            className="w-[32px] h-[32px] flex items-center justify-center"
          >
            <Search size={15} />
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 80 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.8 }}
            whileHover={{ scale: 1.15 }}
            className="w-[32px] h-[32px] flex items-center justify-center relative"
          >
            <ShoppingBag size={14} />
            <span className="absolute -top-1 -right-1 w-2 h-2 bg-black rounded-full animate-pulse"></span>
          </motion.div>
        </div>

        {/* MOBILE BUTTON */}
        <motion.button
          variants={itemVariants}
          className="lg:hidden"
          onClick={() => setMobileOpen(!mobileOpen)}
        >
          {mobileOpen ? <X size={20} /> : <Menu size={20} />}
        </motion.button>
      </motion.div>

      {/* MOBILE MENU */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial="hidden"
            animate="visible"
            exit="hidden"
            variants={containerVariants}
            className="lg:hidden bg-white border-t border-gray-200"
          >
            {navItems.map((item, index) => (
              <motion.div
                key={index}
                variants={itemVariants}
                whileHover={{
                  x: 10,
                  backgroundColor: "#f5f5f7",
                }}
                className="px-6 py-4 text-sm border-b border-gray-100 cursor-pointer"
              >
                {item}
              </motion.div>
            ))}

            <motion.div
              variants={itemVariants}
              className="flex gap-4 px-6 py-4"
            >
              <Search size={18} />
              <ShoppingBag size={18} />
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}