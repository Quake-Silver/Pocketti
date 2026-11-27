import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import Button from "./ui/Button";

const navVariants = {
  hidden: {
    y: "-100%",
    opacity: 0,
  },
  visible: {
    y: 0,
    opacity: 1,
    transition: {
      duration: 1,
      ease: "easeInOut",
    },
  },
};

const links = [
  { label: "Documentation", href: "#documentation" },
  { label: "Features", href: "#features" },
  { label: "Support", href: "#faq" },
];

const Navbar = () => {
  const [open, setOpen] = useState(false);

  // Close the mobile menu if the screen grows past the mobile breakpoint
  useEffect(() => {
    const mq = window.matchMedia("(min-width: 768px)");
    const close = () => mq.matches && setOpen(false);
    mq.addEventListener("change", close);
    return () => mq.removeEventListener("change", close);
  }, []);

  return (
    <motion.nav
      className="wrap relative z-50 bg-white px-5 lg:px-14 xl:px-[100px] py-5 flexBetween"
      variants={navVariants}
      initial="hidden"
      animate="visible"
    >
      <a href="#top" aria-label="Pocketti home">
        <img src="icons/webLogo.svg" alt="Pocketti" />
      </a>
      <div className="gap-10 lg:gap-20 hidden md:flexCenter">
        <ul className="flexCenter gap-6 lg:gap-8">
          {links.map((link) => (
            <li
              key={link.label}
              className="font-aeonik font-medium text-base text-grey"
            >
              <a href={link.href} className="link-underline">
                {link.label}
              </a>
            </li>
          ))}
        </ul>
        <a href="#download">
          <Button text="Download App" />
        </a>
      </div>
      <button
        type="button"
        className="md:hidden p-2 -mr-2"
        aria-label={open ? "Close menu" : "Open menu"}
        aria-expanded={open}
        aria-controls="mobile-menu"
        onClick={() => setOpen((v) => !v)}
      >
        {open ? (
          <svg width="24" height="24" viewBox="0 0 24 24" fill="none" aria-hidden="true">
            <path d="M6 6l12 12M18 6L6 18" stroke="#6A6A70" strokeWidth="2" strokeLinecap="round" />
          </svg>
        ) : (
          <img src="icons/menu.svg" alt="" />
        )}
      </button>
      <AnimatePresence>
        {open && (
          <motion.div
            id="mobile-menu"
            initial={{ opacity: 0, y: -8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            transition={{ duration: 0.2 }}
            className="md:hidden absolute left-0 right-0 top-full bg-white border-b border-[#EDEDED] shadow-[0_12px_24px_-12px_rgba(48,26,17,0.15)] px-5 pb-6"
          >
            <ul className="flex flex-col">
              {links.map((link) => (
                <li key={link.label} className="border-b border-[#F2F2F2]">
                  <a
                    href={link.href}
                    onClick={() => setOpen(false)}
                    className="block py-4 font-medium text-base text-black"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
            <a
              href="#download"
              onClick={() => setOpen(false)}
              className="btn-primary mt-5 block w-full text-center px-6 py-3 rounded-[32px] text-base"
            >
              Download App
            </a>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.nav>
  );
};

export default Navbar;
