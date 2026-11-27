import { motion, useAnimation, useInView } from "framer-motion";
import { useEffect, useRef, useState } from "react";
import { AnimatePresence } from "framer-motion";
import { Check } from "lucide-react";

const Pvariants = {
  hidden: { opacity: 0, y: 24 },
  visible: { opacity: 1, y: 0 },
};

const Reason = () => {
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
    <div className="relative overflow-x-clip">
      <section
        id="features"
        ref={ref}
        className="py-20 px-5 md:py-[115px] lg:px-14 xl:px-[100px] bg-[#FAFAFA]"
      >
        <div className="inner flexStart gap-[47px] relative z-20 flex-col">
          <div className="flex w-full relative overflow-hidden">
            <div className="flexStart gap-4 overflow-hidden flex-col max-w-[505px]">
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
                <p className="text-base text-primary font-normal">
                  Why choose Pocketti
                </p>
                <img src="icons/thinkEmoji.svg" alt="" />
              </motion.div>
              <motion.h2
                variants={Pvariants}
                initial="hidden"
                animate={mainControls}
                transition={{
                  duration: 0.6,
                  ease: [0.16, 1, 0.3, 1],
                  delay: 0.08,
                }}
                className="text-3xl md:text-[40px] font-medium md:leading-[48px] md:tracking-[-0.01em] text-black"
              >
                Manage all your financial services within a single app
              </motion.h2>
              <motion.p
                variants={Pvariants}
                initial="hidden"
                animate={mainControls}
                // whileInView={{ x: 75 }}
                transition={{
                  duration: 0.6,
                  ease: [0.16, 1, 0.3, 1],
                  delay: 0.16,
                }}
                className="text-base font-normal tracking-[-1%] text-grey"
              >
                With our app, you can seamlessly access banking, payments, and
                investments. Simplify your financial life and stay in control
                with just a few taps.
              </motion.p>
            </div>
          </div>
          <div className="relative w-full">
          <div
            aria-hidden="true"
            className="hidden md:block md:bg-reasonbgLine bg-cover bg-center absolute left-1/2 -translate-x-1/2 w-screen h-[650px] -top-8 z-0"
          ></div>
          <div className="relative z-10 grid w-full grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-5 md:gap-y-[31px]">
            <div className="reason-box md:col-span-2">
              <div className=" w-[90%] md:max-w-[484px]">
                <h2 className="para18 lg:para24 text-black mb-2">
                  Global Payment
                </h2>
                <p className="para text-grey max-w[500px] mb:max-w-full">
                  Spend cross-border with ease and send money to your loved ones
                  overseas. Paying for international services are swift and
                  secure.
                </p>
              </div>
              <div className="w-full">
                <img src="images/global.svg" alt="Map of people sending money across countries" className="w-full h-auto" />
              </div>
            </div>
            <div className="reason-box">
              <div className="w-full">
                <img src="images/notification.svg" alt="Subscription renewal notifications" className="w-full h-auto" />
              </div>
              <div className="w-full md:max-w-[377px]">
                <h2 className="para18 lg:para24 text-black mb-2">
                  Bills Payment
                </h2>
                <p className="para text-grey max-w[500px] mb:max-w-full">
                  Pay your bills with ease using the app, pay for Spotify,
                  Netflix, Apple music, Amazon and so much more.
                </p>
              </div>
            </div>
            <div className="!bg-primary reason-box">
              <div className="flexCenter gap-5 md:gap-[47px] flex-col w-full">
                <div className="flexCenter gap-[14px] flex-col px-0  xl:px-6">
                  <div className="bg-white border border-[#F0F0F0] rounded-[8px] px-2 md:px-4 pb-4 max-w-full">
                    <h2 className="text-[14px] font-bold text-[#4F4F4F] pt-1 leading-6 tracking-[-1%]">
                      Payment link
                    </h2>
                    <div className="flex justify-between items-center p-2 rounded-[4px] bg-[#FFF2ED] gap-4 min-w-0">
                      <p className="text-[14px] truncate min-w-0 leading-[18px] max-w-[265px] tracking-[-1%] text-[#000000]">
                        pay.pocketti.com/tolu-adeyemi
                      </p>
                      <CopyButton value="https://pay.pocketti.com/tolu-adeyemi" />
                    </div>
                  </div>
                  <div className="flexCenter flex-col">
                    <img src="icons/qrcode_2.svg" alt="" className="p-[15px]" />
                    <p className="text-xs font-bold text-[#FFFFFFAB]">
                      Scan the QR code to pay
                    </p>
                  </div>
                </div>
                <div className="w-full md:max-w-[398px]">
                  <h2 className="para18 lg:para24 text-white mb-2">
                    Payment Links
                  </h2>
                  <p className="text-sm md:para text-white max-w[500px] mb:max-w-full">
                    Share your Pocketti link or QR code and get paid by friends,
                    family, or customers instantly, no account number needed.
                  </p>
                </div>
              </div>
            </div>
            <div className="reason-box md:col-span-2">
              <div className="w-full md:max-w-[726px]">
                <h2 className="para18 lg:para24 text-black mb-2">
                  Spend Tracking
                </h2>
                <p className="text-sm md:para text-grey max-w[500px] mb:max-w-full">
                  Gain insights into your spending habits with our Spend
                  Tracking feature. Monitor your expenses, categorize
                  transactions, and set budget goals all within our
                  user-friendly platform.
                </p>
              </div>
              <div className="w-full">
                <img src="images/chart.svg" alt="Spending chart" className="w-full h-auto" />
              </div>
            </div>
          </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Reason;

const CopyButton = ({ value }: { value: string }) => {
  const [copied, setCopied] = useState(false);

  const copy = async () => {
    try {
      await navigator.clipboard.writeText(value);
    } catch {
      /* clipboard blocked: still show feedback so the demo reads correctly */
    }
    setCopied(true);
    window.setTimeout(() => setCopied(false), 1600);
  };

  return (
    <button
      type="button"
      onClick={copy}
      aria-label={copied ? "Link copied" : "Copy payment link"}
      className="relative shrink-0 w-5 h-5 flexCenter rounded transition-transform duration-150 ease-out hover:scale-110 active:scale-90"
    >
      <AnimatePresence mode="wait" initial={false}>
        {copied ? (
          <motion.span
            key="done"
            initial={{ scale: 0.5, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            exit={{ scale: 0.5, opacity: 0 }}
            transition={{ duration: 0.15, ease: "easeOut" }}
            className="text-[#00B86B]"
          >
            <Check size={18} strokeWidth={2.5} />
          </motion.span>
        ) : (
          <motion.img
            key="copy"
            src="icons/copy_icon.svg"
            alt=""
            initial={{ scale: 0.5, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            exit={{ scale: 0.5, opacity: 0 }}
            transition={{ duration: 0.15, ease: "easeOut" }}
          />
        )}
      </AnimatePresence>
      <span role="status" className="sr-only">
        {copied ? "Copied" : ""}
      </span>
    </button>
  );
};
