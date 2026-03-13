import { motion } from "framer-motion";

export default function LegalNotesSection() {
  const notes = [
    "* Pricing for iPhone 14 and iPhone 14 Plus includes a $30 connectivity discount that requires activation with AT&T, T-Mobile, or Verizon.",
    "^ Compatible hardware and software required. Not all content available in Spatial Audio with Dolby Atmos.",
    "1. AT&T iPhone 14 Special Deal: Monthly price reflects net monthly payment, after application of AT&T trade-in credit over 36 months.",
    "AT&T iPhone 13 Special Deal: Buy an iPhone 13 128 GB and get $370 in bill credits applied over 36 months.",
    "AT&T iPhone SE Special Deal: Buy an iPhone SE 64 GB and get $250 in bill credits applied over 36 months.",
    "T-Mobile Special Deal: Monthly price reflects net monthly payment after application of T-Mobile trade-in credit.",
    "T-Mobile iPhone 13 Special Deal: Monthly price reflects net monthly payment after application of T-Mobile trade-in credit.",
    "Verizon iPhone 14 Special Deal: Monthly price reflects net monthly payment after application of Verizon trade-in credit.",
    "Verizon iPhone 13 Special Deal: Monthly price reflects net monthly payment after application of Verizon trade-in credit.",
    "2. Trade-in values will vary based on condition, year, and configuration of your eligible trade-in device.",
    "3. Apple Card Monthly Installments (ACMI) is a 0% APR payment option available only in the U.S.",
    "4. Program available for iPhone 14 and iPhone 14 Pro.",
    "5. Special pricing available to qualified customers.",
    "6. Offer available to new subscribers who purchase an eligible device after September 7, 2022.",
    "Apple Fitness+ requires iOS 14.3 or later, iPadOS 14.3 or later, watchOS 7.2 or later.",
    "Apple Fitness+ requires iPhone 8 or later or Apple Watch Series 3 or later paired with iPhone 6s or later.",
    "†† We approximate your location from your internet IP address."
  ];

  return (
    <section className="w-full bg-[#f5f5f7] pt-14 pb-20 overflow-hidden border-t border-[#d2d2d7]">

      <div className="max-w-[980px] mx-auto px-4 md:px-6">

        {notes.map((text, index) => (
          <motion.p
            key={index}
            initial={{ opacity: 0, y: 12 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{
              duration: 0.5,
              delay: index * 0.04,
            }}
            viewport={{ once: true }}
            className="text-[12px] leading-[1.45] text-[#6e6e73] mb-4"
          >
            {text}
          </motion.p>
        ))}
      </div>
    </section>
  );
}