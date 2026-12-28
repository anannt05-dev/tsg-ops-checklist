/**
 * TSG Operations Checklist — Master Configuration (v1)
 * Outlet Active: Andheri Lokhandwala | Khar West: Blank slot ready for Phase 2
 */

window.TSG_CONFIG = {
  // Live Google Apps Script Web App URL (connected to TSG Operations Checklist - Master)
  APPS_SCRIPT_URL: "https://script.google.com/macros/s/AKfycbz9ynycToR5DOj4_SGW98hTIDm_MMeEVo1ASob4S22V7qo_VWwQxR3BccfUQIkF728S/exec",

  OUTLETS: [
    { id: "ANDHERI", name: "Andheri Lokhandwala", active: true, badge: "LIVE" },
    { id: "KHAR", name: "Khar West", active: false, badge: "COMING SOON" }
  ],

  DEFAULT_STAFF: {
    ANDHERI: [
      "Manager on Duty",
      "Rahul",
      "Suresh",
      "Amit",
      "Pooja",
      "Deepak",
      "Other Staff"
    ],
    KHAR: []
  },

  PROBLEM_REASONS: [
    { id: "STOCK", en: "Out of Stock", hi: "Stock Khatam" },
    { id: "BROKEN", en: "Broken / Faulty", hi: "Toota / Kharab" },
    { id: "PENDING", en: "Pending / No Time", hi: "Pending / Time Nahi Mila" },
    { id: "MISMATCH", en: "Cash / Count Issue", hi: "Cash / Hisaab Problem" },
    { id: "OTHER", en: "Other Issue", hi: "Koi Aur Problem" }
  ],

  SHIFTS: [
    { id: "OPENING", en: "Opening", hi: "Opening Shift", icon: "🌅", active: true },
    { id: "EVENING", en: "Evening", hi: "Evening Reset", icon: "🌆", active: false, note: "Step 2 — Coming next" },
    { id: "CLOSING", en: "Closing", hi: "Closing Shift", icon: "🌙", active: false, note: "Step 2 — Coming next" }
  ],

  ZONES: {
    ANDHERI: {
      OPENING: [
        {
          id: "OUTSIDE_OPEN",
          en: "Outside Dining",
          hi: "Bahar ka Dining Area",
          icon: "🪑",
          roleEn: "Steward / Helper",
          roleHi: "Steward / Helper",
          active: true,
          requiresProofPhoto: true,
          proofPromptEn: "Take 1 wide live photo of Outside Dining setup from the entrance/gate angle",
          proofPromptHi: "Bahar ke poore dining setup ka 1 live photo lo",
          tasks: [
            {
              id: "OUT_01",
              en: "Take a FRESH, clean, OIL-FREE dining cloth",
              hi: "Fresh, saaf, BINA TEL wala dining kapda lo",
              trapEn: "NEVER use kitchen cloth — it brings oil onto dining tables!",
              trapHi: "Kitchen ka kapda BILKUL use mat karo — tables pe tel lag jata hai!",
              schedule: "DAILY"
            },
            {
              id: "OUT_02",
              en: "Sweep outside floor, clean Patra (inside & outside), wipe Entrance Arch & remove spider webs",
              hi: "Bahar floor jhadu lagao, Patra andar-bahar saaf karo, Entrance Arch pochho aur jale hatao",
              schedule: "DAILY"
            },
            {
              id: "OUT_03",
              en: "Pressure wash crates, tables, chairs, floors, walls & boards",
              hi: "Pressure washer se crates, tables, chairs, floor, walls aur boards dho lo",
              trapEn: "Cover fans, extension boards & plug points before using water!",
              trapHi: "Paani use karne se pehle fans, extension board aur plug points dhak lo!",
              schedule: "DAYS",
              days: [1, 5], // Mon, Fri
              scheduleBadgeEn: "Mon & Fri Only",
              scheduleBadgeHi: "Sirf Somwar & Shukrawar"
            },
            {
              id: "OUT_04",
              en: "Arrange tables, chairs & standee in exact layout; place fans in right spots & clean the fans",
              hi: "Tables, chairs aur standee sahi layout mein lagao; fans sahi jagah rakho aur saaf karo",
              trapEn: "No loose wires visible anywhere",
              trapHi: "Koi bhi loose wire bahar nahi dikhna chahiye",
              schedule: "DAILY",
              media: {
                btnEn: "See Correct Layout (4 Photos)",
                btnHi: "Sahi Layout Dekho (4 Photo)",
                items: [
                  { type: "image", src: "media/outside-layout-1.jpg", captionEn: "Angle 1: Long crate table (8 chairs), crate high-bars & back fan", captionHi: "Angle 1: Bada crate table (8 chairs), crate bar stools aur pichhla fan" },
                  { type: "image", src: "media/outside-layout-2.jpg", captionEn: "Angle 2: Grey wall side — 2 small tables, green fan & plants", captionHi: "Angle 2: Grey diwar side — 2 chhote tables, green fan aur plants" },
                  { type: "image", src: "media/outside-layout-3.jpg", captionEn: "Angle 3: Full view from Entrance looking out", captionHi: "Angle 3: Entrance se bahar ka poora layout" },
                  { type: "image", src: "media/outside-layout-4.jpg", captionEn: "Angle 4: Full view from Gate looking inside", captionHi: "Angle 4: Gate se andar ki taraf poora layout" }
                ]
              }
            },
            {
              id: "OUT_05",
              en: "Clean & touch-check EVERY table top, table stand, chair top, chair back & chair legs",
              hi: "Har table top, table stand, chair top, chair back aur chair legs saaf karo aur haath laga ke check karo",
              trapEn: "Touch every chair — zero oil, stains or dust!",
              trapHi: "Har chair ko haath laga ke check karo — koi tel ya dhool nahi!",
              schedule: "DAILY"
            },
            {
              id: "OUT_06",
              en: "Clean mirrors on the outside partition with glass cleaner",
              hi: "Bahar partition ke mirrors glass cleaner se saaf karo",
              schedule: "DAILY"
            },
            {
              id: "OUT_07",
              en: "Setup every table: clean Tissue Box (reloaded), Ash Tray (coffee grind), Tent Card & clean Tissue Bucket",
              hi: "Har table pe saaf Tissue Box (bhara), Ash Tray (coffee grind), Tent Card aur saaf Tissue Bucket rakho",
              trapEn: "Tissue bucket must be clean inside & outside",
              trapHi: "Tissue bucket andar aur bahar dono se saaf hona chahiye",
              schedule: "DAILY"
            },
            {
              id: "OUT_08",
              en: "Wipe extension board (wet & dry), plug in fans (keep OFF until guest sits), check outside plugs & main switch ON",
              hi: "Extension board pochho, fan plug lagao (OFF rakho), bahar ke plug aur andar ka main switch ON check karo",
              schedule: "DAILY"
            },
            {
              id: "OUT_09",
              en: "Clean plant pots & water the plants (Big Tree, side wall plants, small pots)",
              hi: "Gamla saaf karo aur paudhon ko paani do (bada ped, wall plants, chhote pots)",
              schedule: "ALTERNATE_DAYS",
              scheduleBadgeEn: "Alternate Days",
              scheduleBadgeHi: "Ek Din Chhod Ke"
            }
          ]
        },
        {
          id: "INSIDE_OPEN",
          en: "Inside Dining",
          hi: "Andar ka Dining Area",
          icon: "🛋️",
          roleEn: "Steward / Helper",
          roleHi: "Steward / Helper",
          active: true,
          requiresProofPhoto: true,
          proofPromptEn: "Take 1 wide live photo of Inside Dining (tables, sofa, crate chairs & clean floor)",
          proofPromptHi: "Andar ke poore dining area (sofa, crate chair, floor) ka 1 live photo lo",
          tasks: [
            {
              id: "IN_01",
              en: "Take a FRESH, clean, OIL-FREE dining cloth (NOT kitchen cloth)",
              hi: "Fresh, saaf, BINA TEL wala dining kapda lo (Kitchen ka kapda nahi!)",
              trapEn: "Separate dining cloth only — zero oil!",
              trapHi: "Sirf dining wala saaf kapda use karo!",
              schedule: "DAILY"
            },
            {
              id: "IN_02",
              en: "Clean & touch-check EVERY table top, table stand, chair top, chair back & chair legs; place clean Tissue Box (>50%) & Tent Card",
              hi: "Har table top, stand, chair top, back aur legs saaf karo; bhara Tissue Box aur saaf Tent Card rakho",
              trapEn: "Touch-check top to bottom — zero oil or stains on chairs & tent cards",
              trapHi: "Haath laga ke check karo — chairs aur tent card pe koi tel ya daag nahi",
              schedule: "DAILY"
            },
            {
              id: "IN_03",
              en: "Dust off the Sofa & Sofa Back, and dust the CRATE CHAIRS",
              hi: "Sofa aur sofa ke peeche ki dhool saaf karo, aur CRATE CHAIRS ko bhi jhaad ke saaf karo",
              schedule: "DAILY"
            },
            {
              id: "IN_04",
              en: "Clean TV & switch ON both TVs (Brand Videos looping from USB), Passage light, Inside LED & Coffee Machine",
              hi: "TV saaf karo aur dono TV ON karke USB se Brand Videos chalao; Passage light, Inside LED aur Coffee Machine ON karo",
              trapEn: "If TV says 'Please scan channels', press Home -> Media -> SanDisk USB -> Beep Cheese Burger",
              trapHi: "Agar 'Scan channels' aaye, toh Home -> Media -> SanDisk USB -> Beep Cheese Burger play karo",
              schedule: "DAILY",
              media: {
                btnEn: "Watch Hindi TV Guide (1 Min)",
                btnHi: "TV Chalu Karne Ka Video Dekho",
                items: [
                  { type: "video", src: "media/tv-hindi-guide.mp4", captionEn: "Step-by-step Hindi guide: Croma TV -> Home -> Media -> SanDisk USB -> Play Brand Videos", captionHi: "Croma TV ON karne aur USB se Brand Videos chalane ka poora Hindi video" }
                ]
              }
            },
            {
              id: "IN_05",
              en: "Clean Entrance Glass with glass cleaner & Newspaper; clean Kitchen Door & Open-View glass; wipe plastic air curtain (2 clean cloths)",
              hi: "Entrance Glass ko glass cleaner aur Newspaper se saaf karo; Kitchen door/view glass aur plastic air curtain saaf karo",
              trapEn: "Zero hand marks or streaks on glass!",
              trapHi: "Glass pe haath ke nishaan bilkul nahi hone chahiye!",
              schedule: "DAILY",
              media: {
                btnEn: "Watch 5-Sec Glass Demo + Tools",
                btnHi: "Glass Saaf Karne Ka Demo Dekho",
                items: [
                  { type: "video", src: "media/glass-cleaning.mp4", captionEn: "5-second demo: Spray blue glass cleaner & wipe with crumpled newspaper", captionHi: "5-second demo: Blue glass cleaner spray karo aur newspaper se pochho" },
                  { type: "image", src: "media/glass-tools.jpg", captionEn: "Correct tools: Blue glass cleaner spray + Newspaper", captionHi: "Sahi saman: Blue glass cleaner spray + Newspaper" },
                  { type: "image", src: "media/glass-result.jpg", captionEn: "Target result: Crystal-clear entrance glass", captionHi: "Aisa bilkul chamakdaar glass hona chahiye" }
                ]
              }
            },
            {
              id: "IN_06",
              en: "Clean all Grey Mirrors with glass cleaner & paper",
              hi: "Sab Grey Mirrors glass cleaner aur paper se saaf karo",
              schedule: "DAYS",
              days: [1, 2, 3, 4, 5], // Mon-Fri
              scheduleBadgeEn: "Mon–Fri Only",
              scheduleBadgeHi: "Somwar se Shukrawar"
            },
            {
              id: "IN_07",
              en: "Mop entire Inside Dine-In floor with Phenyl / Prime Det (clean, non-smelly mop)",
              hi: "Poore inside dining area mein saaf mop aur Phenyl/Prime Det se pocha lagao",
              trapEn: "MOVE ALL TABLES & CRATE CHAIRS and mop UNDERNEATH up to the sofa!",
              trapHi: "SAARE TABLES AUR CRATE CHAIRS HATA KE NEECHE POCHA LAGAO!",
              schedule: "DAILY",
              media: {
                btnEn: "Watch Mopping Demo Video",
                btnHi: "Table Hata Ke Pocha Video Dekho",
                items: [
                  { type: "video", src: "media/mop-under-tables.mp4", captionEn: "Correct mopping method: Move crate chairs & pull tables out, mop underneath up to sofa, repeat on left side too", captionHi: "Sahi tarika: Crate chairs aur tables hata ke neeche pocha lagao, left side bhi repeat karo" }
                ]
              }
            },
            {
              id: "IN_08",
              en: "Start Air Freshener (Air Wick) & start Mosquito Liquid (if required) + kill hidden mosquitoes with racket",
              hi: "Air Freshener chalu karo, zaroorat ho toh Mosquito Liquid ON karo aur racket se chhupe machhar maaro",
              schedule: "DAILY"
            },
            {
              id: "IN_09",
              en: "Spray cockroach killer in wall corners, under tables, sofa corners, door cracks, washroom cabinet & toilet drain",
              hi: "Cockroach spray maaro: diwar kone, table neeche, sofa kone, darwaze ki darar, washroom cabinet aur drain mein",
              schedule: "DAYS",
              days: [3, 5, 6, 0], // Wed, Fri, Sat, Sun
              scheduleBadgeEn: "Wed, Fri, Sat, Sun",
              scheduleBadgeHi: "Budh, Shukra, Shani, Ravi"
            },
            {
              id: "IN_10",
              en: "Switch ON Music System (Volume 14), connect mobile to Spotify & play Bollywood / Trending / Pop / Hit playlist",
              hi: "Music System ON karo (Volume 14), Spotify connect karo aur Bollywood/Trending/Hit playlist chalao",
              schedule: "DAILY"
            }
          ]
        },
        {
          id: "POS_OPEN",
          en: "POS & Counter",
          hi: "POS aur Counter Opening",
          icon: "🖥️",
          roleEn: "Cashier / Manager",
          roleHi: "Cashier / Manager",
          active: true,
          requiresProofPhoto: false,
          tasks: [
            {
              id: "POS_01",
              en: "Start PC & verify Internet connection is live",
              hi: "PC chalu karo aur Internet chal raha hai check karo",
              trapEn: "If PC or Internet fails, inform Manager immediately",
              trapHi: "PC ya Internet na chale toh turant Manager ko call karo",
              schedule: "DAILY"
            },
            {
              id: "POS_02",
              en: "Launch Petpooja POS app & login with your Manager ID",
              hi: "Petpooja POS app kholo aur Manager ID se login karo",
              schedule: "DAILY"
            },
            {
              id: "POS_03",
              en: "Launch Google Chrome tabs: check & login to BharatPe, Cashier Sheets & WhatsApp Web",
              hi: "Google Chrome kholo: BharatPe, Cashier Sheets aur WhatsApp Web login check karo",
              schedule: "DAILY"
            },
            {
              id: "POS_04",
              en: "Recheck Night Cash Handover — count opening cash & report any mismatch immediately",
              hi: "Night Cash Handover gino aur verify karo — koi bhi fark ho toh turant report karo",
              trapEn: "Tap ❌ PROBLEM immediately if even ₹10 is short or mismatched!",
              trapHi: "Agar ₹10 ka bhi fark ho toh turant ❌ PROBLEM dabao!",
              schedule: "DAILY"
            },
            {
              id: "POS_05",
              en: "Check that the Bills File is in place at the counter",
              hi: "Counter pe Bills File apni jagah pe hai check karo",
              schedule: "DAILY"
            },
            {
              id: "POS_06",
              en: "Inside Petpooja POS, check & update Out-of-Stock (OOS) items and verify OOS dates",
              hi: "Petpooja POS mein Out-of-Stock (OOS) items aur unki date check/update karo",
              schedule: "DAILY"
            },
            {
              id: "POS_07",
              en: "Open Zomato & Swiggy — verify outlet is live and Owner-instructed offers are active",
              hi: "Zomato aur Swiggy khol ke check karo ki Owner ke bataye offers live hain",
              trapEn: "Check BOTH Zomato AND Swiggy offers every morning!",
              trapHi: "Zomato AUR Swiggy dono ke offers check karo!",
              schedule: "DAILY"
            },
            {
              id: "POS_08",
              en: "Check bill/KOT thermal printer paper roll & BharatPe QR/card machine ready",
              hi: "Bill/KOT printer paper roll aur BharatPe QR/machine ready check karo",
              schedule: "DAILY"
            }
          ]
        },
        {
          id: "PACKAGING_OPEN",
          en: "Packaging Counter",
          hi: "Packaging Counter Setup",
          icon: "📦",
          roleEn: "Packer / Helper",
          roleHi: "Packer / Helper",
          active: true,
          mode: "STOCK", // Shows FULL / LOW STOCK buttons
          requiresProofPhoto: true,
          proofPromptEn: "Take 1 live photo of the fully stocked Packaging Counter",
          proofPromptHi: "Bhare hue Packaging Counter ka 1 live photo lo",
          tasks: [
            { id: "PKG_01", en: "Corrugated Boxes — Fill stack up to Green Tape line (Fri–Sun: Yellow line)", hi: "Corrugated Boxes — Green Tape line tak bharo (Fri–Sun: Yellow line)", schedule: "DAILY" },
            { id: "PKG_02", en: "Clamshell Boxes — Fill stack up to Green Tape line (Fri–Sun: Yellow line)", hi: "Clamshell Boxes — Green Tape line tak bharo (Fri–Sun: Yellow line)", schedule: "DAILY" },
            { id: "PKG_03", en: "Paper Bags — 1 full bundle on counter + 1 backup bundle underneath", hi: "Paper Bags — 1 poora bundle counter pe + 1 backup neeche", schedule: "DAILY" },
            { id: "PKG_04", en: "350 ml Plastic Glasses + Black Lids — 1 full sleeve each + backup", hi: "350 ml Plastic Glass + Black Lid — 1 poori sleeve + backup", schedule: "DAILY" },
            { id: "PKG_05", en: "Half-Cut Burger Tray Liner Paper — Filled to top of tray", hi: "Half-Cut Burger Tray Liner Paper — Tray upar tak bhara hua", schedule: "DAILY" },
            { id: "PKG_06", en: "250 ml White Paper Cups — 1 full sleeve ready", hi: "250 ml White Paper Cups — 1 poori sleeve ready", schedule: "DAILY" },
            { id: "PKG_07", en: "300 ml Double-Layer Coffee Cups — 1 full sleeve ready", hi: "300 ml Double-Layer Coffee Cups — 1 poori sleeve ready", schedule: "DAILY" },
            { id: "PKG_08", en: "Burger Serving Steel Trays — Clean & stacked ready for service", hi: "Burger Serving Steel Trays — Saaf karke stack mein rakho", schedule: "DAILY" },
            { id: "PKG_09", en: "Delivery Essentials (Tissues, Ketchup/Oregano sachets, Straws, Tamper Seals/Stapler) — Baskets full", hi: "Delivery Saman (Tissue, Ketchup/Oregano sachet, Straw, Seals/Stapler) — Basket bhara hua", schedule: "DAILY" }
          ]
        },
        {
          id: "KITCHEN_OPEN",
          en: "Kitchen Opening",
          hi: "Kitchen Opening",
          icon: "🔥",
          roleEn: "Kitchen Team",
          roleHi: "Kitchen Team",
          active: false,
          comingNoteEn: "Next step — we will finalize Kitchen Opening tasks with you",
          comingNoteHi: "Agle step mein Kitchen tasks add honge"
        },
        {
          id: "WASHROOM_OPEN",
          en: "Washroom Opening",
          hi: "Washroom Opening",
          icon: "🚻",
          roleEn: "Housekeeping",
          roleHi: "Housekeeping",
          active: false,
          comingNoteEn: "Next step — Washroom tasks ready to activate",
          comingNoteHi: "Agle step mein Washroom tasks activate honge"
        }
      ]
    },
    KHAR: {
      OPENING: []
    }
  }
};
