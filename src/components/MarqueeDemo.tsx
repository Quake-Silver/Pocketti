import { cn } from "@/lib/utils";
import Marquee from "@/components/ui/marquee";

const reviews = [
  {
    name: "Chiamaka Okafor",
    body: "Pocketti has really helped me save better. My rent money finally stays put.",
    color: "#EF8354",
  },
  {
    name: "Tunde Bakare",
    body: "Great app design that keeps improving. I love it!",
    color: "#301A11",
  },
  {
    name: "Aisha Bello",
    body: "Paying my DSTV and electricity bills now takes less than a minute.",
    color: "#B1826F",
  },
  {
    name: "Emeka Nwosu",
    body: "Makes me genuinely enjoy tracking my finances when it used to be a chore.",
    color: "#FFAA85",
  },
  {
    name: "Funmilayo Adeyemi",
    body: "I sent money to my sister in London in seconds. No stress at all.",
    color: "#EF8354",
  },
  {
    name: "Ibrahim Musa",
    body: "Can't wait for the new updates. Every release adds something useful.",
    color: "#301A11",
  },
  {
    name: "Ngozi Eze",
    body: "Pocketti has changed the way I bank. I'm actually excited about my finances.",
    color: "#B1826F",
  },
  {
    name: "Segun Ogunleye",
    body: "My customers pay me through my Pocketti link. No more sharing account numbers.",
    color: "#FFAA85",
  },
  {
    name: "Halima Abubakar",
    body: "Love this app! It makes saving a breeze. Such a well-designed app.",
    color: "#EF8354",
  },
  {
    name: "Kelechi Obi",
    body: "It's functional, beautiful, and gains new features all the time.",
    color: "#301A11",
  },
  {
    name: "Yetunde Alabi",
    body: "The spend tracker showed me exactly where my salary was going.",
    color: "#B1826F",
  },
];

const firstRow = reviews.slice(0, 4);
const secondRow = reviews.slice(4, 8);
const thirdRow = reviews.slice(8);

const initials = (name: string) =>
  name
    .split(" ")
    .map((part) => part[0])
    .join("")
    .slice(0, 2);

const ReviewCard = ({
  color,
  name,
  body,
}: {
  color: string;
  name: string;
  body: string;
}) => {
  return (
    <figure
      className={cn(
        "relative max-w-[389px] flexStart flex-col gap-[14px] cursor-pointer overflow-hidden rounded-[8px] border p-4",
        "border-[#E8E8E8] bg-white transition-[border-color,box-shadow,transform] duration-200 ease-out hover:border-[#F3C9B6] hover:-translate-y-0.5 hover:shadow-[0_12px_28px_-16px_rgba(48,26,17,0.25)]",
        "dark:border-gray-50 dark:bg-gray-50 dark:hover:bg-gray-50"
      )}
    >
      <div className="flex flex-row items-center gap-2">
<span
          aria-hidden="true"
          className="rounded-full w-[30px] h-[30px] shrink-0 flexCenter text-white text-xs font-medium"
          style={{ backgroundColor: color }}
        >
          {initials(name)}
        </span>
        <div className="flex flex-col">
          <figcaption className="text-base text-[#000000] font-medium dark:text-white">
            {name}
          </figcaption>
        </div>
      </div>
      <p className="text-grey font-normal text-[18px] leading-5 tracking-tight italic max-w-[358px]">
        <q>{body}</q>
      </p>
    </figure>
  );
};

export function MarqueeDemo() {
  return (
    <div className="relative flex w-full flex-col gap-6 md:gap-8 items-center justify-center overflow-hidden py-4">
      <Marquee pauseOnHover className="[--duration:29s]">
        {firstRow.map((review) => (
          <ReviewCard key={review.name} {...review} />
        ))}
      </Marquee>
      <Marquee reverse pauseOnHover className="[--duration:25s]">
        {secondRow.map((review) => (
          <ReviewCard key={review.name} {...review} />
        ))}
      </Marquee>
      <Marquee pauseOnHover className="[--duration:27s]">
        {thirdRow.map((review) => (
          <ReviewCard key={review.name} {...review} />
        ))}
      </Marquee>
      <div className="pointer-events-none absolute inset-y-0 left-0 w-[10%] bg-gradient-to-r from-[#fafafa]"></div>
      <div className="pointer-events-none absolute inset-y-0 right-0 w-[10%] bg-gradient-to-l from-[#fafafa]"></div>
    </div>
  );
}
