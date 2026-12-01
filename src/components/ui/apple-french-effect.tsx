"use client";

// Même technique que apple-hello-effect.tsx : chaque tracé est dessiné avec pathLength.
// Tracés générés depuis la police monotrait EMS Allure (licence SIL OFL),
// dérivée d'Allura de Rob Leuschke.

import { motion, useReducedMotion } from "motion/react";

import { cn } from "@/lib/utils";

const strokes = [
  { d: "M588 568 L550 619 L499 672.2 L424 719.5 L364 732.1 L336 688 L348 609 L389 477 L370 508 L269 606 L162.3 694.3 L74.1 732.1 L30 684.9 L36.3 597 L127.6 490 L241 420 L323 395 L405 395 L417 408", duration: 0.244, delay: 0.0 },
  { d: "M181.5 180 L311 259", duration: 0.08, delay: 0.244 },
  { d: "M1022.2 392 L924.6 694.3 L821 943 L770 1101 L742 1120 L905.6 713.2 L952.9 738.4 L1082 688 L1205 616 L1255 524 L1265 452 L1224 405 L1136 430 L1069.5 477 L1012.8 553 L971.8 603 L905.6 719.5", duration: 0.35, delay: 0.324 },
  { d: "M1548 414 L1495 386 L1419.1 436 L1346.7 518 L1312.1 590 L1296.3 675.4 L1365.6 741.5 L1454 710.1 L1536 641 L1583 543 L1592 505 L1592 467 L1573 467", duration: 0.144, delay: 0.675 },
  { d: "M1520 593 L1536 650 L1567 678.6 L1608 675.4 L1649 641 L1712 568", duration: 0.08, delay: 0.818 },
  { d: "M1712.5 568 L1778.6 464 L1898 288 L1791.2 360 L1791.2 386 L1803.9 395 L2002 398 L1889 537 L1825.9 650 L1841.6 729 L1930 722.6 L2040 619 L2081 568", duration: 0.216, delay: 0.898 },
  { d: "M2081.5 568 L2131.9 527 L2166.5 490 L2223 414 L2296 294 L2330 241 L2296 234 L2122.4 600 L2106.7 684.9 L2131.9 729 L2210.6 722.6 L2305 641 L2371 568", duration: 0.2, delay: 1.115 },
  { d: "M2166.5 405 L2371 395", duration: 0.08, delay: 1.314 },
  { d: "M2469.1 581 L2551 540 L2620 502 L2655 445 L2642 401 L2583 395 L2466 464 L2418.8 499 L2368.4 559 L2336.9 612 L2330.6 662.8 L2352.6 706.9 L2434.5 741.5 L2573 706.9 L2617 669.1 L2680 616 L2718 568", duration: 0.187, delay: 1.394 },
  { d: "M2677 143 L2547 222", duration: 0.08, delay: 1.582 },
  { d: "M2815.1 581 L2897 540 L2966 502 L3001 445 L2988 401 L2929 395 L2812 464 L2764.8 499 L2714.4 559 L2682.9 612 L2676.6 662.8 L2698.6 706.9 L2780.5 741.5 L2919 706.9 L2963 669.1 L3026 616 L3064 568", duration: 0.187, delay: 1.662 },
  { d: "M3801 439 L3775 395 L3731 382 L3624 417 L3520.2 486 L3435.2 575 L3410 644 L3416.3 700.6 L3485.6 735.2 L3551.8 688 L3649 603 L3750 499 L3860 417 L4005 294 L4141 159 L4166 83 L4163 42 L4112 30 L4034 67 L3983 118 L3914 228 L3860 326 L3766 534 L3719 684.9 L3706 795.1 L3731 848.6 L3775 864 L3813 852", duration: 0.426, delay: 1.849 },
  { d: "M3920.1 581 L4002 540 L4071 502 L4106 445 L4093 401 L4034 395 L3917 464 L3869.8 499 L3819.4 559 L3787.9 612 L3781.6 662.8 L3803.6 706.9 L3885.5 741.5 L4024 706.9 L4068 669.1 L4131 616 L4169 568", duration: 0.187, delay: 2.275 },
  { d: "M4546.5 568 L4625.2 496 L4653.6 430 L4543.4 722.6 L4615.8 647 L4745 499 L4811 442 L4858 414 L4880 411 L4887 439 L4874 477 L4786 644 L4896 556 L4981 490 L5069 458 L5025 521 L4978 656.5 L4991 713.2 L5050 732.1 L5139 681.7 L5233 568", duration: 0.332, delay: 2.462 },
  { d: "M5760 568 L5722 619 L5671 672.2 L5596 719.5 L5536 732.1 L5508 688 L5520 609 L5561 477 L5542 508 L5441 606 L5334.3 694.3 L5246.1 732.1 L5202 684.9 L5208.3 597 L5299.6 490 L5413 420 L5495 395 L5577 395 L5589 408", duration: 0.244, delay: 2.794 },
  { d: "M5759.5 568 L5828.8 515 L5850.9 423 L5753.2 665.9 L5772.1 729 L5844.5 744.7 L5923 681.7 L5974 622 L6008 568", duration: 0.128, delay: 3.038 },
  { d: "M5914 275 L5885.5 313", duration: 0.08, delay: 3.166 },
  { d: "M6188 423 L6081 725.8 L6223 565 L6311 471 L6374 433 L6421 414 L6434 439 L6371 556 L6330 650 L6333 703.8 L6368 735.2 L6427 725.8 L6490 681.7 L6553 619 L6588 568", duration: 0.223, delay: 3.246 },
];

type Props = React.ComponentProps<typeof motion.svg> & {
  speed?: number;
  delay?: number;
};

function AppleHelloFrenchEffect({ className, speed = 1, delay = 0, ...props }: Props) {
  const reduceMotion = useReducedMotion();

  return (
    <motion.svg
      className={cn("h-20", className)}
      xmlns="http://www.w3.org/2000/svg"
      viewBox="0 0 6618 1150"
      fill="none"
      stroke="currentColor"
      strokeWidth="26"
      strokeLinecap="round"
      strokeLinejoin="round"
      role="img"
      aria-label="à portée de main"
      {...props}
    >
      {strokes.map((stroke) => (
        <motion.path
          key={stroke.delay}
          d={stroke.d}
          initial={reduceMotion ? false : { pathLength: 0, opacity: 0 }}
          animate={{ pathLength: 1, opacity: 1 }}
          transition={{
            duration: stroke.duration * speed,
            ease: "linear",
            delay: delay + stroke.delay * speed,
            opacity: { duration: 0.01, delay: delay + stroke.delay * speed },
          }}
        />
      ))}
    </motion.svg>
  );
}

export { AppleHelloFrenchEffect };
