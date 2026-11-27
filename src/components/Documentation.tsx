import { motion, useAnimation, useInView } from "framer-motion";
import Button from "./ui/Button";
import { useEffect, useRef } from "react";

const Pvariants = {
  hidden: { opacity: 0, y: 24 },
  visible: { opacity: 1, y: 0 },
};

const Documentation = () => {
  const mainControls = useAnimation();

  const ref = useRef(null);
  const isInView = useInView(ref, { once: true });

  useEffect(() => {
    if (isInView) {
      mainControls.start("visible");
    } else {
      mainControls.start("hidden");
    }
  }, [isInView, mainControls]);

  return (
    <section id="documentation" className="wrap py-16 px-5 lg:pt-[40px] lg:pb-[100px] lg:px-14 xl:px-[100px]">
      <div
        ref={ref}
        className="flex flex-col justify-center lg:justify-between lg:items-center  lg:flex-row gap-10  xl:gap-[125px]"
      >
        <div className="flexStart flex-col gap-8">
          <div className="flexStart relative overflow-hidden flex-col gap-4">
            <motion.div
              variants={Pvariants}
              initial="hidden"
              animate={mainControls}
              transition={{
                delay: 0.0,
                duration: 0.6,
                ease: [0.16, 1, 0.3, 1],
              }}
              className="flexCenter gap-1"
            >
              <p className="text-base font-normal text-primary">
                Documentation
              </p>
              <img src="icons/icon-park-solid_folder-code.svg" alt="" />
            </motion.div>
            <motion.h2
              variants={Pvariants}
              initial="hidden"
              animate={mainControls}
              transition={{
                delay: 0.08,
                duration: 0.6,
                ease: [0.16, 1, 0.3, 1],
              }}
              className="max-w-[505px] text-3xl md:text-[40px] font-medium md:leading-[48px] md:tracking-[-1%] text-black"
            >
              Powerful payments APIs for product teams
            </motion.h2>
            <motion.p
              variants={Pvariants}
              initial="hidden"
              animate={mainControls}
              transition={{
                delay: 0.16,
                duration: 0.6,
                ease: [0.16, 1, 0.3, 1],
              }}
              className="text-grey para max-w-[505px]"
            >
              Our developer guide helps developers learn how to build amazing
              payment experiences with Pocketti's APIs. Pocketti provides
              generic, low-level, secure, and PCI-compliant RESTful APIs which
              allow you to accept and make payments.
            </motion.p>
            <motion.div
              variants={Pvariants}
              initial="hidden"
              animate={mainControls}
              transition={{ delay: 0.24, duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
            >
              <Button text="See documentation" />
            </motion.div>
          </div>
          <div className="flex flex-col sm:flex-row gap-4 sm:gap-6">
            <Mark>
              <EachMark text="Register users in seconds" index={0} />
              <EachMark text="Collect authorization via SDK" index={1} />
            </Mark>
            <Mark>
              <EachMark text="Accept payments with one API call" index={2} />
              <EachMark text="Get real-time webhook updates" index={3} />
            </Mark>
          </div>
        </div>
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
          className="w-full max-w-[500px] lg:max-w-[540px] p-3 md:p-6 bg-[#f1f1f1] rounded-2xl md:rounded-[32px] shrink-0"
        >
          <img
            src="images/apiImg.svg"
            alt="Code sample calling the Pocketti payments API"
            className="w-full h-auto rounded-lg [mask-image:linear-gradient(to_bottom,black_85%,transparent)]"
          />
        </motion.div>
      </div>
    </section>
  );
};

export default Documentation;

const Mark = ({ children }: { children: React.ReactNode }) => {
  return <div className="flex flex-col gap-4">{children}</div>;
};

const EachMark = ({ text, index }: { text: string; index: number }) => {
  return (
    <motion.div
      initial={{ opacity: 0, x: -8 }}
      whileInView={{ opacity: 1, x: 0 }}
      viewport={{ once: true, amount: 0.8 }}
      transition={{ duration: 0.4, delay: 0.2 + index * 0.08, ease: "easeOut" }}
      className="flex gap-2"
    >
      <img src="icons/tick-circle.svg" alt="" className="w-5 h-5 shrink-0 mt-[2px]" />
      <p className="text-sm md:para text-grey">{text}</p>
    </motion.div>
  );
};
