export interface GuideImageCredit {
  author: string;
  licence: string;
  licenceUrl: string;
  sourceUrl: string;
}

export interface Guide {
  slug: string;
  title: string;
  /** SEO title, kept under ~60 characters with the main keyword early. */
  seoTitle: string;
  /** Meta description, roughly 140-155 characters. */
  description: string;
  minutes: number;
  updated: string;
  /** Answer-first opening: the direct answer in the first sentences. */
  intro: string;
  /** Real, licence-checked Wikimedia Commons photo (never AI-generated). */
  image: string;
  imageAlt: string;
  imageCredit: GuideImageCredit;
  sections: { heading: string; paragraphs: string[] }[];
  faq: { question: string; answer: string }[];
  /** Internal links into real spec pages and spec hubs on this site. */
  links: { label: string; href: string }[];
  /** Slugs of related guides. */
  relatedGuides: string[];
}

export const guides: Guide[] = [
  {
    slug: "how-to-read-your-tire-size",
    title: "How to Read Your Tire Size",
    seoTitle: "How to Read Your Tire Size: 215/55R17 Explained",
    description: "What 215/55R17 actually means, piece by piece, where to find your size on the car, and why the door jamb sticker beats the sidewall for pressure.",
    minutes: 4, updated: "2026-12-31",
    intro: "A tire size like 215/55R17 is a short code: 215 is the width in millimetres, 55 is the sidewall height as a percentage of that width, R means radial, and 17 is the wheel diameter in inches. You can read it off the sidewall of any tire, and the same size is printed on the sticker inside the driver's door jamb.",
    image: "/images/guides/how-to-read-your-tire-size.jpg",
    imageAlt: "Close-up of a car front tire and alloy wheel with the size markings visible on the sidewall",
    imageCredit: { author: "Tbatb", licence: "CC BY-SA 4.0", licenceUrl: "https://creativecommons.org/licenses/by-sa/4.0", sourceUrl: "https://commons.wikimedia.org/wiki/File:Close-up_of_Front_tire_of_a_Volkswagen_car.jpg" },
    sections: [
      {
        heading: "The code, piece by piece",
        paragraphs: [
          "Take 215/55R17, a size fitted to many midsize sedans. The first number, 215, is the width of the tire in millimetres. The second, 55, is the sidewall height as a percentage of that width — so the sidewall is about 118 mm tall. The letter R means radial construction, which is what almost every car tire is. The last number, 17, is the wheel diameter in inches.",
          "You will sometimes see extra markings after that: a load index number and a speed rating letter, such as 94V. Those describe how much weight the tire can carry and the speed it is rated for. When replacing tires, match or exceed both.",
          "Our own library shows how much this varies on one car. A 2019 Toyota Camry was sold with 205/65R16, 215/55R17, 235/45R18 or 235/40R19 depending on trim and wheel, all listed in the owner's manual. Same car, four correct sizes — which is why the trim and wheel matter, not just the model name.",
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
    faq: [
      { question: "What does the R in 215/55R17 mean?", answer: "R stands for radial construction, the way the tire's internal cords are laid. Almost every modern car tire is a radial, so the letter rarely changes your buying decision." },
      { question: "Can I fit a different tire size than the door sticker shows?", answer: "Only a size the maker offered for your model, or one a tire shop has checked for clearance, load index and overall diameter. A taller or wider tire changes speedometer reading and can rub at full steering lock." },
      { question: "What do 94V after the size mean?", answer: "94 is the load index, the weight each tire can carry, and V is the speed rating. Match or exceed both numbers when you replace tires." },
      { question: "Why does my car have two different sizes listed?", answer: "Makers fit different wheels to different trims. A 2019 Camry, for example, came on 16, 17, 18 or 19 inch wheels depending on trim, each with its own tire size." },
    ],
    links: [
      { label: "Tire size hub: every model in the library", href: "/specs/tire-size/" },
      { label: "2019 Toyota Camry tire size and pressure", href: "/toyota/camry/2019/tire-size/" },
      { label: "2019 Honda Civic tire size and pressure", href: "/honda/civic/2019/tire-size/" },
      { label: "2021 Ford F-150 tire sizes", href: "/ford/f-150/2021/tire-size/" },
    ],
    relatedGuides: ["tire-pressure-door-jamb-vs-sidewall", "lug-nut-torque-explained"],
  },
  {
    slug: "what-oil-viscosity-numbers-mean",
    title: "What Oil Viscosity Numbers Mean",
    seoTitle: "Oil Viscosity Explained: 0W-16 vs 0W-20 vs 5W-30",
    description: "0W-16, 0W-20 or 5W-30: what the numbers on the oil bottle describe, why newer engines use thinner oil, and why thicker is not automatically safer.",
    minutes: 4, updated: "2026-12-31",
    intro: "In a grade like 0W-20, the first number is how the oil flows when cold (W stands for winter) and the second is how thick it stays at full operating temperature. Lower is thinner in both cases. The right grade is the one in your owner's manual, not the thickest bottle on the shelf.",
    image: "/images/guides/what-oil-viscosity-numbers-mean.jpg",
    imageAlt: "Motor oil bottles on a shop shelf labelled SAE 30 and 5W-20",
    imageCredit: { author: "Mike Mozart", licence: "CC BY 2.0", licenceUrl: "https://creativecommons.org/licenses/by/2.0", sourceUrl: "https://commons.wikimedia.org/wiki/File:Pennzoil_oil_bottles.jpg" },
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
          "Trucks show the spread even wider. A 2021 Ford F-150 takes 5W-20 in the base 3.3L V6 and 5W-30 in the EcoBoost and V8 engines, while a 2021 Chevrolet Silverado 5.3L V8 takes 0W-20. Same showroom era, three different answers — the engine decides, not the badge.",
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
    faq: [
      { question: "Can I use 0W-20 instead of 0W-16?", answer: "Only as a temporary measure if your manual allows it. Toyota's manuals for 0W-16 engines such as the 2019 Camry 2.5L say 0W-20 may be used temporarily if 0W-16 is unavailable, then replaced with 0W-16 at the next change." },
      { question: "Is thicker oil safer for an older engine?", answer: "Not by itself. Oil that is too thick flows slowly on cold starts and can upset oil-pressure-operated systems. If an engine burns oil or loses pressure, that is a mechanical problem to diagnose, not a grade to guess at." },
      { question: "What does the W mean in 5W-30?", answer: "W stands for winter. The 5 describes cold flow, the 30 describes thickness at operating temperature." },
      { question: "Does the brand matter as much as the grade?", answer: "The grade and any maker specification in the manual matter first. A bottle that matches both is the right oil, whatever the brand." },
    ],
    links: [
      { label: "Oil capacity hub: every model in the library", href: "/specs/oil-capacity/" },
      { label: "2019 Toyota Camry oil type and capacity", href: "/toyota/camry/2019/oil-capacity/" },
      { label: "2021 Ford F-150 oil type and capacity", href: "/ford/f-150/2021/oil-capacity/" },
      { label: "2021 Chevrolet Silverado oil type and capacity", href: "/chevrolet/silverado/2021/oil-capacity/" },
    ],
    relatedGuides: ["hybrid-car-oil-differences", "overfilling-engine-oil-risks"],
  },
  {
    slug: "how-to-find-your-battery-group-size",
    title: "How to Find Your Battery Group Size",
    seoTitle: "How to Find Your Battery Group Size (24F, 47, 94R)",
    description: "Where your battery group size is printed, what Group 47, 94R and H6 actually describe, and the two mistakes that make a new battery not fit your car.",
    minutes: 3, updated: "2026-12-31",
    intro: "Your battery group size, such as Group 47 or Group 94R, is printed in large type on the label on top of the battery, next to the cold-cranking-amp figure. It describes the battery's physical size and terminal layout, so it is the number that decides whether a replacement fits your tray and your cables reach.",
    image: "/images/guides/how-to-find-your-battery-group-size.jpg",
    imageAlt: "A car battery with its specification label and terminals clearly visible",
    imageCredit: { author: "TaurusEmerald", licence: "CC BY-SA 4.0", licenceUrl: "https://creativecommons.org/licenses/by-sa/4.0", sourceUrl: "https://commons.wikimedia.org/wiki/File:Super_Start_Platinum_Car_Battery.jpg" },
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
          "Do not assume one size per model. A 2021 Ford F-150 uses Group 48 as standard with Group 94R optional, and the PowerBoost hybrid uses the 94R as standard. A 2019 Toyota RAV4 hybrid keeps its 12V battery in the cargo compartment, not under the bonnet, and takes an H4 or H5 depending on equipment. The label on your battery settles it.",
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
    faq: [
      { question: "What does the R in Group 94R mean?", answer: "The terminals are reversed compared with the plain group number. A 94 and a 94R are the same case size with the positive and negative posts swapped, so the wrong one leaves your cables short." },
      { question: "Is H6 the same as Group 48?", answer: "Yes, H6 is the European code for the same case as BCI Group 48. Likewise H5 matches Group 47 and H7 matches Group 94R." },
      { question: "Can I fit a bigger battery than the group size?", answer: "Only if it physically fits the tray, the hold-down clamps it, the cables reach and the bonnet clears. A higher CCA in the correct group size is the safer upgrade." },
      { question: "Where is the battery on a hybrid?", answer: "It varies. On a 2019 RAV4 hybrid the 12V battery sits in the cargo compartment with a jump terminal under the bonnet. Check the manual before you start pulling covers off." },
    ],
    links: [
      { label: "Battery size hub: every model in the library", href: "/specs/battery-size/" },
      { label: "2021 Ford F-150 battery size", href: "/ford/f-150/2021/battery-size/" },
      { label: "2019 Toyota RAV4 battery size", href: "/toyota/rav4/2019/battery-size/" },
      { label: "2019 Toyota Camry battery size", href: "/toyota/camry/2019/battery-size/" },
    ],
    relatedGuides: ["hybrid-car-oil-differences", "when-to-change-cabin-and-air-filters"],
  },
  {
    slug: "wiper-blade-size-mistakes",
    title: "Wiper Blade Sizing Mistakes to Avoid",
    seoTitle: "Wiper Blade Sizes: Mistakes That Leave Streaks",
    description: "Driver and passenger blades are rarely the same length. How to get both sizes right, and the fitting mistakes that cause streaks and chatter.",
    minutes: 4, updated: "2026-12-31",
    intro: "Most cars use two different wiper lengths, a long blade on the driver's side and a shorter one on the passenger side, so buying a matching pair is the first mistake. A 2019 Toyota Camry takes 26 inches on the driver side and 20 on the passenger side; fit two 26s and the passenger blade will hit the trim or lift off the glass.",
    image: "/images/guides/wiper-blade-size-mistakes.jpg",
    imageAlt: "Close-up of a windshield wiper blade and its rubber edge",
    imageCredit: { author: "Jacek Rużyczka", licence: "CC BY-SA 4.0", licenceUrl: "https://creativecommons.org/licenses/by-sa/4.0", sourceUrl: "https://commons.wikimedia.org/wiki/File:Used_Michelin_8019_windshield_wiper_blade_tip.jpg" },
    sections: [
      {
        heading: "Two sides, two sizes",
        paragraphs: [
          "Wiper arms sweep different arcs, so the blades differ. In our library the 2019 RAV4 takes 26 inches driver side, 16 passenger side and a 12 inch rear blade. A 2020 Chevrolet Equinox takes 24 and 18 at the front with a 12 at the rear. A sedan like the Camry has no rear wiper at all.",
          "Some vehicles really do match. A 2021 Chevrolet Silverado uses the same 21.7 inch blade on both sides, and Ford lists one Motorcraft part, WW-2248, for both sides of a 2021 F-150. The point is to check your car, not to guess from the last one you owned.",
        ],
      },
      {
        heading: "Where to find your sizes",
        paragraphs: [
          "The owner's manual lists them, the parts counter lookup lists them, and you can measure the old blade tip to tip with a tape. Measure the rubber-and-frame length, not just the rubber insert.",
          "If a previous owner fitted the wrong size, measuring copies their mistake. Cross-check against the manual or a lookup for your exact year and model before you buy.",
        ],
      },
      {
        heading: "Longer is not better",
        paragraphs: [
          "An oversized blade overhangs the swept area, can strike the A-pillar or the other blade, and the arm spring cannot press its ends down properly. The result is the streaky, chattering wipe people blame on the brand.",
          "An undersized blade leaves an unwiped band right where you look. One inch either way is usually tolerable in an emergency; more than that is a new problem, not a fix.",
        ],
      },
      {
        heading: "Fitting mistakes",
        paragraphs: [
          "Most blades clip onto a hook arm, but some cars use a pinch-tab or side-lock fitting. The adapter in the box has to match your arm, and it has to click. A blade that feels loose will come off at motorway speed, usually in heavy rain.",
          "Clean the glass before you judge the new blades. Old rubber leaves a film, and a new blade dragging over sap, wax or road grime will streak even at the correct size. Lift each blade and check the rubber edge for splits while you are there.",
          "Replace blades when they streak, skip or squeak after the glass is clean, and check the rear blade too if your car has one. It lives in the dirtiest air on the car and is the one everyone forgets.",
        ],
      },
    ],
    faq: [
      { question: "Are driver and passenger wiper blades the same size?", answer: "Usually not. A 2019 Camry is 26 and 20 inches, a 2019 RAV4 is 26 and 16. Some trucks match, such as the 2021 Silverado at 21.7 inches both sides, so check your exact model." },
      { question: "Can I fit a blade one inch longer?", answer: "In an emergency, usually yes. Beyond that the blade can hit the pillar or the other blade and the arm cannot press it flat, which causes streaks and noise." },
      { question: "How do I know which fitting my car uses?", answer: "Look at the arm end before you buy. Most are a simple hook; some use pinch-tab or side-lock. Good blade boxes list the fittings their adapters cover." },
      { question: "Why do new blades still streak?", answer: "Dirty glass is the common cause, followed by a bent arm or a blade that is not fully clicked onto the arm. Clean the screen, check the fitting, then judge the blade." },
    ],
    links: [
      { label: "Wiper size hub: every model in the library", href: "/specs/wiper-size/" },
      { label: "2019 Toyota Camry wiper sizes", href: "/toyota/camry/2019/wiper-size/" },
      { label: "2019 Toyota RAV4 wiper sizes", href: "/toyota/rav4/2019/wiper-size/" },
      { label: "2020 Chevrolet Equinox wiper sizes", href: "/chevrolet/equinox/2020/wiper-size/" },
      { label: "2021 Chevrolet Silverado wiper sizes", href: "/chevrolet/silverado/2021/wiper-size/" },
    ],
    relatedGuides: ["when-to-change-cabin-and-air-filters", "how-to-read-your-tire-size"],
  },
  {
    slug: "lug-nut-torque-explained",
    title: "Lug Nut Torque Explained",
    seoTitle: "Lug Nut Torque Explained: How Tight Is Tight?",
    description: "Why wheel nuts have a torque figure, how much it varies from a Camry to an F-150, and how to tighten in the right pattern with a torque wrench.",
    minutes: 4, updated: "2026-12-31",
    intro: "Lug nut torque is how tight the wheel nuts must be, measured with a torque wrench, and it is a real number in your manual rather than 'as tight as you can'. It ranges from 76 ft-lb on a Toyota Camry to 150 ft-lb on a Ford F-150 in our library, so one car's figure is dangerous guesswork on another.",
    image: "/images/guides/lug-nut-torque-explained.jpg",
    imageAlt: "A click-type torque wrench used to tighten lug nuts to specification",
    imageCredit: { author: "J.C. Fields (Talk) (Uploads)", licence: "CC BY-SA 3.0", licenceUrl: "https://creativecommons.org/licenses/by-sa/3.0", sourceUrl: "https://commons.wikimedia.org/wiki/File:Craftsman_click_torque_wrench.jpg" },
    sections: [
      {
        heading: "Why a number, not a feeling",
        paragraphs: [
          "Wheel nuts clamp the wheel to the hub by stretching the studs slightly. Too loose and the wheel works against the nuts until they back off. Too tight and you can stretch or snap a stud, warp a brake rotor, or make the nuts impossible to remove at the roadside.",
          "An impact gun does not know your number. Shops use one to run nuts down, then finish with a torque wrench or a torque-limiting stick. At home, a click-type torque wrench is the tool that makes the figure real.",
        ],
      },
      {
        heading: "How much it varies",
        paragraphs: [
          "Cars sit at the low end. The Camry, RAV4 and Corolla all specify 76 ft-lb (103 Nm), the Honda Civic and CR-V 80 ft-lb, and the Toyota Tacoma 83 ft-lb. Crossovers climb a little: a Chevrolet Equinox specifies 100 ft-lb.",
          "Trucks are another world. A Ram 1500 specifies 130 ft-lb, a Chevrolet Silverado 140 ft-lb and a Ford F-150 150 ft-lb. Even the wheel material can change the answer: a 2024 Tacoma specifies 97 ft-lb for aluminium wheels and 154 ft-lb for steel wheels.",
        ],
      },
      {
        heading: "The pattern matters as much as the number",
        paragraphs: [
          "Tighten in a star pattern, opposite nuts in turn, so the wheel pulls down flat instead of cocking to one side. Snug all the nuts first with the wheel off the ground, lower the car until the tire just touches, then torque in the star pattern.",
          "Work in two passes if you like: half torque around the star, then full torque. It takes a minute longer and seats the wheel evenly.",
        ],
      },
      {
        heading: "Dry threads, clean seats",
        paragraphs: [
          "Torque figures assume clean, dry threads unless the manual says otherwise. Oil or anti-seize on the studs reduces friction, so the same wrench reading clamps much harder than intended. Wire-brush rust off the hub face and the back of the wheel instead.",
          "Re-check the torque after a short drive whenever a wheel has been off, and again if you hear any new clicking or feel a vibration. A nut that keeps loosening points to a damaged stud, nut or wheel seat, not to a need for more force.",
        ],
      },
    ],
    faq: [
      { question: "What happens if lug nuts are too tight?", answer: "Studs can stretch or snap, brake rotors can warp and cause pedal pulsation, and the nuts may not come off with a hand wrench when you have a flat." },
      { question: "Can I just use an impact gun?", answer: "Use it to run nuts down, not to finish them. Final tightening should be with a torque wrench set to your car's figure, in a star pattern." },
      { question: "Should I put anti-seize on wheel studs?", answer: "Not unless your manual says so. Lubricated threads change the friction, so the specified torque then over-clamps the wheel." },
      { question: "Why does my truck need so much more torque than a car?", answer: "Bigger studs, heavier wheels and higher loads. That is why an F-150 specifies 150 ft-lb while a Camry specifies 76 ft-lb." },
    ],
    links: [
      { label: "Lug nut torque hub: every model in the library", href: "/specs/lug-nut-torque/" },
      { label: "2019 Toyota Camry lug nut torque", href: "/toyota/camry/2019/lug-nut-torque/" },
      { label: "2021 Ford F-150 lug nut torque", href: "/ford/f-150/2021/lug-nut-torque/" },
      { label: "2021 Ram 1500 lug nut torque", href: "/ram/1500/2021/lug-nut-torque/" },
      { label: "2021 Toyota Tacoma lug nut torque", href: "/toyota/tacoma/2021/lug-nut-torque/" },
    ],
    relatedGuides: ["tire-pressure-door-jamb-vs-sidewall", "how-to-read-your-tire-size"],
  },
  {
    slug: "coolant-types-and-colours-not-to-mix",
    title: "Coolant Types and Colours: What Not to Mix",
    seoTitle: "Coolant Types and Colours: What Not to Mix",
    description: "Colour is only dye. The chemistry underneath differs by maker, and mixing types can shorten coolant life. What Toyota, Honda, GM, Ford and Ram specify.",
    minutes: 5, updated: "2026-12-31",
    intro: "Do not choose coolant by colour. Colour is dye, and makers dye different chemistries the same colour and the same chemistry different colours. Choose by the specification in your manual: Toyota Super Long Life, Honda Type 2, GM Dex-Cool, Ford Motorcraft Yellow and Mopar OAT are all different products, and topping one up with another can cut its service life.",
    image: "/images/guides/coolant-types-and-colours-not-to-mix.jpg",
    imageAlt: "Bottles of antifreeze coolant lined up on a dark surface",
    imageCredit: { author: "photo Moma SM", licence: "CC BY-SA 4.0", licenceUrl: "https://creativecommons.org/licenses/by-sa/4.0", sourceUrl: "https://commons.wikimedia.org/wiki/File:Antifriz.jpg" },
    sections: [
      {
        heading: "Colour is dye, chemistry is the point",
        paragraphs: [
          "Coolant protects aluminium, seals and water pumps with a package of corrosion inhibitors. Older green coolant used silicates that coated everything quickly and wore out fast. Modern long-life coolants use organic acid technology, OAT, or hybrid versions of it, HOAT, which protect for years but take time to lay down their protection.",
          "Mixing families dilutes both packages. The usual result is not instant failure; it is coolant that no longer lasts as long as either maker promised, and in bad cases deposits that narrow radiator passages.",
        ],
      },
      {
        heading: "What the makers in this library specify",
        paragraphs: [
          "Toyota specifies Super Long Life Coolant, an ethylene-glycol HOAT that is non-silicate, non-amine, non-nitrite and non-borate, across the Camry, RAV4, Corolla and Tacoma. Honda specifies its Long-Life Antifreeze/Coolant Type 2, pre-mixed 50/50, for the Civic and CR-V.",
          "General Motors specifies Dex-Cool, mixed 50/50 with clean drinkable water, in the Silverado and Equinox. Ford specifies Motorcraft Yellow Prediluted to its WSS-M97B57-A2 standard in the F-150. Ram specifies Mopar 10 Year/150,000 Mile OAT to MS.90032 in the 1500. Five makers, five specifications, none of them interchangeable just because two bottles look a similar colour.",
        ],
      },
      {
        heading: "Topping up safely",
        paragraphs: [
          "Top up with the same specification, pre-mixed or mixed exactly as the manual says. If the level keeps dropping, find the leak instead of feeding it; a healthy sealed system barely moves between services.",
          "In a genuine emergency, clean water gets you home better than the wrong coolant, but it dilutes freeze and corrosion protection, so the system then needs the mixture corrected. Never open a hot pressurised cap to check; wait until the engine is cold.",
          "Plain water alone is never the fill. Toyota's manuals say so in as many words, and every maker here specifies a 50/50 style mixture for a reason: water alone corrodes and freezes.",
        ],
      },
      {
        heading: "Two circuits on hybrids",
        paragraphs: [
          "Many hybrids cool the engine and the power electronics in separate circuits, each with its own reservoir and capacity. A 2019 RAV4 hybrid lists 7.1 quarts for the gasoline engine and 2.1 quarts for the power control unit. Topping up the wrong reservoir, or assuming one level speaks for both, is an easy mistake.",
        ],
      },
    ],
    faq: [
      { question: "Can I mix green and orange coolant?", answer: "Avoid it. Colour does not identify chemistry, and mixing inhibitor families can shorten coolant life and form deposits. Match the specification in your manual instead." },
      { question: "Is universal coolant safe in any car?", answer: "Only if it genuinely meets your maker's specification, printed on the bottle. 'Compatible with all colours' is a colour claim, not a specification claim." },
      { question: "Can I top up with water?", answer: "A little clean water in an emergency is better than running low, but it dilutes protection. Correct the mixture afterwards, and never fill with plain water alone." },
      { question: "Why does my hybrid have two coolant reservoirs?", answer: "The engine and the power electronics are cooled by separate circuits. A 2019 RAV4 hybrid, for example, lists separate capacities for each, so check both levels." },
    ],
    links: [
      { label: "Coolant hub: type and capacity for every model", href: "/specs/coolant/" },
      { label: "2019 Toyota Camry coolant type and capacity", href: "/toyota/camry/2019/coolant/" },
      { label: "2019 Honda Civic coolant type and capacity", href: "/honda/civic/2019/coolant/" },
      { label: "2021 Ford F-150 coolant type and capacity", href: "/ford/f-150/2021/coolant/" },
      { label: "2021 Chevrolet Silverado coolant type and capacity", href: "/chevrolet/silverado/2021/coolant/" },
    ],
    relatedGuides: ["hybrid-car-oil-differences", "overfilling-engine-oil-risks"],
  },
  {
    slug: "hybrid-car-oil-differences",
    title: "Hybrid Car Oil: What Is Actually Different",
    seoTitle: "Hybrid Car Oil: Grade, Capacity and Intervals",
    description: "Hybrids mostly use the same thin grades as their petrol twins, but capacity, coolant circuits and the 12V battery can differ. Real examples inside.",
    minutes: 4, updated: "2026-12-31",
    intro: "A hybrid does not need a special 'hybrid oil'. It needs the grade and quantity its manual specifies, which is often the same thin grade as the petrol version of the same car. What does differ is everything around the oil: separate coolant circuits, a 12V battery that may live in the boot, and an engine that stops and starts far more often.",
    image: "/images/guides/hybrid-car-oil-differences.jpg",
    imageAlt: "Engine bay of a Toyota RAV4 Hybrid showing the petrol engine and orange high-voltage cabling",
    imageCredit: { author: "Oq10pass", licence: "CC0", licenceUrl: "http://creativecommons.org/publicdomain/zero/1.0/deed.en", sourceUrl: "https://commons.wikimedia.org/wiki/File:The_engine_room_of_Toyota_RAV4_Hybrid_(5th-gen).jpg" },
    sections: [
      {
        heading: "Same grades, mostly",
        paragraphs: [
          "A 2019 Toyota RAV4 hybrid specifies 0W-16 and 4.8 quarts with a filter, exactly like the petrol RAV4. The 2019 Camry hybrid matches its petrol twin the same way. A 2021 Ford F-150 PowerBoost hybrid takes 5W-30 and 6.0 quarts, the same as the EcoBoost trucks.",
          "Sometimes the hybrid is the thinner one. A 2021 Corolla hybrid specifies 0W-16 while the 1.8L petrol Corolla specifies 0W-20, both at 4.4 quarts. And sometimes capacity moves instead: a 2020 Honda CR-V hybrid takes 4.0 quarts of 0W-20 where the 1.5L turbo takes 3.7. Same badge, different engine, different answer — look up the engine, not the trim name.",
        ],
      },
      {
        heading: "Why the grade is so thin",
        paragraphs: [
          "A hybrid engine starts and stops constantly, often moving off on electric power and joining in already rolling. Thin oil circulates fast at each restart and wastes less energy, which matters when the whole point of the car is efficiency.",
          "That stop-start life is also why guessing a thicker grade is a bad idea here. The engine was calibrated around the specified oil, including how quickly oil pressure builds at every restart.",
        ],
      },
      {
        heading: "Intervals follow the manual, not the odometer alone",
        paragraphs: [
          "Because the engine may run only part of the distance travelled, hybrid service schedules and oil-life monitors account for time and engine use, not just miles. Follow the schedule or the monitor your car actually has, and do not stretch intervals just because the engine 'barely ran'. Short, cold running is hard on oil in its own way.",
        ],
      },
      {
        heading: "The differences that catch people out",
        paragraphs: [
          "Coolant comes in two circuits on many hybrids, one for the engine and one for the power electronics, each with its own reservoir. A 2019 Camry hybrid lists 6.4 quarts for the engine and 1.9 quarts for the power control unit.",
          "The 12V battery may not be under the bonnet. On a 2019 RAV4 hybrid it sits in the cargo compartment, needs a vented case, and comes in H4 or H5 size depending on equipment. And none of this touches the high-voltage battery, which is not a service item for owners at all.",
        ],
      },
    ],
    faq: [
      { question: "Do hybrids need special hybrid oil?", answer: "No. They need the grade and specification in the manual, which is often identical to the petrol version. A 2019 RAV4 hybrid and petrol RAV4 both specify 0W-16, 4.8 quarts with filter." },
      { question: "Why is hybrid oil so thin?", answer: "The engine restarts constantly, so fast oil circulation and low pumping losses matter. The engine and its oil-pressure-operated systems are calibrated for that grade." },
      { question: "Can I extend oil changes because the engine runs less?", answer: "Follow the manual schedule or the car's oil-life monitor. Time and cold, short running age oil too, and the schedule already accounts for hybrid use." },
      { question: "Where is the 12V battery on a hybrid?", answer: "It varies by model. On a 2019 RAV4 hybrid it is in the cargo compartment with a jump terminal under the bonnet, so check the manual before searching the engine bay." },
    ],
    links: [
      { label: "Oil capacity hub: every model in the library", href: "/specs/oil-capacity/" },
      { label: "2019 Toyota RAV4 oil type and capacity", href: "/toyota/rav4/2019/oil-capacity/" },
      { label: "2021 Toyota Corolla oil type and capacity", href: "/toyota/corolla/2021/oil-capacity/" },
      { label: "2020 Honda CR-V oil type and capacity", href: "/honda/cr-v/2020/oil-capacity/" },
      { label: "2021 Ford F-150 oil type and capacity", href: "/ford/f-150/2021/oil-capacity/" },
    ],
    relatedGuides: ["what-oil-viscosity-numbers-mean", "coolant-types-and-colours-not-to-mix"],
  },
  {
    slug: "overfilling-engine-oil-risks",
    title: "Overfilling Engine Oil: Risks and Fixes",
    seoTitle: "Overfilled Engine Oil: Risks and How to Fix It",
    description: "Too much oil can foam, leak past seals and foul the intake. How overfills happen, how to check properly, and how to remove the excess safely.",
    minutes: 4, updated: "2026-12-31",
    intro: "Yes, too much oil can harm an engine. When the level is far above the dipstick's full mark, the spinning crankshaft can whip the oil into foam, and foamy oil does not lubricate or hold pressure properly. A small amount over the mark is usually a check-and-correct job, not a disaster; a large overfill should be drained down before you drive far.",
    image: "/images/guides/overfilling-engine-oil-risks.jpg",
    imageAlt: "A hand pulling the engine oil dipstick to check the oil level",
    imageCredit: { author: "Dvortygirl", licence: "CC BY-SA 3.0", licenceUrl: "https://creativecommons.org/licenses/by-sa/3.0", sourceUrl: "https://commons.wikimedia.org/wiki/File:Engine_oil_dipstick.JPG" },
    sections: [
      {
        heading: "What extra oil actually does",
        paragraphs: [
          "The sump is designed so the crankshaft spins above the oil surface. Raise the level enough and the crank and connecting rods start striking the oil, aerating it. Aerated oil compresses, oil pressure becomes unstable, and bearings and hydraulic lifters get a mixture of oil and air instead of a solid film.",
          "Excess oil also finds exits. It can be pushed past seals and gaskets, drawn through the crankcase ventilation system into the intake, and burned, which fouls spark plugs and loads the catalytic converter. Blue smoke and a rising oil smell after a service are classic signs.",
        ],
      },
      {
        heading: "How overfills happen",
        paragraphs: [
          "The commonest cause is pouring in the full listed capacity without checking. Capacity figures are refill references, and some oil always stays in the engine. A 2019 Camry 2.5L lists 4.8 quarts with a filter change and 4.4 without; pour 4.8 into an engine where the filter was not changed and you have overfilled it.",
          "Wrong-engine figures are the other trap. A 2020 Chevrolet Equinox 1.5L takes 4.2 quarts in front-wheel drive and 5.3 in all-wheel drive. Use the AWD number on a front-drive car and you are more than a quart over. The same care applies everywhere: a 2021 Silverado 5.3L V8 takes 8.0 quarts, so 'five quarts for everything' fails in both directions.",
        ],
      },
      {
        heading: "Checking the level properly",
        paragraphs: [
          "Park on level ground, switch off, and give the oil a few minutes to drain back to the sump. Pull the dipstick, wipe it, push it fully home, then pull it again and read both sides. The level belongs between the low and full marks, ideally near full but not above it.",
          "On cars with no dipstick, use the electronic level check exactly as the manual describes, on level ground at the specified temperature. Guessing from how much you poured is how overfills survive.",
        ],
      },
      {
        heading: "Removing the excess",
        paragraphs: [
          "Small excess can be drawn out through the dipstick tube with a hand vacuum pump or a large syringe and tube. Larger amounts mean briefly opening the drain plug or removing the filter to let some out, catching it in a clean container if you plan to reuse it, then rechecking on the dipstick.",
          "Add oil back in small amounts, a quarter of a quart at a time, checking between additions. It is slower than one big pour and it is how you land on the mark instead of past it.",
        ],
      },
    ],
    faq: [
      { question: "How much overfill is dangerous?", answer: "There is no single safe number. Slightly above the full mark usually just needs correcting; a quart or more over on a small engine risks foaming, leaks and oil burning, and should be drained down promptly." },
      { question: "What are the signs of too much oil?", answer: "Blue exhaust smoke, a burnt-oil smell, new leaks around seals, rough running or fouled plugs after a service. The dipstick reading above full is the direct check." },
      { question: "Can I drive with overfilled oil?", answer: "A short, gentle drive to get it corrected is different from a long motorway run. If the level is well above full, remove the excess first rather than hoping it burns off." },
      { question: "Why is the level high when I added the listed capacity?", answer: "Capacity is a refill reference and some old oil stays in the engine, especially if the filter was not changed. Always finish by dipstick, not by bottle count." },
    ],
    links: [
      { label: "Oil capacity hub: every model in the library", href: "/specs/oil-capacity/" },
      { label: "2019 Toyota Camry oil capacity", href: "/toyota/camry/2019/oil-capacity/" },
      { label: "2020 Chevrolet Equinox oil capacity", href: "/chevrolet/equinox/2020/oil-capacity/" },
      { label: "2019 Honda Civic oil capacity", href: "/honda/civic/2019/oil-capacity/" },
      { label: "2021 Chevrolet Silverado oil capacity", href: "/chevrolet/silverado/2021/oil-capacity/" },
    ],
    relatedGuides: ["what-oil-viscosity-numbers-mean", "hybrid-car-oil-differences"],
  },
  {
    slug: "tire-pressure-door-jamb-vs-sidewall",
    title: "Tire Pressure: Door Jamb vs Sidewall",
    seoTitle: "Tire Pressure: Door Jamb Sticker vs Sidewall Max",
    description: "The sidewall number is the tire's maximum, not your car's pressure. Where the real figure lives, with Camry, Civic, Corolla and Tacoma examples.",
    minutes: 4, updated: "2026-12-31",
    intro: "Inflate to the door jamb sticker, not the tire sidewall. The sidewall prints the tire's maximum permitted pressure, often 44 or 51 PSI, while your car was designed for far less: 35 PSI on a 2019 Toyota Camry, 32 PSI on a 2019 Honda Civic LX. The sticker inside the driver's door jamb is the figure to use, measured cold.",
    image: "/images/guides/tire-pressure-door-jamb-vs-sidewall.jpg",
    imageAlt: "A dial tire pressure gauge showing PSI and bar scales",
    imageCredit: { author: "Antti", licence: "CC BY 2.0", licenceUrl: "https://creativecommons.org/licenses/by/2.0", sourceUrl: "https://commons.wikimedia.org/wiki/File:Porsche_Tire_Pressure_Gauge_(9207945919).jpg" },
    sections: [
      {
        heading: "Two numbers, two jobs",
        paragraphs: [
          "The tire maker moulds a maximum pressure into the sidewall because the same tire fits many cars. It is a safety limit for the tire, not a setting for your car. The car maker chooses the running pressure for your car's weight, suspension and handling, and prints it on the door jamb placard with the tire size.",
          "Running at sidewall maximum makes the tire crown, wears the centre of the tread, shrinks the contact patch and makes the car harsh and nervous over bumps. It does not make the tire 'fully inflated'; it makes it over-inflated for the car.",
        ],
      },
      {
        heading: "How much the right number varies",
        paragraphs: [
          "Even within one model the figure moves. A 2019 Civic LX on 215/55R16 runs 32 PSI front and rear, while the Sport on 235/40R18 runs 33 front and 32 rear. A 2020 Honda CR-V ranges from 32/30 to 33/33 depending on wheel size.",
          "A 2021 Toyota Corolla on 195/65R15 runs a surprisingly high 38 PSI front and 36 rear, while a 2021 Toyota Tacoma runs as low as 29 PSI on some wheel types and 32 on others. A 2019 RAV4 placard can read 33, 35 or 36 PSI depending on wheel. There is no universal '32 all round'; there is only your placard.",
        ],
      },
      {
        heading: "Cold means cold",
        paragraphs: [
          "Placard pressures are cold pressures: measured before driving, or after the car has sat for a few hours. Driving warms the air and raises the reading, so a tire that shows the placard figure after a motorway run is actually under-inflated.",
          "Check monthly and before long trips, including the spare. Space-saver spares run much higher pressures; the Camry and RAV4 spare specifies 60 PSI. A flat spare discovered at the roadside helps nobody.",
        ],
      },
      {
        heading: "When the placard no longer applies",
        paragraphs: [
          "If you change wheel and tire size away from the placard fitment, the placard pressure is a starting point, not gospel. A good tire shop sets pressure for the new size and load, and you should write the new figure down where the next person will find it.",
          "Load matters too. Some placards list a higher pressure for a fully loaded car. Use it for the holiday run with four people and luggage, then return to the normal figure afterwards.",
        ],
      },
    ],
    faq: [
      { question: "Should I inflate to the maximum pressure on the sidewall?", answer: "No. That is the tire's limit. Inflate to the door jamb placard figure for your car and wheel size, measured cold." },
      { question: "Where is the correct tire pressure printed?", answer: "On the placard inside the driver's door jamb, sometimes on the fuel flap or in the manual. It lists the size and the cold pressure for front, rear and spare." },
      { question: "Why is my pressure higher after driving?", answer: "Driving warms the air inside the tire and pressure rises. Always set pressure cold, before driving or after the car has sat for a few hours." },
      { question: "What pressure should the spare be?", answer: "Whatever the placard says, and space-savers run high: 60 PSI on a 2019 Camry or RAV4 spare. Check it when you check the others." },
    ],
    links: [
      { label: "Tire size hub: sizes and pressures for every model", href: "/specs/tire-size/" },
      { label: "2019 Toyota Camry tire size and pressure", href: "/toyota/camry/2019/tire-size/" },
      { label: "2021 Toyota Corolla tire size and pressure", href: "/toyota/corolla/2021/tire-size/" },
      { label: "2021 Toyota Tacoma tire size and pressure", href: "/toyota/tacoma/2021/tire-size/" },
      { label: "2020 Honda CR-V tire size and pressure", href: "/honda/cr-v/2020/tire-size/" },
    ],
    relatedGuides: ["how-to-read-your-tire-size", "lug-nut-torque-explained"],
  },
  {
    slug: "when-to-change-cabin-and-air-filters",
    title: "When to Change Cabin and Engine Air Filters",
    seoTitle: "When to Change Cabin and Engine Air Filters",
    description: "Two different filters, two different jobs. The signs each one is due, why part numbers matter, and how to check them without guesswork.",
    minutes: 4, updated: "2026-12-31",
    intro: "Change each filter when inspection or the service schedule says so, not by a universal mileage someone quoted online. The engine air filter protects the engine from dust; the cabin filter cleans the air you breathe. A clogged cabin filter shows up as weak airflow and musty smells, while a clogged engine filter is found by looking at it, because modern engines hide the symptoms well.",
    image: "/images/guides/when-to-change-cabin-and-air-filters.jpg",
    imageAlt: "A dirty cabin air filter covered in leaves and dust being held up for inspection",
    imageCredit: { author: "UnifiedFunctionality", licence: "CC BY-SA 4.0", licenceUrl: "https://creativecommons.org/licenses/by-sa/4.0", sourceUrl: "https://commons.wikimedia.org/wiki/File:A_dirty_cabin_filter.jpg" },
    sections: [
      {
        heading: "Two filters, two jobs",
        paragraphs: [
          "The engine air filter sits in a box in the engine bay and cleans air before it enters the engine. The cabin filter, usually behind the glovebox, cleans air before it reaches you and the heater and air-conditioning system.",
          "They clog at different rates and live in different places, so 'the filter was changed' means nothing until you ask which one. Service invoices should name both separately.",
        ],
      },
      {
        heading: "Signs the cabin filter is due",
        paragraphs: [
          "Weak airflow from the vents even on full fan, windows that mist up and clear slowly, and a dusty or musty smell when the fan starts all point at the cabin filter. Pull it out and look: leaves, seeds and a grey mat of dust, like the filter in the photo above, mean it is done.",
          "A clogged cabin filter also makes the blower motor work harder for less air, so demisting suffers first on the cold, wet morning you need it most.",
        ],
      },
      {
        heading: "Signs the engine filter is due",
        paragraphs: [
          "Modern engine management compensates for a dirty filter for a long time, so do not wait for lost power or worse fuel economy. Open the airbox at service time and inspect: a filter dark with dust, oil-soaked, damaged or shedding its seal should be replaced.",
          "Dusty roads, gravel and construction areas load a filter far faster than motorway miles. Your driving environment matters as much as the odometer, which is why inspection beats a fixed number.",
        ],
      },
      {
        heading: "Get the part number right",
        paragraphs: [
          "Filters are shape-specific. A 2019 Camry uses Toyota 17801-F0050 for the engine and 87139-0E040 for the cabin. A 2021 F-150 uses Motorcraft FA-1883 and FP-79. A 2020 Equinox uses ACDelco A3240C and CF185.",
          "Even one model can split: a 2021 Silverado takes ACDelco A3244C with the high-capacity air cleaner and A3246C without it. Match the part to your exact car, fit it the way the airflow arrow points, and make sure the housing lid seals all round. A filter that leaks at the edge is decoration, not filtration.",
        ],
      },
    ],
    faq: [
      { question: "How often should cabin filters be changed?", answer: "Follow your manual's schedule and inspect in between. Weak airflow, slow demisting or a musty smell are practical signs it is due sooner, especially in dusty or leafy areas." },
      { question: "Can I clean and reuse an air filter?", answer: "Paper filters are replace-only; blowing them out can damage the media and drive dirt deeper. Only filters sold as washable, with their cleaning kit, are meant to be reused." },
      { question: "Does a dirty engine air filter waste fuel?", answer: "On modern fuel-injected engines the effect is small until the filter is badly clogged, because the engine management adjusts. The stronger reasons to change it are protection and restored airflow." },
      { question: "Why are there two filter part numbers for my truck?", answer: "Options change the housing. A 2021 Silverado, for example, uses a different engine filter with the high-capacity air cleaner than without it, so match the part to your exact build." },
    ],
    links: [
      { label: "Filters hub: air and cabin filters for every model", href: "/specs/filters/" },
      { label: "2019 Toyota Camry air and cabin filters", href: "/toyota/camry/2019/filters/" },
      { label: "2021 Ford F-150 air and cabin filters", href: "/ford/f-150/2021/filters/" },
      { label: "2020 Chevrolet Equinox air and cabin filters", href: "/chevrolet/equinox/2020/filters/" },
      { label: "2021 Chevrolet Silverado air and cabin filters", href: "/chevrolet/silverado/2021/filters/" },
    ],
    relatedGuides: ["wiper-blade-size-mistakes", "how-to-find-your-battery-group-size"],
  },
];
