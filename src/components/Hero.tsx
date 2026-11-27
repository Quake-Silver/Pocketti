import BoxReveal from "./ui/box-reveal";
import { motion } from "framer-motion";

const Hero = () => {
  return (
    <section id="top" className="bg-herobgLine bg-white bg-cover bg-center">
      <div className="wrap flex justify-between items-start lg:items-center flex-col lg:flex-row gap-y-10 lg:gap-x-10 px-5 py-20 lg:px-14 xl:px-[100px] xl:pt-[100px] xl:pb-[120px]">
        <div className="flexStart flex-col gap-8">
          <div className="flexStart flex-col gap-4 w-full lg:max-w-[600px]">
            <BoxReveal boxColor={"#301A11"} duration={1.5}>
              <h1 className="text-4xl lg:text-6xl xl:text-[64px] text-black font-bold md:tracking-[-0.01em] max-w-[505px] xl:max-w-full lg:leading-[60px] xl:leading-[76.8px]">
                Simplify digital payments and send money effortlessly
              </h1>
            </BoxReveal>
            <BoxReveal boxColor={"#301A11"} duration={1.5}>
              <p className="para text-grey max-w-[505px] xl:max-w-full">
                Streamline financial transactions with our user-friendly
                platform, making payments a breeze and show love by sending
                funds securely and swiftly to your cherished ones.
              </p>
            </BoxReveal>
          </div>
          <BoxReveal boxColor={"#301A11"} duration={1.5}>
            <div className="flex items-center py-3 px-4 gap-4 bg-[#FFECE7] border border-stroke rounded-xl md:rounded-2xl">
              <motion.img
                whileHover={{ scale: 1.8 }}
                src="icons/hero-qr.svg"
                alt="QR code to download Pocketti"
                className="hidden md:block p-[5px] border border-white bg-[#FFAA85] rounded"
              />
              <div className="flex items-start md:items-center flex-col gap-2">
                <p className="para md:para18 text-grey">
                  <span className="md:hidden">Download the Pocketti app</span>
                  <span className="hidden md:inline">
                    Scan to Download Pocketti App
                  </span>
                </p>
                <div className="flex flex-wrap gap-3">
                  <img src="icons/play-store.svg" alt="Get it on Google Play" className="cursor-pointer transition-transform duration-150 ease-out hover:-translate-y-0.5 active:scale-[0.97]" />
                  <img src="icons/apple-store.svg" alt="Download on the App Store" className="cursor-pointer transition-transform duration-150 ease-out hover:-translate-y-0.5 active:scale-[0.97]" />
                </div>
              </div>
            </div>
          </BoxReveal>
        </div>
        <div className="relative">
          <div className="heroImg bg-heroBg bg-cover bg-center rounded-[20px] border border-[#EFD654] w-full md:w-[457px]">
            <img
              src="images/hero-img.png"
              alt="hero-image"
              className="lg:px-4 lg:pb-6 rounded"
            />
          </div>
          <Alert name="slime" className="bottom-16 -right-10" floatDelay={0} />
          <Alert name="jade" className="top-36 -left-40" floatDelay={1.2} />
        </div>
      </div>
    </section>
  );
};

export default Hero;

const alertVariant = {
  hidden: {
    opacity: 0,
    scale: 0.8,
    y: 8,
  },
  visible: {
    scale: 1,
    opacity: 1,
    y: 0,
    transition: {
      delay: 2,
      duration: 0.5,
      ease: [0.34, 1.56, 0.64, 1],
    },
  },
};

interface AlertProps {
  name: string;
  className: string;
  floatDelay: number;
}

const Alert = ({ name, className, floatDelay }: AlertProps) => {
  return (
    <motion.div
      variants={alertVariant}
      initial="hidden"
      animate="visible"
      className={`xl:block absolute ${className} hidden`}
    >
      {/* Slow idle float so the toasts feel live without pulling focus */}
      <motion.div
        animate={{ y: [0, -6, 0] }}
        transition={{
          duration: 4,
          ease: "easeInOut",
          repeat: Infinity,
          delay: 2.5 + floatDelay,
        }}
        className="flex items-center gap-2 py-2 px-4 bg-white border border-[#DDDDDDDD] rounded-[8px] shadow-[0_8px_24px_-12px_rgba(48,26,17,0.2)]"
      >
        <img src="icons/check-circle.svg" alt="" />
        <div className="flexStart flex-col w-[150px]">
          <p className="text-grey1 text-[15px] font-medium leading-[22.5px] tracking-[-2%]">
            Money received
          </p>
          <p className="text-grey text-[13px] font-medium leading-[19.5px] tracking-[-2%]">
            <span className="text-[#00E484]">@{name}</span> sent you $1000
          </p>
        </div>
      </motion.div>
    </motion.div>
  );
};
