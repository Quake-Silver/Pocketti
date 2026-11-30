const Action = () => {
  return (
    <section id="download" className="wrap px-5 pb-16 lg:px-14 lg:pb-[100px] xl:px-[100px]">
      <div className="relative isolate overflow-hidden bg-actionBg bg-center bg-cover rounded-2xl md:rounded-[32px] px-5 py-10 md:px-10 xl:py-[85px] xl:px-[182px]">
        {/* Soft orange glows drifting behind the content */}
        <div aria-hidden="true" className="pointer-events-none absolute inset-0 -z-10">
          <span className="absolute -top-[30%] -left-[15%] w-[70%] md:w-[55%] aspect-square rounded-full mix-blend-screen opacity-70 bg-[radial-gradient(circle,rgba(255,170,133,0.55)_0%,rgba(255,170,133,0)_65%)] animate-blob-a will-change-transform"></span>
          <span className="absolute -bottom-[35%] -right-[15%] w-[75%] md:w-[60%] aspect-square rounded-full mix-blend-screen opacity-60 bg-[radial-gradient(circle,rgba(239,131,84,0.6)_0%,rgba(239,131,84,0)_65%)] animate-blob-b will-change-transform"></span>
          <span className="absolute top-1/2 left-1/2 w-[55%] md:w-[40%] aspect-square rounded-full mix-blend-screen opacity-50 bg-[radial-gradient(circle,rgba(255,196,160,0.45)_0%,rgba(255,196,160,0)_65%)] animate-blob-c will-change-transform"></span>
        </div>
        <div className="flexCenter flex-col gap-5 md:gap-[50px]">
          <div className="flexCenter flex-col gap-10">
            <div className="flexCenter flex-col gap-4">
              <h2 className="text-4xl md:text-[64px] w-full md:leading-[76.8px] md:tracking-[-1%] text-center text-white font-medium text-balance">
                Ready to enjoy a stress-free life
              </h2>
              <p className="max-w-[707px] para text-white text-center">
                Get a download link to download the Pocketti app on your phone
                number or scan the QR code to enjoy peace of mind and
                convenience like never before.
              </p>
            </div>
            <form
              onSubmit={(e) => e.preventDefault()}
              className="flex flex-col sm:flex-row sm:items-center gap-3 sm:gap-2 w-full lg:w-[603px] sm:p-2 sm:pl-0 sm:rounded-[72px] sm:bg-[#B1826F] transition-shadow duration-200 sm:focus-within:ring-2 sm:focus-within:ring-white/50"
            >
              <label htmlFor="cta-phone" className="sr-only">
                Phone number
              </label>
              <input
                id="cta-phone"
                type="tel"
                inputMode="tel"
                autoComplete="tel"
                placeholder="Enter phone number"
                className="min-w-0 flex-1 px-5 py-4 sm:px-6 md:py-5 rounded-[72px] w-full bg-[#B1826F] text-white placeholder:text-white/80 focus:outline-none transition-shadow duration-150 focus:ring-2 focus:ring-white/60 sm:focus:ring-0 text-base font-medium leading-6 tracking-[-2%]"
              />
              <button
                type="submit"
                className="btn-primary shrink-0 whitespace-nowrap px-6 py-3 md:py-4 rounded-[32px] text-base"
              >
                Send download link
              </button>
            </form>
          </div>
          <div className="flexCenter flex-row md:flex-row w-full lg:w-[876px] border-t border-[#EDEDED1F] pt-8 gap-5 md:gap-10">
            <h2 className="text-white font-bold text-[20px] leading-[30px] tracking-[-1%] whitespace-nowrap">
              Get Pocketti
            </h2>
            <div className="flexCenter gap-4 md:gap-8">
              <div className="p-[5px] md:p-[10px] rounded-[10px] cursor-pointer bg-[#FFAA85] flexCenter transition-transform duration-150 ease-out hover:-translate-y-0.5 hover:scale-105 active:scale-95" title="Open Pocketti">
                <img src="icons/wallet.svg" alt="Open Pocketti" />
              </div>
              <div className="p-[5px] md:p-[10px] rounded-[10px] cursor-pointer bg-[#FFAA85] flexCenter transition-transform duration-150 ease-out hover:-translate-y-0.5 hover:scale-105 active:scale-95">
                <img src="icons/action-qr-code.svg" alt="Scan QR code to download" />
              </div>

            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Action;
