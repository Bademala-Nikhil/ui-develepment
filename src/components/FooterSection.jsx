import { motion } from "framer-motion";
import { Apple, ChevronRight } from "lucide-react";

export default function FooterSection() {
  const footerColumns = [
    {
      title: "Shop and Learn",
      links: [
        "Store",
        "Mac",
        "iPad",
        "iPhone",
        "Watch",
        "AirPods",
        "TV & Home",
        "AirTag",
        "Accessories",
        "Gift Cards",
      ],
    },
    {
      title: "Account",
      links: [
        "Manage Your Apple ID",
        "Apple Store Account",
        "iCloud.com",
      ],
    },
    {
      title: "Apple Store",
      links: [
        "Find a Store",
        "Genius Bar",
        "Today at Apple",
        "Apple Camp",
        "Apple Store App",
        "Refurbished and Clearance",
        "Financing",
        "Apple Trade In",
        "Order Status",
        "Shopping Help",
      ],
    },
    {
      title: "For Business",
      links: [
        "Apple and Business",
        "Shop for Business",
      ],
    },
    {
      title: "Apple Values",
      links: [
        "Accessibility",
        "Education",
        "Environment",
        "Inclusion and Diversity",
        "Privacy",
        "Supplier Responsibility",
      ],
    },
  ];

  return (
    <footer className="w-full bg-[#f5f5f7] pt-8 pb-10 overflow-hidden">

      <div className="max-w-[1024px] mx-auto px-4">

        {/* TOP BREADCRUMB */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 1 }}
          className="flex flex-wrap items-center gap-3 text-[14px] text-[#6e6e73] pb-6 border-b border-[#d2d2d7]"
        >
          <Apple size={16} />

          <ChevronRight size={14} />

          <span>Apple Store Online</span>

          <ChevronRight size={14} />

          <span>Shop iPhone</span>
        </motion.div>

        {/* FOOTER LINKS */}
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-8 pt-8 pb-10">

          {footerColumns.map((col, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ delay: i * 0.1 }}
            >
              <h4 className="text-[14px] font-semibold text-[#1d1d1f] mb-4">
                {col.title}
              </h4>

              <div className="space-y-3">
                {col.links.map((link, index) => (
                  <motion.p
                    key={index}
                    whileHover={{ x: 3 }}
                    className="text-[14px] text-[#424245] hover:underline cursor-pointer"
                  >
                    {link}
                  </motion.p>
                ))}
              </div>
            </motion.div>
          ))}
        </div>

        {/* BOTTOM */}
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          transition={{ delay: 0.4 }}
          className="border-t border-[#d2d2d7] pt-6 text-[13px] text-[#6e6e73]"
        >
          <p className="mb-4">
            More ways to shop:{" "}
            <span className="text-[#0066cc] hover:underline cursor-pointer">
              Find an Apple Store
            </span>{" "}
            or{" "}
            <span className="text-[#0066cc] hover:underline cursor-pointer">
              other retailer
            </span>{" "}
            near you. Or call 1-800-MY-APPLE.
          </p>

          <div className="flex flex-col md:flex-row md:justify-between gap-4">

            <div className="flex flex-wrap gap-4">
              <span>Copyright © 2023 Apple Inc. All rights reserved.</span>

              <span className="hover:underline cursor-pointer">
                Privacy Policy
              </span>

              <span className="hover:underline cursor-pointer">
                Terms of Use
              </span>

              <span className="hover:underline cursor-pointer">
                Sales and Refunds
              </span>

              <span className="hover:underline cursor-pointer">
                Legal
              </span>

              <span className="hover:underline cursor-pointer">
                Site Map
              </span>
            </div>

            <span>United States</span>
          </div>
        </motion.div>
      </div>
    </footer>
  );
}