/**
 * TSG Operations Checklist — Master Configuration (v1.1)
 * Outlet Active: Andheri Lokhandwala | Khar West: Blank slot ready
 * Owner PIN: 5500
 */

window.TSG_CONFIG = {
  OWNER_PIN: "5500",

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

  // Fallback only if a task doesn't define its own custom problems
  DEFAULT_PROBLEM_REASONS: [
    { en: "Item Missing / Out of Stock", hi: "Saman Khatam Hai" },
    { en: "Broken / Not Working", hi: "Toota / Kharab Hai" },
    { en: "Pending / Not Done Yet", hi: "Abhi Nahi Hua" }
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
          mediaBadge: "🖼️ Visual Guides + 3 Proof Photos",
          active: true,
          requiresProofPhoto: true,
          proofAngles: [
            {
              id: "ANGLE_1",
              en: "Angle 1: Stand at Entrance Door → Click Looking Out",
              hi: "Angle 1: Entrance Door pe khade hoke BAHAR ki taraf photo lo",
              exampleImg: "media/outside-layout-3.jpg"
            },
            {
              id: "ANGLE_2",
              en: "Angle 2: Stand at Front Gate → Click Looking Towards Shop",
              hi: "Angle 2: Front Gate pe khade hoke ANDAR shop ki taraf photo lo",
              exampleImg: "media/outside-layout-4.jpg"
            },
            {
              id: "ANGLE_3",
              en: "Angle 3: Side Corner → Show Long Table, Fans & Crate Bar",
              hi: "Angle 3: Side corner se Lamba Table, Fans aur Crate Bar ka photo lo",
              exampleImg: "media/outside-layout-1.jpg"
            }
          ],
          tasks: [
            {
              id: "OUT_01",
              en: "Pick a FRESH OIL-FREE dining cloth; sweep outside floor, wipe Entrance Arch & remove spider webs",
              hi: "Fresh BINA TEL wala dining kapda lo; bahar jhadu lagao, Entrance Arch pochho aur jale hatao",
              trapEn: "NEVER use kitchen cloth — it brings oil onto dining tables!",
              trapHi: "Kitchen ka kapda BILKUL use mat karo — tables pe tel lag jata hai!",
              schedule: "DAILY",
              media: {
                kind: "single_image",
                thumb: "media/entrance-arch-guide.jpg?v=1.3",
                btnEn: "See Where the Entrance Arch Is (Zoomed Photo)",
                btnHi: "Entrance Arch Kahaan Hai? Zoom Photo Dekho",
                items: [
                  { type: "image", src: "media/entrance-arch-guide.jpg?v=1.3", captionEn: "Wipe the marked black Entrance Arch frame & remove any spider webs", captionHi: "Marked black Entrance Arch ko pochho aur jale hatao" }
                ]
              },
              problems: [
                { en: "No clean oil-free cloth", hi: "🧺 Saaf kapda nahi hai" },
                { en: "Cloth is oily / dirty", hi: "🧼 Kapda ganda / oily hai" },
                { en: "Broom / tool missing", hi: "🧹 Jhadu / saman nahi hai" },
                { en: "Not done yet", hi: "⏳ Abhi nahi hua" }
              ]
            },
            {
              id: "OUT_02",
              en: "Arrange tables, chairs & standee in exact layout; place fans in right spots & clean the fans",
              hi: "Tables, chairs aur standee sahi layout mein lagao; fans sahi jagah rakho aur fans saaf karo",
              trapEn: "No loose wires visible anywhere",
              trapHi: "Koi bhi loose wire bahar nahi dikhna chahiye",
              schedule: "DAILY",
              problems: [
                { en: "Fan not working / damaged", hi: "🔧 Fan kharab / nahi chal raha" },
                { en: "Table or chair broken", hi: "🪑 Table / Chair toota hai" },
                { en: "Standee / banner damaged", hi: "🪧 Standee kharab hai" },
                { en: "Loose wire / safety issue", hi: "⚡ Loose wire issue" }
              ],
              media: {
                kind: "gallery",
                btnEn: "Tap to View Exact Outside Layout (4 Photos)",
                btnHi: "Sahi Outside Layout Dekho (4 Photos)",
                items: [
                  { type: "image", src: "media/outside-layout-1.jpg", captionEn: "Angle 1: Long crate table (8 chairs), crate high-bars & back fan", captionHi: "Angle 1: Bada crate table (8 chairs), crate bar stools aur pichhla fan" },
                  { type: "image", src: "media/outside-layout-2.jpg", captionEn: "Angle 2: Grey wall side — 2 small tables, green fan & plants", captionHi: "Angle 2: Grey diwar side — 2 chhote tables, green fan aur plants" },
                  { type: "image", src: "media/outside-layout-3.jpg", captionEn: "Angle 3: Full view from Entrance looking out", captionHi: "Angle 3: Entrance se bahar ka poora layout" },
                  { type: "image", src: "media/outside-layout-4.jpg", captionEn: "Angle 4: Full view from Gate looking inside", captionHi: "Angle 4: Gate se andar ki taraf poora layout" }
                ]
              }
            },
            {
              id: "OUT_03",
              en: "Clean & touch-check ALL 5 parts of every table & chair (Top, Stand, Seat, Back, Legs) with oil-free cloth; clean outside partition mirrors with glass cleaner",
              hi: "Har table aur chair ke SAARE 5 parts (Top, Stand, Seat, Back, Legs) bina tel wale kapde se pochh ke haath laga ke check karo; bahar partition mirrors glass cleaner se saaf karo",
              trapEn: "Touch every chair — zero oil or dust! (Do NOT keep tissue box/ash tray/tent card on outside tables until guests arrive)",
              trapHi: "Har chair ko haath laga ke check karo — koi tel/dhool nahi!",
              schedule: "DAILY",
              media: {
                kind: "gallery",
                btnEn: "See Table (2 Parts) & Chair (3 Parts) Guides",
                btnHi: "Table (2 Parts) aur Chair (3 Parts) Photos Dekho",
                items: [
                  { type: "image", src: "media/table-parts-guide.jpg?v=1.3", captionEn: "TABLE: Clean 1. Table Top + 2. Table Stand (oil-free cloth)", captionHi: "TABLE: 1. Table Top aur 2. Table Stand saaf karo" },
                  { type: "image", src: "media/chair-parts-guide.jpg?v=1.3", captionEn: "CHAIR: Clean 1. Chair Back + 2. Chair Seat + 3. Chair Legs", captionHi: "CHAIR: 1. Chair Back, 2. Chair Seat aur 3. Chair Legs saaf karo" }
                ]
              },
              problems: [
                { en: "Glass cleaner finished", hi: "🧴 Glass cleaner khatam" },
                { en: "Table / Chair / Mirror damaged", hi: "🔧 Table / Chair / Mirror kharab" },
                { en: "Not done yet", hi: "⏳ Abhi nahi hua" }
              ]
            },
            {
              id: "OUT_04",
              en: "Wipe extension board, connect fans (OFF until guest sits), check outside plugs & main switch ON; clean plant pots & water plants (Alternate Days)",
              hi: "Extension board pochho, fans plug lagao (OFF rakho), bahar ke plug aur main switch ON check karo; gamla saaf karo aur paudhon ko paani do (Ek Din Chhod Ke)",
              schedule: "DAILY",
              problems: [
                { en: "Extension board / plug not working", hi: "⚡ Extension board / Plug kharab" },
                { en: "Main switch / power issue", hi: "🔌 Power / Switch problem" },
                { en: "Water / pipe issue for plants", hi: "💧 Paani / Pipe problem" },
                { en: "Plant / pot damaged", hi: "🌿 Plant / Gamla kharab" }
              ]
            },
            {
              id: "OUT_05",
              en: "Pressure wash crates, tables, chairs, floors, walls & boards",
              hi: "Pressure washer se crates, tables, chairs, floor, walls aur boards dho lo",
              trapEn: "Cover fans, extension boards & plug points before using water!",
              trapHi: "Paani use karne se pehle fans, extension board aur plug points dhak lo!",
              schedule: "DAYS",
              days: [1, 5], // Mon, Fri
              scheduleBadgeEn: "Mon & Fri Only",
              scheduleBadgeHi: "Sirf Somwar & Shukrawar",
              problems: [
                { en: "Pressure washer not working", hi: "🔧 Pressure washer kharab hai" },
                { en: "No water / soap", hi: "💧 Paani / Detergent nahi hai" },
                { en: "Rain / weather issue", hi: "🌧️ Baarish / Weather issue" }
              ]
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
          mediaBadge: "🎬 3 Demo Videos",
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
              schedule: "DAILY",
              problems: [
                { en: "No clean oil-free cloth", hi: "🧺 Saaf kapda nahi hai" },
                { en: "Cloth is oily / dirty", hi: "🧼 Kapda ganda / oily hai" }
              ]
            },
            {
              id: "IN_02",
              en: "Clean & touch-check EVERY table top, table stand, chair top, chair back & chair legs; place clean Tissue Box (>50%) & Tent Card",
              hi: "Har table top, stand, chair top, back aur legs saaf karo; bhara Tissue Box aur saaf Tent Card rakho",
              trapEn: "Touch-check top to bottom — zero oil or stains on chairs & tent cards",
              trapHi: "Haath laga ke check karo — chairs aur tent card pe koi tel ya daag nahi",
              schedule: "DAILY",
              problems: [
                { en: "Tissues out of stock", hi: "📦 Tissue khatam hai" },
                { en: "Table / chair / tent card damaged", hi: "🪑 Table / Chair / Tent card toota" },
                { en: "Not done yet", hi: "⏳ Abhi nahi hua" }
              ]
            },
            {
              id: "IN_03",
              en: "Dust off the Sofa & Sofa Back, and dust the CRATE CHAIRS",
              hi: "Sofa aur sofa ke peeche ki dhool saaf karo, aur CRATE CHAIRS ko bhi jhaad ke saaf karo",
              schedule: "DAILY",
              problems: [
                { en: "Sofa / cushion torn or stained", hi: "🛋️ Sofa / Cushion phata ya daag hai" },
                { en: "Crate chair broken", hi: "🔧 Crate chair toota hai" },
                { en: "Not done yet", hi: "⏳ Abhi nahi hua" }
              ]
            },
            {
              id: "IN_04",
              en: "Clean TV & switch ON both TVs (Brand Videos looping from USB), Passage light, Inside LED & Coffee Machine",
              hi: "TV saaf karo aur dono TV ON karke USB se Brand Videos chalao; Passage light, Inside LED aur Coffee Machine ON karo",
              trapEn: "If TV says 'Please scan channels', press Home -> Media -> SanDisk USB -> Beep Cheese Burger",
              trapHi: "Agar 'Scan channels' aaye, toh Home -> Media -> SanDisk USB -> Beep Cheese Burger play karo",
              schedule: "DAILY",
              problems: [
                { en: "TV not turning ON", hi: "📺 TV chalu nahi ho raha" },
                { en: "USB / Brand video not playing", hi: "💾 USB / Video nahi chal raha" },
                { en: "Remote missing / battery dead", hi: "🔋 Remote nahi mil raha / battery khatam" },
                { en: "Light or Coffee Machine issue", hi: "⚡ Light / Coffee Machine kharab" }
              ],
              media: {
                kind: "video",
                duration: "1:22 · Hindi Audio",
                btnEn: "WATCH HINDI TV GUIDE (1:22)",
                btnHi: "TV CHALU KARNE KA VIDEO DEKHO (1:22)",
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
              problems: [
                { en: "Glass cleaner finished", hi: "🧴 Glass cleaner khatam hai" },
                { en: "No newspaper available", hi: "📰 Newspaper nahi hai" },
                { en: "Glass / air curtain damaged", hi: "🔧 Glass / Air curtain kharab" }
              ],
              media: {
                kind: "video",
                duration: "0:05 Demo + 2 Photos",
                thumb: "media/glass-tools.jpg",
                btnEn: "WATCH 5-SEC GLASS DEMO + PHOTOS",
                btnHi: "GLASS SAAF KARNE KA DEMO + PHOTO DEKHO",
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
              scheduleBadgeHi: "Somwar se Shukrawar",
              problems: [
                { en: "Glass cleaner finished", hi: "🧴 Glass cleaner khatam" },
                { en: "Mirror cracked / damaged", hi: "🔧 Mirror kharab hai" }
              ]
            },
            {
              id: "IN_07",
              en: "Mop entire Inside Dine-In floor with Phenyl / Prime Det (clean, non-smelly mop)",
              hi: "Poore inside dining area mein saaf mop aur Phenyl/Prime Det se pocha lagao",
              trapEn: "MOVE ALL TABLES & CRATE CHAIRS and mop UNDERNEATH up to the sofa!",
              trapHi: "SAARE TABLES AUR CRATE CHAIRS HATA KE NEECHE POCHA LAGAO!",
              schedule: "DAILY",
              problems: [
                { en: "Phenyl / Prime Det finished", hi: "🧴 Phenyl / Cleaner khatam hai" },
                { en: "Mop / bucket broken or smelly", hi: "🧹 Mop / Bucket kharab ya badbu hai" },
                { en: "Water not coming", hi: "💧 Paani nahi aa raha" }
              ],
              media: {
                kind: "video",
                duration: "1:11 · Demo Video",
                btnEn: "WATCH MOPPING UNDER TABLES VIDEO (1:11)",
                btnHi: "TABLE HATA KE POCHA VIDEO DEKHO (1:11)",
                items: [
                  { type: "video", src: "media/mop-under-tables.mp4", captionEn: "Correct mopping method: Move crate chairs & pull tables out, mop underneath up to sofa, repeat on left side too", captionHi: "Sahi tarika: Crate chairs aur tables hata ke neeche pocha lagao, left side bhi repeat karo" }
                ]
              }
            },
            {
              id: "IN_08",
              en: "Start Air Freshener (Air Wick) & start Mosquito Liquid (if required) + kill hidden mosquitoes with racket",
              hi: "Air Freshener chalu karo, zaroorat ho toh Mosquito Liquid ON karo aur racket se chhupe machhar maaro",
              schedule: "DAILY",
              problems: [
                { en: "Air Wick refill empty", hi: "🌸 Air Freshener khatam hai" },
                { en: "Mosquito liquid / spray empty", hi: "🦟 Mosquito liquid / spray khatam" },
                { en: "Mosquito racket not charging", hi: "🔋 Racket kharab / charge nahi" }
              ]
            },
            {
              id: "IN_09",
              en: "Spray cockroach killer in wall corners, under tables, sofa corners, door cracks, washroom cabinet & toilet drain",
              hi: "Cockroach spray maaro: diwar kone, table neeche, sofa kone, darwaze ki darar, washroom cabinet aur drain mein",
              schedule: "DAYS",
              days: [3, 5, 6, 0], // Wed, Fri, Sat, Sun
              scheduleBadgeEn: "Wed, Fri, Sat, Sun",
              scheduleBadgeHi: "Budh, Shukra, Shani, Ravi",
              problems: [
                { en: "Cockroach spray finished", hi: "🧴 Cockroach spray khatam hai" },
                { en: "Sprayer nozzle broken", hi: "🔧 Sprayer kharab hai" }
              ]
            },
            {
              id: "IN_10",
              en: "Switch ON Music System (Volume 14), connect mobile to Spotify & play Bollywood / Trending / Pop / Hit playlist",
              hi: "Music System ON karo (Volume 14), Spotify connect karo aur Bollywood/Trending/Hit playlist chalao",
              schedule: "DAILY",
              problems: [
                { en: "Speaker / system not turning ON", hi: "🔊 Speaker / Music system kharab" },
                { en: "Bluetooth / Spotify not connecting", hi: "📱 Bluetooth / Spotify connect nahi ho raha" }
              ]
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
              schedule: "DAILY",
              problems: [
                { en: "PC not starting", hi: "🖥️ PC chalu nahi ho raha" },
                { en: "No Internet / Wi-Fi down", hi: "📶 Internet / Wi-Fi band hai" }
              ]
            },
            {
              id: "POS_02",
              en: "Launch Petpooja POS app & login with your Manager ID",
              hi: "Petpooja POS app kholo aur Manager ID se login karo",
              schedule: "DAILY",
              problems: [
                { en: "Petpooja not opening / hanging", hi: "⚠️ Petpooja open nahi ho raha" },
                { en: "Login / Password issue", hi: "🔐 Login nahi ho raha" }
              ]
            },
            {
              id: "POS_03",
              en: "Launch Google Chrome tabs: check & login to BharatPe, Cashier Sheets & WhatsApp Web",
              hi: "Google Chrome kholo: BharatPe, Cashier Sheets aur WhatsApp Web login check karo",
              schedule: "DAILY",
              problems: [
                { en: "BharatPe logged out / OTP needed", hi: "💳 BharatPe login / OTP chahiye" },
                { en: "Cashier Sheet not opening", hi: "📊 Cashier Sheet nahi khul raha" },
                { en: "WhatsApp Web logged out", hi: "💬 WhatsApp Web QR scan chahiye" }
              ]
            },
            {
              id: "POS_04",
              en: "Recheck Night Cash Handover — count opening cash & report any mismatch immediately",
              hi: "Night Cash Handover gino aur verify karo — koi bhi fark ho toh turant report karo",
              trapEn: "Tap ❌ PROBLEM immediately if even ₹10 is short or mismatched!",
              trapHi: "Agar ₹10 ka bhi fark ho toh turant ❌ PROBLEM dabao!",
              schedule: "DAILY",
              problems: [
                { en: "Cash is SHORT", hi: "💸 Cash KAM hai (Short)" },
                { en: "Cash is EXTRA", hi: "💸 Cash ZYADA hai (Extra)" },
                { en: "Night entry missing / wrong", hi: "📒 Night sheet entry galat hai" }
              ]
            },
            {
              id: "POS_05",
              en: "Check that the Bills File is in place at the counter",
              hi: "Counter pe Bills File apni jagah pe hai check karo",
              schedule: "DAILY",
              problems: [
                { en: "Bills File missing", hi: "📁 Bills File nahi mil rahi" },
                { en: "File full / needs new folder", hi: "📁 File bhar gayi hai" }
              ]
            },
            {
              id: "POS_06",
              en: "Inside Petpooja POS, check & update Out-of-Stock (OOS) items and verify OOS dates",
              hi: "Petpooja POS mein Out-of-Stock (OOS) items aur unki date check/update karo",
              schedule: "DAILY",
              problems: [
                { en: "Item stuck OOS / sync issue", hi: "⚠️ OOS update nahi ho raha" },
                { en: "Unsure which items are OOS", hi: "❓ Kitchen se OOS confirm nahi hua" }
              ]
            },
            {
              id: "POS_07",
              en: "Open Zomato & Swiggy — verify outlet is live and Owner-instructed offers are active",
              hi: "Zomato aur Swiggy khol ke check karo ki Owner ke bataye offers live hain",
              trapEn: "Check BOTH Zomato AND Swiggy offers every morning!",
              trapHi: "Zomato AUR Swiggy dono ke offers check karo!",
              schedule: "DAILY",
              problems: [
                { en: "Zomato / Swiggy offer NOT live", hi: "🏷️ Offer live nahi dikh raha" },
                { en: "Outlet showing OFFLINE", hi: "🔴 Store OFFLINE dikh raha hai" },
                { en: "Partner portal login issue", hi: "🔐 Portal login issue" }
              ]
            },
            {
              id: "POS_08",
              en: "Check bill/KOT thermal printer paper roll & BharatPe QR/card machine ready",
              hi: "Bill/KOT printer paper roll aur BharatPe QR/machine ready check karo",
              schedule: "DAILY",
              problems: [
                { en: "Printer paper roll finished", hi: "🧾 Printer roll khatam hai" },
                { en: "Printer / QR machine not working", hi: "🔧 Printer / Machine kharab hai" }
              ]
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
          mode: "STOCK",
          requiresProofPhoto: true,
          proofPromptEn: "Take 1 live photo of the fully stocked Packaging Counter",
          proofPromptHi: "Bhare hue Packaging Counter ka 1 live photo lo",
          tasks: [
            { id: "PKG_01", en: "Corrugated Boxes — Fill stack up to Green Tape line (Fri–Sun: Yellow line)", hi: "Corrugated Boxes — Green Tape line tak bharo (Fri–Sun: Yellow line)", schedule: "DAILY", problems: [{ en: "Out of stock in storeroom", hi: "📦 Store mein stock khatam" }, { en: "Low stock — need to reorder", hi: "⚠️ Stock kam bacha hai (Order karo)" }, { en: "Damaged boxes", hi: "💥 Boxes kharab / geela hai" }] },
            { id: "PKG_02", en: "Clamshell Boxes — Fill stack up to Green Tape line (Fri–Sun: Yellow line)", hi: "Clamshell Boxes — Green Tape line tak bharo (Fri–Sun: Yellow line)", schedule: "DAILY", problems: [{ en: "Out of stock in storeroom", hi: "📦 Store mein stock khatam" }, { en: "Low stock — need to reorder", hi: "⚠️ Stock kam bacha hai (Order karo)" }] },
            { id: "PKG_03", en: "Paper Bags — 1 full bundle on counter + 1 backup bundle underneath", hi: "Paper Bags — 1 poora bundle counter pe + 1 backup neeche", schedule: "DAILY", problems: [{ en: "Out of stock in storeroom", hi: "📦 Store mein stock khatam" }, { en: "Low stock — need to reorder", hi: "⚠️ Stock kam bacha hai (Order karo)" }] },
            { id: "PKG_04", en: "350 ml Plastic Glasses + Black Lids — 1 full sleeve each + backup", hi: "350 ml Plastic Glass + Black Lid — 1 poori sleeve + backup", schedule: "DAILY", problems: [{ en: "Glasses out of stock", hi: "📦 350ml Glass khatam" }, { en: "Black Lids out of stock", hi: "📦 Black Lids khatam" }, { en: "Low stock — reorder", hi: "⚠️ Stock kam bacha hai" }] },
            { id: "PKG_05", en: "Half-Cut Burger Tray Liner Paper — Filled to top of tray", hi: "Half-Cut Burger Tray Liner Paper — Tray upar tak bhara hua", schedule: "DAILY", problems: [{ en: "Liner paper out of stock", hi: "📦 Liner paper khatam" }, { en: "Not cut yet", hi: "✂️ Paper cut nahi hua" }] },
            { id: "PKG_06", en: "250 ml White Paper Cups — 1 full sleeve ready", hi: "250 ml White Paper Cups — 1 poori sleeve ready", schedule: "DAILY", problems: [{ en: "Out of stock", hi: "📦 250ml Cup khatam" }, { en: "Low stock — reorder", hi: "⚠️ Stock kam bacha hai" }] },
            { id: "PKG_07", en: "300 ml Double-Layer Coffee Cups — 1 full sleeve ready", hi: "300 ml Double-Layer Coffee Cups — 1 poori sleeve ready", schedule: "DAILY", problems: [{ en: "Out of stock", hi: "📦 300ml Coffee Cup khatam" }, { en: "Low stock — reorder", hi: "⚠️ Stock kam bacha hai" }] },
            { id: "PKG_08", en: "Burger Serving Steel Trays — Clean & stacked ready for service", hi: "Burger Serving Steel Trays — Saaf karke stack mein rakho", schedule: "DAILY", problems: [{ en: "Trays dirty / not washed", hi: "🧼 Trays dhule nahi hain" }, { en: "Trays missing", hi: "❓ Trays kam hain" }] },
            { id: "PKG_09", en: "Delivery Essentials (Tissues, Ketchup/Oregano sachets, Straws, Tamper Seals/Stapler) — Baskets full", hi: "Delivery Saman (Tissue, Ketchup/Oregano sachet, Straw, Seals/Stapler) — Basket bhara hua", schedule: "DAILY", problems: [{ en: "Sachets / Tissues finished", hi: "📦 Sachet / Tissue khatam" }, { en: "Straws / Tamper Seals finished", hi: "📦 Straw / Tamper Seal khatam" }, { en: "Stapler / pins missing", hi: "📎 Stapler / Pins nahi hain" }] }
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
