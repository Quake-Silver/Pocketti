import { motion, useAnimation, useInView } from "framer-motion";
import { useEffect, useRef } from "react";
import { CheckCheck } from "lucide-react";

const faqs = [
  {
    q: "What is Pocketti?",
    a: "Pocketti is an innovative digital payment platform designed for seamlessly managing your core financial tasks. With Pocketti, you can effortlessly handle payments, savings, expenditures, investments, and earnings across multiple currencies.",
  },
  {
    q: "How do I start using Pocketti?",
    a: "Download the Pocketti app on the Play Store or App Store, complete registration in two minutes, and start transacting and making boss financial moves with Pocketti.",
  },
  {
    q: "In which countries is Pocketti available?",
    a: "Pocketti can be downloaded and used from any part of the world.",
  },
];

const Pvariants = {
  hidden: { opacity: 0, y: 24 },
  visible: { opacity: 1, y: 0 },
};

const FAQ = () => {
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
    <section id="faq" className="wrap px-5 xl:px-[100px] lg:px-14 py-16 lg:py-[100px]">
      <div ref={ref} className="flex flex-col gap-10 md:gap-20">
        <div className="flexStart relative overflow-hidden gap-2 flex-col">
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
              Frequently Asked Questions
            </p>
            <img src="icons/question-mark.svg" alt="" />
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
            Discover answers to common questions about Pocketti
          </motion.h2>
        </div>
        <div className="bg-[#FAFAFA] border border-[#F2F2F2] rounded-2xl md:rounded-[32px] p-4 sm:p-6 md:p-10 flex flex-col gap-6 md:gap-8">
          {faqs.map(({ q, a }, i) => (
            <div key={q} className="flex flex-col gap-4">
              <motion.div
                initial={{ opacity: 0, y: 12, scale: 0.98 }}
                whileInView={{ opacity: 1, y: 0, scale: 1 }}
                viewport={{ once: true, amount: 0.8 }}
                transition={{ duration: 0.35, delay: i * 0.15, ease: "easeOut" }}
                className="flex items-start gap-3 max-w-[95%] sm:max-w-[85%] md:max-w-[60%] origin-bottom-left"
              >
                <img src="icons/userchat_1.svg" alt="" className="w-8 h-8 shrink-0" />
                <div className="flex flex-col gap-1">
                  <h3 className="bg-white border border-[#EDEDED] rounded-lg rounded-tl-none px-3 py-2 md:px-4 md:py-3 text-sm md:text-base font-medium text-grey1">
                    {q}
                  </h3>
                  <span className="flex items-center gap-1 text-xs text-grey">
                    <CheckCheck size={14} aria-hidden="true" /> Question
                  </span>
                </div>
              </motion.div>
              <motion.div
                initial={{ opacity: 0, y: 12, scale: 0.98 }}
                whileInView={{ opacity: 1, y: 0, scale: 1 }}
                viewport={{ once: true, amount: 0.8 }}
                transition={{ duration: 0.35, delay: i * 0.15 + 0.35, ease: "easeOut" }}
                className="flex items-start justify-end gap-3 ml-auto max-w-[95%] sm:max-w-[85%] md:max-w-[65%] origin-bottom-right"
              >
                <div className="flex flex-col items-end gap-1">
                  <p className="bg-white border border-[#EDEDED] rounded-lg rounded-tr-none px-3 py-2 md:px-4 md:py-3 text-sm md:text-base text-grey">
                    {a}
                  </p>
                  <span className="flex items-center gap-1 text-xs text-primary">
                    <CheckCheck size={14} aria-hidden="true" /> Answer
                  </span>
                </div>
                <img src="icons/pocket_1.svg" alt="" className="w-8 h-8 shrink-0" />
              </motion.div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default FAQ;
