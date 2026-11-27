import { motion, useAnimation, useInView } from "framer-motion";
import { useEffect, useRef } from "react";

const Pvariants = {
  hidden: { opacity: 0, y: 24 },
  visible: { opacity: 1, y: 0 },
};

const moreInfo = [
  {
    title: "Super-fast",
    icon: "icons/bolt.svg",
    text: "We process transactions automatically in real-time, these transactions occur seamlessly and swiftly, transcending geographical boundaries and time zones",
  },
  {
    title: "Top-security",
    icon: "icons/lock-on.svg",
    text: "We use the highest standards of encryption to protect sensitive financial data. Your data is for you and you only. We will never sell your data.",
  },
  {
    title: "Budget control",
    icon: "icons/chart.svg",
    text: "We help you effectively manage your expenses and income, you can ensure that your financial resources are allocated wisely and in line with your priorities.",
  },
  {
    title: "24/7 customer care",
    icon: "icons/phone-call.svg",
    text: "Whether it's day or night, weekday or weekend, having access to round-the-clock customer support ensures that your needs are always met promptly and efficiently.",
  },
];

const MoreReason = () => {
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
    <section className=" bg-moreRbgLine bg-cover bg-center">
      <div className="wrap py-20 px-5 md:py-[100px] lg:px-14 xl:px-[100px] flex flex-col lg:flex-row lg:justify-between gap-8 xl:gap-[125px]">
        <div className="flexStart gap-10 lg:gap-20 flex-col lg:flex-1 lg:max-w-[610px]">
          <div
            ref={ref}
            className="flexStart relative overflow-hidden gap-4 flex-col"
          >
            <motion.div
              variants={Pvariants}
              initial="hidden"
              animate={mainControls}
              transition={{
                delay: 0.0,
                duration: 0.6,
                ease: [0.16, 1, 0.3, 1],
              }}
              className="flexCenter"
            >
              <p className="text-base font-normal text-primary">
                More reasons to use Pocketti
              </p>
              <img src="icons/smile.svg" alt="" />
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
              className="w-full md:max-w-[505px] text-3xl md:text-[40px] font-medium md:leading-[48px] md:tracking-[-1%] text-black"
            >
              Centralized and accessible hub for managing your finances with
              ease.
            </motion.h2>
          </div>
          <div className="group cursor-pointer w-full h-[380px] md:h-[470px] md:rounded-2xl lg:h-[570px] rounded relative overflow-hidden lg:rounded-[32px] isolate">
            <div
              aria-hidden="true"
              className="absolute inset-0 -z-10 bg-moreImg bg-center bg-cover transition-transform duration-700 ease-out group-hover:scale-[1.04]"
            ></div>
            <div className="absolute px-4 py-2 gap-2 w-fit bottom-5 left-2 flexCenter">
              <span className="relative flexCenter shrink-0">
                <span
                  aria-hidden="true"
                  className="absolute inset-0 rounded-full bg-white/40 animate-[ping_2.4s_cubic-bezier(0,0,0.2,1)_infinite]"
                ></span>
                <img
                  src="icons/icon-park-solid_play.svg"
                  alt=""
                  className="relative transition-transform duration-200 ease-out group-hover:scale-110"
                />
              </span>
              <p className="text-base font-medium leading-[19.2px] text-white">
                Play this video
                <span className="block">To see why we built Pocketti</span>
              </p>
            </div>
          </div>
        </div>
        <div className="flex flex-col gap-10">
          {moreInfo.map(({ title, icon, text }, i) => (
            <MoreItem key={title} title={title} icon={icon} text={text} index={i} />
          ))}
        </div>
      </div>
    </section>
  );
};

export default MoreReason;

const MoreItem = ({
  title,
  icon,
  text,
  index,
}: {
  text: string;
  icon: string;
  title: string;
  index: number;
}) => {
  const ease = [0.16, 1, 0.3, 1] as const;
  return (
    <motion.div
      initial={{ opacity: 0, y: 16 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.6 }}
      transition={{ duration: 0.5, delay: index * 0.1, ease }}
      className="group flexStart flex-col gap-4"
    >
      <img
        src={icon}
        alt=""
        className="p-2 bg-[#FCE6DD] ml-[10px] rounded-[8px] transition-transform duration-200 ease-out group-hover:-translate-y-0.5 group-hover:rotate-[-6deg]"
      />
      <div className="flex gap-2">
        <motion.span
          initial={{ scaleY: 0 }}
          whileInView={{ scaleY: 1 }}
          viewport={{ once: true, amount: 0.6 }}
          transition={{ duration: 0.4, delay: index * 0.1 + 0.2, ease }}
          className="w-[2px] h-[30px] rounded bg-primary origin-top"
        ></motion.span>
        <h2 className="text-[20px] font-normal leading-[30px] tracking-[-1%] text-black">
          {title}
        </h2>
      </div>
      <p className="para font-normal text-grey ml-[10px] max-w-[390px]">
        {text}
      </p>
    </motion.div>
  );
};
