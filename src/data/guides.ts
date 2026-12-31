export interface Guide {
  slug: string;
  title: string;
  description: string;
  minutes: number;
  updated: string;
  sections: { heading: string; paragraphs: string[] }[];
}

export const guides: Guide[] = [
  {
    slug: "how-to-read-your-tire-size",
    title: "How to Read Your Tire Size",
    description: "What 215/55R17 actually means, where to find it on your car, and why the door jamb sticker beats the tire sidewall for pressure.",
    minutes: 4, updated: "2026-12-31",
    sections: [
      {
        heading: "The code, piece by piece",
        paragraphs: [
          "Take 215/55R17, a size fitted to many midsize sedans. The first number, 215, is the width of the tire in millimetres. The second, 55, is the sidewall height as a percentage of that width — so the sidewall is about 118 mm tall. The letter R means radial construction, which is what almost every car tire is. The last number, 17, is the wheel diameter in inches.",
          "You will sometimes see extra markings after that: a load index number and a speed rating letter, such as 94V. Those describe how much weight the tire can carry and the speed it is rated for. When replacing tires, match or exceed both.",
        ],
      },
      {
        heading: "Where to find your size",
        paragraphs: [
          "The size is moulded into the sidewall of every tire, usually in large raised letters. It is also printed on the sticker inside the driver's door jamb, together with the correct pressures. If the two disagree, a previous owner changed wheels or tire size — the sidewall tells you what is fitted now, the sticker tells you what the car was designed for.",
          "Check all four tires. Mixed sizes front and rear are normal on some sports cars, but on a family car they usually mean someone replaced two tires with whatever was on the shelf.",
        ],
      },
      {
        heading: "Size is not pressure",
        paragraphs: [
          "The most common mistake is inflating to the maximum pressure printed on the tire sidewall. That number is the tire's limit, not your car's setting. Your car's pressure is on the door jamb sticker, measured cold, and it is often 32–35 PSI even when the tire allows 44 or 51.",
          "Under-inflation wears the shoulders of the tread and builds heat; over-inflation wears the centre and makes the car skittish over bumps. A cheap gauge and a monthly check prevent both.",
        ],
      },
      {
        heading: "Changing size",
        paragraphs: [
          "Sticking to the sizes the maker offered for your model keeps the speedometer, gearing and clearances correct. Going wider or taller than that is a modification, not a replacement, and it needs checking for rubbing at full lock and over bumps. A good tire shop will do that check before selling you anything.",
        ],
      },
    ],
  },
  {
    slug: "what-oil-viscosity-numbers-mean",
    title: "What Oil Viscosity Numbers Mean",
    description: "0W-16, 0W-20, 5W-30 — what the numbers on the bottle describe, why newer engines use thinner oil, and why thicker is not safer.",
    minutes: 4, updated: "2026-12-31",
    sections: [
      {
        heading: "Two numbers, two temperatures",
        paragraphs: [
          "In 0W-20, the first number describes how the oil flows when cold — the W stands for winter. Lower means it pumps more easily on a freezing start, which is when most engine wear happens. The second number describes thickness at full operating temperature. A 20 oil is thinner hot than a 30 oil.",
          "So 0W-16 and 0W-20 behave similarly on a cold morning, but the 16 stays thinner once warm. That is deliberate: the engine was designed, machined and tested around that thickness.",
        ],
      },
      {
        heading: "Why engines keep getting thinner oil",
        paragraphs: [
          "Modern engines have tighter clearances, variable valve timing that runs on oil pressure, and fuel-economy targets to hit. Thin oil reaches the top of the engine faster, lets the valve timing react quickly, and wastes less energy being pumped around. The 2019 Toyota Camry is a good example: its 2.5L engine specifies 0W-16 while the V6 in the same car specifies 0W-20.",
          "That is also why 'thicker is safer' is out of date. Oil that is too thick for the clearances arrives late at cold start and can upset systems that meter oil pressure precisely. The safest oil is the grade in the manual.",
        ],
      },
      {
        heading: "Synthetic, blend, conventional",
        paragraphs: [
          "Full synthetic oil resists breaking down at high temperature and flows better cold than conventional oil of the same grade. Most cars that specify 0W grades require synthetic. If your manual says 0W-16 or 0W-20, assume full synthetic unless it says otherwise.",
          "The grade and the specification both matter. Some engines also require a maker approval printed on the bottle. Match the grade first, then check for any approval your manual names.",
        ],
      },
      {
        heading: "The practical rule",
        paragraphs: [
          "Use the viscosity and quantity for your exact engine, change the filter with the oil, and confirm the level on the dipstick after a short run. That covers nearly everything that matters; brand loyalty covers the rest.",
        ],
      },
    ],
  },
  {
    slug: "how-to-find-your-battery-group-size",
    title: "How to Find Your Battery Group Size",
    description: "Where the group size is printed, what it describes, and the two mistakes that make a new battery not fit.",
    minutes: 3, updated: "2026-12-31",
    sections: [
      {
        heading: "What a group size is",
        paragraphs: [
          "Group size — Group 24F, Group 47, Group 94R and so on — is a standardised description of a battery's physical size and terminal layout. It comes from the Battery Council International sizing system used across North America. European cars often use the equivalent H-size codes, such as H5 or H6, for the same cases.",
          "Group size tells you the battery will fit the tray and the cables will reach. It says nothing about how strong the battery is; that is the cold-cranking-amp rating printed beside it.",
        ],
      },
      {
        heading: "Where to find it",
        paragraphs: [
          "Open the bonnet and read the label on top of the battery. The group size is usually in large print near the CCA figure. If the label is gone, the owner's manual lists it, and the hold-down tray dimensions give it away to any battery shop.",
          "While you are there, note which side the positive terminal is on. The letter R in a group size, as in 94R or 51R, means the terminals are reversed compared with the plain number. Getting this wrong is the classic reason a new battery's cables do not reach.",
        ],
      },
      {
        heading: "Matching more than size",
        paragraphs: [
          "Choose a CCA rating at least equal to the original, especially in cold climates. If the car has stop-start, fit the AGM or EFB type specified — a standard flooded battery in that job typically fails in a year or two and can confuse the charging system.",
          "Finally, check the date code on the new battery. A battery that has sat on a shelf for a year starts life partly aged; a fresh one is worth asking for.",
        ],
      },
    ],
  },
];
