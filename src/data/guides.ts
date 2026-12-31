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
  sections: { heading: string; paragraphs: string[]; table?: { caption: string; headers: string[]; rows: string[][] } }[];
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
    seoTitle: "How to Read Tire Size: 215/55R17 Numbers Explained",
    description: "How to read tire size numbers like 215/55R17 piece by piece, load index and speed rating included, plus where to find your size on the car.",
    minutes: 6, updated: "2026-12-31",
    intro: "To read a tire size like 215/55R17, split it into four parts: 215 is the width in millimetres, 55 is the sidewall height as a percentage of that width, R means radial construction, and 17 is the wheel diameter in inches. The numbers after it, such as 94V, are the load index and speed rating. You can read all of it off the tire sidewall, and the correct size for your car is also printed on the sticker inside the driver's door jamb.",
    image: "/images/guides/how-to-read-your-tire-size.jpg",
    imageAlt: "Close-up of a car front tire and alloy wheel with the size markings visible on the sidewall",
    imageCredit: { author: "Tbatb", licence: "CC BY-SA 4.0", licenceUrl: "https://creativecommons.org/licenses/by-sa/4.0", sourceUrl: "https://commons.wikimedia.org/wiki/File:Close-up_of_Front_tire_of_a_Volkswagen_car.jpg" },
    sections: [
      {
        heading: "How to read tire size numbers, piece by piece",
        paragraphs: [
          "Take 215/55R17, a size fitted to many midsize sedans. The first number, 215, is the width of the tire in millimetres, measured across the tread. The second number, 55, is the aspect ratio: the sidewall height as a percentage of the width. On this tire the sidewall is 55 percent of 215 mm, about 118 mm tall. A lower second number means a shorter, stiffer sidewall; a higher one means a taller, softer sidewall.",
          "The letter R means radial construction, which is how almost every car tire is built today. The last number, 17, is the diameter of the wheel the tire fits, in inches. Notice the mix of units: width in millimetres, sidewall as a percentage, wheel in inches. That is simply how the code grew up, and it is why the numbers look odd until someone splits them apart.",
          "Some sizes carry a letter before the width. P means passenger car, LT means light truck, and T means a temporary spare, as in the T155/70D17 spare listed for a 2019 Toyota Camry. An LT tire is built stronger for load than a P tire of the same numbers, so the letter is part of the size, not decoration.",
        ],
      },
      {
        heading: "Load index and speed rating: the 94V after the size",
        paragraphs: [
          "After the size you will usually see a number and a letter together, such as 94V. The number is the load index, a code for the most weight one tire can carry at its rated pressure. Index 94 means 670 kg (1,477 lb) per tire, 95 means 690 kg, and 91 means 615 kg. Truck sizes run higher: the 102 on a 225/65R17 RAV4 tire means 850 kg per tire.",
          "The letter is the speed rating, the highest speed the tire is rated to carry that load at. H means 210 km/h (130 mph), V means 240 km/h (149 mph), W means 270 km/h (168 mph) and Y means 300 km/h (186 mph). It is a capability rating from testing, not a speed anyone should aim for on the road.",
          "When you replace tires, match or exceed both figures from the door jamb sticker. A tire that is the right size but a lower load index is the wrong tire, even if it fits the wheel and looks identical.",
        ],
      },
      {
        heading: "Where to find your tire size",
        paragraphs: [
          "The size is moulded into the sidewall of every tire, usually in large raised letters near the wheel rim. It is also printed on the sticker inside the driver's door jamb, together with the correct cold pressures and the spare size. The owner's manual lists every size the maker offered for your model.",
          "If the sidewall and the sticker disagree, a previous owner changed wheels or tire size. The sidewall tells you what is fitted now; the sticker tells you what the car was designed for. That difference is worth knowing before you order replacements.",
          "Check all four tires, not just one. Mixed sizes front and rear are normal on some sports cars, but on a family car they usually mean someone replaced two tires with whatever was on the shelf.",
        ],
      },
      {
        heading: "Common tire sizes on cars in this library",
        paragraphs: [
          "One model rarely has one size. A 2019 Toyota Camry was sold on 205/65R16, 215/55R17, 235/45R18 or 235/40R19 depending on trim, and a 2019 Honda Civic on 215/55R16, 215/50R17 or 235/40R18. A 2021 Toyota Corolla runs from 195/65R15 on the base car to 225/40R18 on the sporty trims. Bigger wheel, shorter sidewall, nearly the same overall diameter: that is the pattern in the chart below.",
          "The overall diameter column is simple arithmetic from the code itself: wheel diameter in millimetres plus two sidewalls. It is there so you can see why a 19 inch Camry tire is not actually taller than the 16 inch one.",
        ],
        table: {
          caption: "Common car tire sizes from this library, with overall diameter worked out from the size code. The last column compares each diameter with 205/65R16.",
          headers: ["Tire size", "Width", "Sidewall height", "Overall diameter", "Diameter vs 205/65R16"],
          rows: [
              ["205/65R16", "205 mm (8.1 in)", "133 mm", "673 mm (26.5 in)", "+0.0%"],
              ["215/55R17", "215 mm (8.5 in)", "118 mm", "668 mm (26.3 in)", "-0.7%"],
              ["235/45R18", "235 mm (9.3 in)", "106 mm", "669 mm (26.3 in)", "-0.6%"],
              ["235/40R19", "235 mm (9.3 in)", "94 mm", "671 mm (26.4 in)", "-0.3%"],
              ["195/65R15", "195 mm (7.7 in)", "127 mm", "634 mm (25.0 in)", "-5.7%"],
              ["205/55R16", "205 mm (8.1 in)", "113 mm", "632 mm (24.9 in)", "-6.1%"],
              ["215/50R17", "215 mm (8.5 in)", "108 mm", "647 mm (25.5 in)", "-3.9%"],
              ["235/40R18", "235 mm (9.3 in)", "94 mm", "645 mm (25.4 in)", "-4.1%"]
          ],
        },
      },
      {
        heading: "Tire size is not tire pressure",
        paragraphs: [
          "The most common mistake is inflating to the maximum pressure printed on the tire sidewall. That number is the tire's limit, not your car's setting. Your car's pressure is on the door jamb sticker, measured cold, and it is often 32 to 35 PSI even when the tire allows 44 or 51.",
          "Under-inflation wears the shoulders of the tread and builds heat. Over-inflation wears the centre and makes the car skittish over bumps. A cheap gauge and a monthly check prevent both, and our tire pressure guide explains the door jamb versus sidewall numbers in full.",
        ],
      },
      {
        heading: "Changing to a different tire size",
        paragraphs: [
          "Sticking to the sizes the maker offered for your model keeps the speedometer, gearing, clearances and driver-assistance systems correct. That is why the Camry's four factory sizes all land within about one percent of the same overall diameter, as the chart above shows.",
          "Going wider or taller than the factory list is a modification, not a replacement. It needs checking for rubbing at full steering lock and over bumps, for load index, and for how far the diameter moves the speedometer. A good tire shop will do those checks before selling you anything, and our tire size comparison chart shows what actually changes between common sizes.",
        ],
      },
    ],
    faq: [
      { question: "What does the R in 215/55R17 mean?", answer: "R stands for radial construction, the way the tire's internal cords are laid. Almost every modern car tire is a radial, so the letter rarely changes your buying decision." },
      { question: "What do the numbers 215/55R17 mean?", answer: "215 is the width in millimetres, 55 is the sidewall height as a percentage of the width (about 118 mm here), R means radial, and 17 is the wheel diameter in inches." },
      { question: "What do 94V after the tire size mean?", answer: "94 is the load index, meaning 670 kg (1,477 lb) per tire, and V is the speed rating, 240 km/h (149 mph). Match or exceed both when you replace tires." },
      { question: "Where is my tire size written on the car?", answer: "On the sidewall of every tire, and on the sticker inside the driver's door jamb with the correct pressures. If they disagree, someone changed the wheels or size before you." },
      { question: "Can I fit a different tire size than the door sticker shows?", answer: "Only a size the maker offered for your model, or one a tire shop has checked for clearance, load index and overall diameter. A taller or wider tire changes the speedometer reading and can rub at full steering lock." },
      { question: "Why does my car have several tire sizes listed?", answer: "Makers fit different wheels to different trims. A 2019 Camry came on 16, 17, 18 or 19 inch wheels depending on trim, each with its own size but nearly the same overall diameter." },
    ],
    links: [
      { label: "Tire size chart by car: every model in the library", href: "/specs/tire-size/" },
      { label: "2019 Toyota Camry tire size and pressure", href: "/toyota/camry/2019/tire-size/" },
      { label: "2019 Honda Civic tire size and pressure", href: "/honda/civic/2019/tire-size/" },
      { label: "2021 Toyota Corolla tire size and pressure", href: "/toyota/corolla/2021/tire-size/" },
      { label: "2019 Toyota RAV4 tire size and pressure", href: "/toyota/rav4/2019/tire-size/" },
      { label: "2021 Ford F-150 tire sizes", href: "/ford/f-150/2021/tire-size/" },
    ],
    relatedGuides: ["tire-size-comparison-chart", "tire-pressure-door-jamb-vs-sidewall", "lug-nut-torque-explained"],
  },
  {
    slug: "what-oil-viscosity-numbers-mean",
    title: "What Does 0W-20 Mean? Oil Viscosity Numbers Explained",
    seoTitle: "What Does 0W-20 Mean? 0W-16 vs 0W-20 vs 5W-30",
    description: "What 0W-20 means on the oil bottle, how 0W-16 vs 0W-20 differ once warm, and why the grade in your manual beats thicker-is-safer guesswork.",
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
        heading: "0W-16 vs 0W-20: can you swap them?",
        paragraphs: [
          "These two grades are close cousins, not twins. Both flow like a 0W oil on a cold start, but 0W-16 stays thinner at full temperature. Engines specified for 0W-16, like the 2019 Camry 2.5L, were tested and fuel-economy rated on that thinner oil.",
          "Toyota's own manuals for those engines allow 0W-20 only as a temporary stand-in if 0W-16 is unavailable, with a return to 0W-16 at the next change. Going the other way, putting 0W-16 in an engine specified for 0W-20, is not something manuals bless. When in doubt, the filler cap and the manual agree with each other; follow them.",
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
    title: "Battery Group Size Chart: How to Find Your Size",
    seoTitle: "Battery Group Size Chart: 24F, 47, 48, 94R Explained",
    description: "Battery group size chart for common cars, where the group is printed on your battery, and what Group 47, 94R and H6 actually describe.",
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
        heading: "Battery group size chart for cars in this library",
        paragraphs: [
          "The chart below covers the group sizes that actually appear across the models in this library, with the European H-code for the same case where one exists. It is a starting point for shopping, not a substitute for the label on your battery, because makers change fitments by year and option.",
          "For the full picture, the battery size hub lists every model with its group, and each group has its own page showing every car here that uses it. If you want the physical case measurements behind these numbers, see the battery group dimensions guide.",
        ],
        table: {
          caption: "Common battery group sizes in this library and the H-code for the same case.",
          headers: ["Group size", "Same case as", "Seen in this library on"],
          rows: [
            ["Group 24F", "—", "Toyota Tacoma"],
            ["Group 35", "—", "Toyota Corolla (early years)"],
            ["Group 47", "H5 / LN2", "Honda CR-V, Toyota hybrids (auxiliary)"],
            ["Group 48", "H6 / LN3", "Ford F-150, Chevrolet Equinox"],
            ["Group 49", "H8", "Chevrolet Silverado, Ford F-150 (option)"],
            ["Group 51 / 51R", "—", "Honda Civic"],
            ["Group 94R", "H7", "Ford F-150, Chevrolet Silverado, Ram 1500"],
          ],
        },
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
      { label: "Battery group size chart by car: every model", href: "/specs/battery-size/" },
      { label: "Cars that use a Group 94R battery", href: "/battery-size/group-94r/" },
      { label: "Cars that use a Group 48 battery", href: "/battery-size/group-48/" },
      { label: "2021 Ford F-150 battery size", href: "/ford/f-150/2021/battery-size/" },
      { label: "2019 Toyota RAV4 battery size", href: "/toyota/rav4/2019/battery-size/" },
      { label: "2019 Toyota Camry battery size", href: "/toyota/camry/2019/battery-size/" },
    ],
    relatedGuides: ["battery-group-dimensions", "hybrid-car-oil-differences", "when-to-change-cabin-and-air-filters"],
  },
  {
    slug: "wiper-blade-size-mistakes",
    title: "Wiper Blade Size Chart: Find Your Sizes by Car",
    seoTitle: "Wiper Blade Size Chart & Finder: Driver + Passenger",
    description: "Wiper blade size chart for common cars: driver, passenger and rear lengths, how to find yours, and the fitting mistakes that leave streaks.",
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
        heading: "Wiper blade size chart for common cars",
        paragraphs: [
          "These are real fitments from the manuals behind this library. Notice how rarely the two front blades match, and how the rear blade, where there is one, is much shorter than either front blade.",
          "To find your own sizes, start from the wiper size hub, which lists every model here, or use the reverse lookup there: pick a driver blade length and see every car in the library that uses it. Then confirm against your manual before buying, because a mid-generation change can move a size by an inch.",
        ],
        table: {
          caption: "Wiper blade sizes from this library, in inches.",
          headers: ["Car", "Driver side", "Passenger side", "Rear"],
          rows: [
            ["2019 Toyota Camry", "26 in", "20 in", "None (sedan)"],
            ["2019 Toyota RAV4", "26 in", "16 in", "12 in"],
            ["2020 Chevrolet Equinox", "24 in", "18 in", "12 in"],
            ["2021 Chevrolet Silverado", "21.7 in", "21.7 in", "None (truck)"],
            ["2021 Ford F-150", "Same both sides", "Same both sides", "None (truck)"],
          ],
        },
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
      { label: "Wiper blade size chart by car: every model", href: "/specs/wiper-size/" },
      { label: "Cars with a 26 inch driver wiper blade", href: "/wiper-size/26-inch/" },
      { label: "2019 Toyota Camry wiper sizes", href: "/toyota/camry/2019/wiper-size/" },
      { label: "2019 Toyota RAV4 wiper sizes", href: "/toyota/rav4/2019/wiper-size/" },
      { label: "2020 Chevrolet Equinox wiper sizes", href: "/chevrolet/equinox/2020/wiper-size/" },
      { label: "2021 Chevrolet Silverado wiper sizes", href: "/chevrolet/silverado/2021/wiper-size/" },
    ],
    relatedGuides: ["when-to-change-cabin-and-air-filters", "how-to-read-your-tire-size"],
  },
  {
    slug: "lug-nut-torque-explained",
    title: "Lug Nut Torque Specs by Car: Chart and How to Tighten",
    seoTitle: "Lug Nut Torque Specs Chart: Camry 76 to F-150 150",
    description: "Lug nut torque specs chart for common cars and trucks, from 76 ft-lb on a Camry to 150 on an F-150, plus the star pattern that seats a wheel flat.",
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
        heading: "Lug nut torque specs chart",
        paragraphs: [
          "These figures come from the owner's manuals behind this library. They show the spread clearly: family cars cluster in the 76 to 83 ft-lb range, crossovers sit near 100, and full-size trucks run 130 to 150 ft-lb. Your exact year and wheel type decide, so treat the chart as a map and your manual as the address.",
        ],
        table: {
          caption: "Lug nut torque specs from this library. Always confirm against your own manual.",
          headers: ["Car", "Lug nut torque"],
          rows: [
            ["Toyota Camry, RAV4, Corolla", "76 ft-lb (103 Nm)"],
            ["Honda Civic, CR-V", "80 ft-lb"],
            ["Toyota Tacoma (to 2023)", "83 ft-lb"],
            ["Chevrolet Equinox", "100 ft-lb"],
            ["Ram 1500", "130 ft-lb"],
            ["Chevrolet Silverado 1500", "140 ft-lb"],
            ["Ford F-150", "150 ft-lb"],
            ["2024 Toyota Tacoma", "97 ft-lb aluminium wheels, 154 ft-lb steel wheels"],
          ],
        },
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
      { label: "Lug nut torque specs by car: every model", href: "/specs/lug-nut-torque/" },
      { label: "2019 Toyota Camry lug nut torque", href: "/toyota/camry/2019/lug-nut-torque/" },
      { label: "2021 Ford F-150 lug nut torque", href: "/ford/f-150/2021/lug-nut-torque/" },
      { label: "2021 Ram 1500 lug nut torque", href: "/ram/1500/2021/lug-nut-torque/" },
      { label: "2021 Toyota Tacoma lug nut torque", href: "/toyota/tacoma/2021/lug-nut-torque/" },
    ],
    relatedGuides: ["tire-pressure-door-jamb-vs-sidewall", "how-to-read-your-tire-size"],
  },
  {
    slug: "coolant-types-and-colours-not-to-mix",
    title: "Coolant Types and Colours: Honda Type 2, Dex-Cool and More",
    seoTitle: "Coolant Types: Honda Type 2, Dex-Cool, Toyota, Ford",
    description: "Coolant colour is only dye; the chemistry differs by maker. Honda Type 2, Toyota Super Long Life, Dex-Cool and Ford Yellow explained, and what not to mix.",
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
        heading: "Honda Type 2 coolant, up close",
        paragraphs: [
          "Honda Long-Life Antifreeze/Coolant Type 2 is the coolant Honda specifies across the Civic, CR-V and Accord in this library, and it comes pre-mixed 50/50, ready to pour. That pre-mix matters: you do not add water to it, and you do not strengthen it with concentrate. What is in the bottle is the mixture Honda tested.",
          "Type 2 is dyed blue, which tempts people to top it up with any blue coolant. Resist that. Nissan's blue long-life coolant and Honda's blue Type 2 are different formulations from different makers, and colour is the only thing they share. If you drive a Honda, the bottle should say Honda Type 2, or genuinely meet Honda's specification, before it goes in.",
          "The same discipline applies to every make. If you are asking what type of coolant your car needs, our by-make coolant guide lists the exact specification for Toyota, Honda, Ford, GM, Ram, Nissan and Tesla from their manuals.",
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
    relatedGuides: ["what-type-of-coolant-does-my-car-need", "hybrid-car-oil-differences", "overfilling-engine-oil-risks"],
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
    relatedGuides: ["how-to-read-your-tire-size", "tire-size-comparison-chart", "lug-nut-torque-explained"],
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

  {
    slug: "tire-size-comparison-chart",
    title: "Tire Size Comparison Chart: Common Sizes Side by Side",
    seoTitle: "Tire Size Comparison Chart: Width, Diameter, Speedo",
    description: "Tire size comparison chart for common car and truck sizes: width, sidewall and diameter side by side, and what a size change does to your speedometer.",
    minutes: 5, updated: "2026-12-31",
    intro: "Comparing tire sizes comes down to three numbers you can work out from the code itself: width, sidewall height and overall diameter. The charts below put common sizes side by side, from a Corolla's 195/65R15 to an F-150's 275/65R18, so you can see what actually changes when the numbers change. Every diameter here is plain arithmetic from the size code, not a measurement claim.",
    image: "/images/guides/tire-size-comparison-chart.jpg",
    imageAlt: "Stacks of car tires of different widths lined up outside a tire shop",
    imageCredit: { author: "Massimilianogalardi", licence: "CC BY-SA 3.0", licenceUrl: "https://creativecommons.org/licenses/by-sa/3.0", sourceUrl: "https://commons.wikimedia.org/wiki/File:Stack_of_tires.jpg" },
    sections: [
      {
        heading: "How the comparison numbers are worked out",
        paragraphs: [
          "A tire size code contains its own dimensions. Width is the first number in millimetres. Sidewall height is the second number as a percentage of that width. Overall diameter is the wheel diameter converted to millimetres, plus two sidewalls, one at the top and one at the bottom.",
          "Worked example: a 215/55R17 is 215 mm wide, its sidewall is 55 percent of 215, about 118 mm, and its overall diameter is 17 inches (432 mm) plus two 118 mm sidewalls, about 668 mm. The same arithmetic produces every figure in the charts below. Real tires vary a little by brand and tread depth, so treat the last few millimetres as approximate.",
        ],
      },
      {
        heading: "Car and crossover sizes compared",
        paragraphs: [
          "These are sizes fitted to cars in this library: Corolla, Camry, Civic and RAV4 among them. Read the last column first. The Camry's factory sizes, 205/65R16 through 235/40R19, all sit within about one percent of the same diameter, even though the wheels grow by three inches. The sidewall shrinks as the wheel grows, and the total stays put. That is deliberate, and it is what keeps the speedometer honest across trims.",
          "The 225/65R17 from the RAV4 is the odd one out in this list, about 8 percent taller than the Camry baseline. It belongs on a crossover with the ground clearance and gearing for it. Diameter is the number that decides whether a size belongs on your car at all; width mostly decides how it looks and grips.",
        ],
        table: {
          caption: "Car and crossover tire sizes compared. Diameter worked out from the size code; last column is diameter difference versus 205/65R16.",
          headers: ["Tire size", "Width", "Sidewall height", "Overall diameter", "vs 205/65R16"],
          rows: [
            ["195/65R15", "195 mm (7.7 in)", "127 mm", "634 mm (25.0 in)", "-5.7%"],
            ["205/65R16", "205 mm (8.1 in)", "133 mm", "673 mm (26.5 in)", "+0.0%"],
            ["215/55R17", "215 mm (8.5 in)", "118 mm", "668 mm (26.3 in)", "-0.7%"],
            ["225/65R17", "225 mm (8.9 in)", "146 mm", "724 mm (28.5 in)", "+7.6%"],
            ["235/45R18", "235 mm (9.3 in)", "106 mm", "669 mm (26.3 in)", "-0.6%"],
            ["235/40R19", "235 mm (9.3 in)", "94 mm", "671 mm (26.4 in)", "-0.3%"]
          ],
        },
      },
      {
        heading: "Truck and SUV sizes compared",
        paragraphs: [
          "Truck sizes live in a different world: a 265/70R17 is about 803 mm tall, roughly 130 mm more than a Camry tire. Within the truck world the same rule applies, though. Ford fits both 265/70R17 and 275/65R18 to the F-150 depending on trim, and they land about 1.5 percent apart in diameter.",
          "Dropping to a 245/70R17, the base F-150 fitment, takes about 3.5 percent off the diameter versus the 265/70R17. That is a factory choice on the lighter truck, with gearing and calibration to match, not a swap to make casually on a truck built for the taller tire.",
        ],
        table: {
          caption: "Truck and SUV tire sizes compared. Last column is diameter difference versus 265/70R17.",
          headers: ["Tire size", "Width", "Sidewall height", "Overall diameter", "vs 265/70R17"],
          rows: [
            ["245/70R17", "245 mm (9.6 in)", "172 mm", "775 mm (30.5 in)", "-3.5%"],
            ["265/70R17", "265 mm (10.4 in)", "186 mm", "803 mm (31.6 in)", "+0.0%"],
            ["275/65R18", "275 mm (10.8 in)", "179 mm", "815 mm (32.1 in)", "+1.5%"],
            ["225/60R18", "225 mm (8.9 in)", "135 mm", "727 mm (28.6 in)", "-9.4%"],
            ["235/55R19", "235 mm (9.3 in)", "129 mm", "741 mm (29.2 in)", "-7.7%"]
          ],
        },
      },
      {
        heading: "What a diameter change does to the speedometer",
        paragraphs: [
          "Your speedometer counts wheel revolutions and assumes the factory tire diameter. Fit a taller tire and each revolution carries you further, so your real speed is higher than the needle shows, by roughly the same percentage as the diameter change. A tire 1.5 percent taller means an indicated 60 mph is really about 61 mph, and the odometer under-counts distance by the same share.",
          "A shorter tire does the reverse: the speedometer over-reads and the odometer clocks up miles you did not travel. Small changes inside the factory size list barely register. Changes of several percent are worth a conversation with a tire shop about recalibration, gearing and clearance before you buy, not after.",
          "Width changes have their own effects. A wider tire needs a wide enough wheel, clearance at full steering lock, and it can follow road ruts more eagerly. None of that shows in the diameter column, which is why diameter matching is necessary but not sufficient.",
        ],
      },
      {
        heading: "Comparing sizes the sensible way",
        paragraphs: [
          "Start from the sizes your maker offered for your model, which our tire size hub lists by car. Compare diameter first, then load index and speed rating, then width and clearance. If the size you want is not on the factory list and moves diameter by more than a percent or two, treat it as a modification and get it checked properly.",
        ],
      },
    ],
    faq: [
      { question: "How do you compare two tire sizes?", answer: "Compare overall diameter first, worked out as wheel diameter plus two sidewalls, then width, load index and speed rating. Diameter decides speedometer accuracy and clearance; the rest decides fit and strength." },
      { question: "Is 215/55R17 bigger than 205/65R16?", answer: "Wider, but slightly shorter overall: about 668 mm diameter against 673 mm, roughly 0.7 percent smaller. That is why both can be factory sizes on the same Camry." },
      { question: "How much diameter change is too much?", answer: "Factory size lists usually stay within about one percent. Beyond a couple of percent, speedometer error, gearing and clearance all need checking by a tire shop before you commit." },
      { question: "Does a taller tire make the speedometer read low?", answer: "Yes. A taller tire covers more ground per revolution, so real speed is higher than indicated by about the diameter percentage. A 1.5 percent taller tire turns an indicated 60 mph into roughly 61 mph." },
      { question: "Are these diameters measured or calculated?", answer: "Calculated from the size code: wheel inches converted to millimetres plus two sidewalls. Individual brands vary by a few millimetres, so use the chart for comparison, not as a clearance guarantee." },
    ],
    links: [
      { label: "Tire size chart by car: every model in the library", href: "/specs/tire-size/" },
      { label: "2019 Toyota Camry tire size and pressure", href: "/toyota/camry/2019/tire-size/" },
      { label: "2019 Toyota RAV4 tire size and pressure", href: "/toyota/rav4/2019/tire-size/" },
      { label: "2021 Ford F-150 tire sizes", href: "/ford/f-150/2021/tire-size/" },
      { label: "2021 Toyota Corolla tire size and pressure", href: "/toyota/corolla/2021/tire-size/" },
    ],
    relatedGuides: ["how-to-read-your-tire-size", "tire-pressure-door-jamb-vs-sidewall", "lug-nut-torque-explained"],
  },
  {
    slug: "what-type-of-coolant-does-my-car-need",
    title: "What Type of Coolant Does My Car Need?",
    seoTitle: "What Type of Coolant Does My Car Need? By Make",
    description: "What type of coolant your car needs, by make: Honda Type 2, Toyota Super Long Life, Ford Yellow, Dex-Cool, Mopar OAT, Nissan blue and Tesla.",
    minutes: 5, updated: "2026-12-31",
    intro: "Your car needs the coolant specification named in its owner's manual, and that specification differs by make: Honda Type 2 for a Civic or Accord, Toyota Super Long Life for a Camry, Motorcraft Yellow for a recent F-150, Dex-Cool for a Silverado. The chart below lists the exact type for every make in this library, taken from the manuals behind our spec pages. Colour alone never answers this question.",
    image: "/images/guides/what-type-of-coolant-does-my-car-need.jpg",
    imageAlt: "Bottles of ready-to-use 50/50 antifreeze coolant on a shop shelf",
    imageCredit: { author: "Just a Man", licence: "CC BY 4.0", licenceUrl: "https://creativecommons.org/licenses/by/4.0", sourceUrl: "https://commons.wikimedia.org/wiki/File:Bardahl_Tir_Refrigerante.jpg" },
    sections: [
      {
        heading: "Coolant type by make",
        paragraphs: [
          "Find your make in the chart, then confirm the exact specification and capacity for your year and engine on the coolant hub. Makers do change specifications over time, Ford's switch from Orange to Yellow being the example in this library, so the year matters as well as the badge.",
        ],
        table: {
          caption: "Coolant type by make, from the owner's manuals behind this library.",
          headers: ["Make", "Coolant type specified", "Notes"],
          rows: [
            ["Toyota", "Toyota Super Long Life Coolant", "Ethylene-glycol HOAT; Camry, RAV4, Corolla, Tacoma"],
            ["Honda", "Honda Long-Life Antifreeze/Coolant Type 2", "Pre-mixed 50/50, ready to pour; Civic, CR-V, Accord"],
            ["Ford", "Motorcraft Yellow Prediluted (WSS-M97B57-A2)", "Recent F-150; older trucks specified Motorcraft Orange"],
            ["Chevrolet (GM)", "Dex-Cool, 50/50 with clean drinkable water", "Silverado and Equinox"],
            ["Ram and Jeep", "Mopar 10 Year/150,000 Mile OAT (MS.90032)", "Ram 1500 and Wrangler"],
            ["Nissan", "Genuine Nissan Long Life Antifreeze/Coolant (blue)", "Pre-diluted; Rogue and Altima"],
            ["Tesla", "Battery coolant, sealed system", "Model Y: no routine replacement, do not open the reservoir"],
          ],
        },
      },
      {
        heading: "Why colour does not answer the question",
        paragraphs: [
          "Coolant colour is dye. Honda Type 2 is blue and Nissan's long-life coolant is blue, but they are different formulations. Toyota's Super Long Life is pink, Dex-Cool is orange, Ford Yellow is, as the name says, yellow, and none of those colours is a specification. Two bottles the same colour can hold different chemistries, and topping up by colour is how mixed, shortened-life coolant happens.",
          "Read the bottle for the specification, not the shade. If it names your maker's specification, it is a candidate. If it only promises compatibility with all colours, it has told you about dye, not about your engine.",
        ],
      },
      {
        heading: "Pre-mixed, concentrate, and the 50/50 rule",
        paragraphs: [
          "Honda Type 2 and Nissan's blue coolant come pre-mixed 50/50, ready to pour, and adding water to them only weakens the mixture. Dex-Cool is specified as a 50/50 mix with clean drinkable water, so a concentrate bottle needs diluting exactly as directed. Ford's Yellow is sold prediluted to its specification.",
          "Plain water alone is never the fill. It freezes, it corrodes, and every manual in this library says so in one wording or another. A little clean water in a genuine emergency beats running low, but the mixture then needs correcting properly.",
        ],
      },
      {
        heading: "Finding your exact type and capacity",
        paragraphs: [
          "The chart gets you to the right family. Your exact answer, including how many quarts or litres the system holds and whether a hybrid has a second circuit, is on the coolant page for your car. Start from the coolant hub, pick your model and year, and match the specification printed there when you buy.",
          "If what is already in the car is unknown, or colours suggest someone mixed types before you, a drain and refill with the correct specification is the clean reset. Topping up a mystery mixture only preserves the mystery.",
        ],
      },
    ],
    faq: [
      { question: "What type of coolant does a Honda need?", answer: "Honda Long-Life Antifreeze/Coolant Type 2, pre-mixed 50/50. It is specified across the Civic, CR-V and Accord in this library, and it should not be diluted or replaced by another blue coolant." },
      { question: "What type of coolant does a Toyota need?", answer: "Toyota Super Long Life Coolant, an ethylene-glycol HOAT, specified for the Camry, RAV4, Corolla and Tacoma here. Match that specification rather than shopping by its pink colour." },
      { question: "Can I use universal coolant in any car?", answer: "Only if the bottle genuinely meets your maker's specification. Compatible-with-all-colours is a claim about dye. The specification name or number is what your engine cares about." },
      { question: "What coolant does a Tesla Model Y use?", answer: "A sealed battery coolant system. Tesla's manual says it does not need replacement for the life of the vehicle under most circumstances and the reservoir should not be opened, so there is nothing to top up." },
      { question: "How do I know what coolant is already in my car?", answer: "Service records are the honest answer; colour is not proof. If it is unknown or mixed, drain and refill with the specified type so you know what you have." },
    ],
    links: [
      { label: "Coolant type and capacity by car: every model", href: "/specs/coolant/" },
      { label: "2019 Honda Civic coolant type and capacity", href: "/honda/civic/2019/coolant/" },
      { label: "2023 Honda Accord coolant type and capacity", href: "/honda/accord/2023/coolant/" },
      { label: "2019 Toyota Camry coolant type and capacity", href: "/toyota/camry/2019/coolant/" },
      { label: "2021 Ford F-150 coolant type and capacity", href: "/ford/f-150/2021/coolant/" },
      { label: "2021 Nissan Rogue coolant type and capacity", href: "/nissan/rogue/2021/coolant/" },
      { label: "Tesla Model Y coolant", href: "/tesla/model-y/2020/coolant/" },
    ],
    relatedGuides: ["coolant-types-and-colours-not-to-mix", "hybrid-car-oil-differences"],
  },
  {
    slug: "battery-group-dimensions",
    title: "Battery Group Dimensions: Case Sizes in Inches and mm",
    seoTitle: "Battery Group Dimensions Chart: 24F, 47, 48, 94R",
    description: "Battery group dimensions chart: length, width and height for Group 24F, 35, 47, 48, 49, 51R and 94R, and how to measure your tray before you buy.",
    minutes: 4, updated: "2026-12-31",
    intro: "A battery group size is a case size, so each group has standard dimensions. A Group 48 (H6) case is about 278 mm long, 175 mm wide and 190 mm tall, while a Group 94R (H7) stretches to 315 mm long at the same width and height. The chart below gives the dimensions for the groups used by cars in this library, so you can check a tray with a tape measure before you spend money.",
    image: "/images/guides/battery-group-dimensions.jpg",
    imageAlt: "A 12 volt EFB car battery showing its rectangular case, top cover and terminal layout",
    imageCredit: { author: "Rombat france", licence: "CC BY-SA 4.0", licenceUrl: "https://creativecommons.org/licenses/by-sa/4.0", sourceUrl: "https://commons.wikimedia.org/wiki/File:Batterie_TUNDRA_EFB.jpg" },
    sections: [
      {
        heading: "Dimensions chart for common group sizes",
        paragraphs: [
          "These are the maximum overall case dimensions from the Battery Council International group size reference, the system behind the group numbers. Individual brands build cases a few millimetres smaller, which is why two batteries of the same group can measure slightly differently on a shelf. Use the chart to judge fit, and the group number on your old battery to judge correctness.",
          "Notice the H-code family: Group 47, 48, 94R and 49 share the same width and height and differ only in length, stepping from 242 mm up to 353 mm. That is why a longer H-size sometimes physically fits a tray built for a shorter one, and why length is the dimension to measure first.",
        ],
        table: {
          caption: "Battery group dimensions, maximum overall case size (length x width x height), BCI reference.",
          headers: ["Group size", "Dimensions (mm)", "Dimensions (inches)", "Same case as"],
          rows: [
            ["Group 24F", "273 x 173 x 229", "10.7 x 6.8 x 9.0", "—"],
            ["Group 35", "230 x 175 x 225", "9.1 x 6.9 x 8.9", "—"],
            ["Group 47", "242 x 175 x 190", "9.5 x 6.9 x 7.5", "H5 / LN2"],
            ["Group 48", "278 x 175 x 190", "10.9 x 6.9 x 7.5", "H6 / LN3"],
            ["Group 49", "353 x 175 x 190", "13.9 x 6.9 x 7.5", "H8"],
            ["Group 51 / 51R", "238 x 129 x 223", "9.4 x 5.1 x 8.8", "—"],
            ["Group 94R", "315 x 175 x 190", "12.4 x 6.9 x 7.5", "H7"],
          ],
        },
      },
      {
        heading: "Dimensions are only half the fit",
        paragraphs: [
          "The group number also fixes where the terminals sit. The R in 51R and 94R means the posts are reversed compared with the plain number, and 24F likewise flips the layout versus a plain 24. A battery with perfect dimensions and reversed posts leaves your cables short, which is the classic failed fitting.",
          "Height matters under a low bonnet, and the hold-down matters everywhere: a battery that fits the tray but cannot be clamped will move, and movement kills batteries. The narrow Group 51R case, only 129 mm wide, shows why measuring width matters too; it fits Honda engine bays that a standard-width case never will.",
        ],
      },
      {
        heading: "Measuring your tray before you buy",
        paragraphs: [
          "Measure the tray or the old battery: length, width, and height to the underside of the closed bonnet, then note which side the positive terminal is on. Compare with the chart, and keep a few millimetres of honesty in hand, because the chart is a maximum and your tray is a fact.",
          "Then confirm the group for your exact car on the battery size hub, where every model lists its group and each group page lists the cars that use it. Dimensions tell you what fits the hole; the group number tells you what the car was built for, and the two should agree.",
        ],
      },
    ],
    faq: [
      { question: "What are the dimensions of a Group 48 battery?", answer: "About 278 x 175 x 190 mm (10.9 x 6.9 x 7.5 inches) maximum overall. Group 48 is the same case as the European H6 or LN3." },
      { question: "What is the difference between Group 47, 48 and 94R dimensions?", answer: "Length only. All three are 175 mm wide and 190 mm tall; the 47 is 242 mm long, the 48 is 278 mm and the 94R is 315 mm." },
      { question: "Why do two batteries of the same group measure differently?", answer: "The chart gives maximum overall dimensions for the group. Brands build cases a few millimetres under the maximum, so shelf measurements vary slightly while the fitment stays the same." },
      { question: "Can I fit a longer battery if the tray has room?", answer: "Sometimes, within the H-code family, if the hold-down still clamps it, the cables reach the correct posts and the bonnet clears. The specified group remains the safe default, especially on stop-start cars that need a specific AGM or EFB type." },
    ],
    links: [
      { label: "Battery group size chart by car: every model", href: "/specs/battery-size/" },
      { label: "Cars that use a Group 48 battery", href: "/battery-size/group-48/" },
      { label: "Cars that use a Group 94R battery", href: "/battery-size/group-94r/" },
      { label: "2021 Ford F-150 battery size", href: "/ford/f-150/2021/battery-size/" },
      { label: "2019 Honda Civic battery size", href: "/honda/civic/2019/battery-size/" },
    ],
    relatedGuides: ["how-to-find-your-battery-group-size", "when-to-change-cabin-and-air-filters"],
  },
];
