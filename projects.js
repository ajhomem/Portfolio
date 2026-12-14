/*
  YOUR PROJECTS LIVE HERE. This is the only file you need to edit to add work.

  Each project has:
    id        short name with no spaces, used in links (#conveyor-diverter)
    title     project name
    year      when you did it
    role      what you did
    tools     software / hardware used
    tags      used for the filter buttons at the top
    status    optional badge next to the title, e.g. "In progress"
    summary   one or two sentence intro
    sections  optional write-up: list of { heading, text } (problem, idea, fix, looking back)
    media     list of files to show. Optional "label" sets the tab name. type is one of:
                "image"  PNG, JPG or SVG diagram
                "pdf"    PDF shown in an inline page viewer
                "model"  3D model, GLB or glTF (convert STEP/STL first, see README)

  Put the files in the assets/ folder and point "src" at them.
*/
window.PROJECTS = [
  {
    id: "flow-carts",
    title: "Flow meter carts",
    status: "Ongoing",
    year: "2026",
    role: "Concept, proposal & design",
    tools: "SolidWorks, IFM sensors (IO-Link), PLC & touchscreen, automated valve",
    tags: ["Automation", "Mechanical", "Controls"],
    summary:
      "Current work: I pitched a new generation of flow meter carts to my employer and designed three of them in SolidWorks. The R&D cart is built, tested and in daily use for batching. Operators start a batch and move on to other work instead of standing there watching it.",
    sections: [
      { heading: "The problem", text: "The facility I work at relied on expensive flow meters mounted on carts. Some are obsolete and will have to be replaced when they fail, at a high cost per unit and with nothing new for the money. They only measured flow, so operators had to stand by and watch every batched job, which ate up a lot of time." },
      { heading: "The idea", text: "I brought a concept to my employer: build the meter carts around newer technology. An IFM flow meter that can also measure capacitance, at a fraction of the cost, so in theory it can pick up a change in product (water concentration) and close the valve on its own. A touchscreen and PLC with an automatic shut-off valve, so jobs are automated and monitored instead of watched. Remote monitoring over cellular, and one cart that can do different jobs through the screen. The plan was to start with an R&D cart to test and use the system, move to purpose-built carts for everyday use, and once the ergonomics are settled, rebuild the extruded aluminum frame in stainless steel as the standard." },
      { heading: "The fix", text: "I designed three carts in SolidWorks (below). The operator enters a target volume on the touchscreen and presses start. The flow meter totalizes the flow, and the valve closes early by a preset offset that accounts for how long it physically takes to close, which keeps the batches accurate. All the components are IFM, talking over IO-Link, and a valve with position control and automatic shutoff handles accuracy and safety." },
      { heading: "The three carts", table: {
          head: ["Cart", "Status", "What it is"],
          rows: [
            ["R&D instrument cart", "Built and tested, in daily use for water batching", "Extruded aluminum frame on casters, with the touchscreen enclosure up top and the meter run across the middle. Sanitary tri-clamps and adapters take it from the cart's 2 inch system to the facility's 3 inch lines where needed."],
            ["2 inch flow cart", "Design concept", "A slimmed-down, purpose-built cart that's easier to move around."],
            ["3 inch flow meter cart", "Design concept, next in line", "Compact layout with a low center of gravity. This will be the final frame design no matter the pipe size."]
          ]
        } },
      { heading: "Looking back", text: "The first cart has gone over really well, and there's a lot of interest in building more. It turned into a set-it-and-forget-it tool: operators enter a batch and go do other work, which was the whole point. A second accuracy test with product is under way, and its results will kick off the 3 inch cart. For me this one was about taking my own idea to leadership, proving it with a working prototype, and iterating toward a production design." }
    ],
    media: [
      { type: "image", label: "Render", src: "assets/work/flow-cart-rnd-render.jpg", caption: "SolidWorks render of the R&D instrument cart" },
      { type: "model", label: "3D: R&D cart", src: "assets/work/flow-cart-rnd.glb", caption: "R&D instrument cart, drag to rotate (4.2 MB, loads when you open this tab)" },
      { type: "image", label: "Built", src: "assets/work/flow-cart-assembled.jpg", caption: "The R&D cart fully assembled, before it went out to the floor" },
      { type: "image", label: "In use", src: "assets/work/flow-cart-in-use.jpg", caption: "The R&D cart hooked up and running a batch at the facility" },
      { type: "model", label: "3D: 2 in concept", src: "assets/work/flow-cart-2in.glb", caption: "2 inch flow cart concept, drag to rotate (3.3 MB)" },
      { type: "model", label: "3D: 3 in concept", src: "assets/work/flow-cart-3in.glb", caption: "3 inch flow meter cart concept, next in line (4.4 MB)" }
    ]
  },

  {
    id: "reindeer-lights",
    title: "Reindeer light controller (ESP32)",
    status: "In progress",
    year: "2026",
    role: "Idea, hardware & testing, code written with Claude (AI)",
    tools: "ESP32 (Arduino C++), ESP-NOW, Raspberry Pi, Python, HTML/JS, Claude (AI)",
    tags: ["Embedded", "Software", "Controls"],
    summary:
      "A personal project, still in progress. I'm building it for a set of LED reindeer for family and friends, spread across a few yards, so they all light up together. It snowballed into a wireless lighting system run from one touchscreen.",
    sections: [
      { heading: "The problem", text: "The reindeer used string lights, which were a pain to tie on, and every reindeer had its own switch, so you couldn't turn them all on and off together." },
      { heading: "The idea", text: "Swap the string lights for LED strips, held on with a clip design I've been working on. Then it snowballed. If they're all on LED strips, why not sync them? Then colors, then animations, then reins that light up too, all in sync." },
      { heading: "The fix", text: "Each reindeer gets an ESP32 driving an RGBW LED strip, plus an optional one for the reins. They all run the same firmware and talk to each other directly over ESP-NOW (no Wi-Fi router), passing messages along, so a reindeer only needs to reach one neighbor to get its commands. A Raspberry Pi with a 7 inch touchscreen runs the dashboard: colors, brightness, effects, schedules, a signal map between boards, and a tap-to-map tool for strips that fold back on themselves. A shared clock keeps the animations lined up, so one effect can run from Deer 1 through the reins to Deer 2 and on to the sleigh. Firmware updates go out over the air through the same mesh and roll back if something goes wrong. There's also a software current limit (about 12 A per deer) so I don't cook the 12 V supply." },
      { heading: "Looking back", text: "Building this for family and friends has been fun and exciting. It started as a mounting problem and turned into a networked lighting system. It's also the first project where I leaned hard on AI. I came up with the idea, picked the hardware and tested everything on real boards, and Claude wrote most of the code (firmware, the Pi dashboard and the docs) as I described what I wanted and what wasn't working. Where it's at now: the proof of concept works on the bench. Power distribution and actually mounting everything on the reindeer are still being worked out." }
    ],
    media: [
      { type: "image", label: "Overview", src: "assets/work/reindeer-architecture.svg", caption: "System overview: Pi touchscreen, USB bridge and the reindeer relay mesh" },
      { type: "image", label: "On the bench", src: "assets/work/reindeer-pi-touchscreen-bench.jpg", caption: "The Pi touchscreen running the dashboard on my desk, next to an ESP32" },
      { type: "image", label: "Controller board", src: "assets/work/reindeer-esp32-board-1.jpg", caption: "The LED controller board I soldered up on perfboard: level shifter for the LED data line, plus screw terminals for power and the strip" },
      { type: "image", label: "Back side", src: "assets/work/reindeer-esp32-board-2.jpg", caption: "Underside of the board, hand-soldered traces" },
      { type: "image", label: "With antenna", src: "assets/work/reindeer-esp32-board-3.jpg", caption: "The same board with an ESP32-32U and an external antenna for more range between yards" },
      { type: "image", label: "Breadboard", src: "assets/work/reindeer-breadboard-led-strip.jpg", caption: "Early test: one ESP32 on a breadboard driving an LED strip" },
      { type: "image", label: "Dashboard", src: "assets/work/reindeer-dashboard.png", caption: "Home screen on the Pi's 7 inch display; Prancer is out of range, so it gets its commands through Dancer" },
      { type: "image", label: "Controls", src: "assets/work/reindeer-controls.png", caption: "Per-reindeer color, RGBW sliders, effects, speed and brightness" },
      { type: "image", label: "Signal map", src: "assets/work/reindeer-network.png", caption: "Live signal between every pair of boards, weakest links listed first" },
      { type: "image", label: "Pixel map", src: "assets/work/reindeer-pixel-map.png", caption: "Mapping a folded strip by tapping each lit section on the reindeer outline" }
    ]
  },
  {
    id: "barcode-inspection",
    title: "Barcode inspection and reject system",
    year: "2017",
    role: "Design, PLC programming, wiring & commissioning",
    tools: "SolidWorks, Allen-Bradley PLC & HMI, Keyence barcode camera, encoders",
    tags: ["Automation", "Mechanical", "Controls"],
    summary:
      "An automatic inspection and reject system for the end of a breakfast cookie packaging line. It checks every case for a bad barcode or an open flap and pushes the failures off before they jam the next machine. I designed, programmed, wired and commissioned it in about three months.",
    sections: [
      { heading: "The problem", text: "The customer had two problems at the end of their line. Bad barcodes were a quality issue: someone had to stand and watch for them, and they often got missed. Open flaps on the cases were the bigger problem for production, because a case with an open flap would jam the downstream equipment if nobody caught it." },
      { heading: "The idea", text: "An inspection and reject system that checks every case automatically and pulls out anything with a bad barcode or an open flap before it reaches the rest of the line, so nobody has to stand there watching." },
      { heading: "The fix", text: "A Keyence barcode camera read and verified each code as cases passed over an inspection belt. For open flaps, a photo-eye under the middle of the belt measured each case's length, and a set of photo-eyes on each side checked whether a flap stuck out past the edge of the case. Two encoders, one on the inspection belt and one on the reject belt, tracked each case's position and pass/fail status from the inspection point to the reject point. An air cylinder on a small linear rail pushed failed cases off the line. An Allen-Bradley PLC and HMI ran the whole thing." },
      { heading: "Looking back", text: "It worked. It caught bad codes and open flaps automatically and cut down on line downtime, though I don't have specific numbers. The biggest challenge was the schedule: I had to develop the entire project in about three months to make a December install. And the inspection belts were a pain to replace. If I did it again, I'd put more effort into making them easy to service." }
    ],
    media: [
      { type: "image", label: "CAD", src: "assets/work/barcode-cad-model.jpg", caption: "SolidWorks model of the inspection and reject conveyor" },
      { type: "image", label: "CAD overview", src: "assets/work/barcode-cad-laptop.jpg", caption: "The full assembly in SolidWorks during the design" },
      { type: "image", label: "CAD detail", src: "assets/work/barcode-cad-detail.jpg", caption: "Detail of the side plate, linear rail and belt drive" },
      { type: "image", label: "Frame 1", src: "assets/work/barcode-frame-build-1.jpg", caption: "Frame build in the shop" },
      { type: "image", label: "Frame 2", src: "assets/work/barcode-frame-build-2.jpg", caption: "Inspection belt module going into the frame" },
      { type: "image", label: "Frame 3", src: "assets/work/barcode-frame-build-3.jpg", caption: "Frame with the drive motor mounted" },
      { type: "image", label: "Belts", src: "assets/work/barcode-inspection-belts.jpg", caption: "Inspection belts in the shop, before the camera and sensors went on" },
      { type: "image", label: "Underside", src: "assets/work/barcode-reject-underside.jpg", caption: "Underside of the reject conveyor" },
      { type: "image", label: "Sensor mount", src: "assets/work/barcode-sensor-mount.jpg", caption: "Photo-eye on its adjustable mount" }
    ]
  },
  {
    id: "parallel-line-merge",
    title: "Parallel line merge",
    year: "2017",
    role: "Mechanical design & PLC programming",
    tools: "SolidWorks, Allen-Bradley CompactLogix, LinMot linear servo, photo-eyes",
    tags: ["Automation", "Mechanical", "Controls"],
    summary:
      "A filler was added to a packaging line, and its boxes had to merge into the main line in the same orientation, at up to 18 packages a minute. I designed custom sloped conveyors and a compact servo pusher to merge the two lines without turning the boxes, and programmed the controls.",
    sections: [
      { heading: "The problem", text: "The customer added a filler to an existing packaging line, so a second stream of boxes had to join the main line. The boxes from the new filler had to get over to the main line and merge into it in the same orientation as the boxes already on it. The line ran about 12 packages a minute on average, with a max of 18." },
      { heading: "The idea", text: "I proposed custom sloped conveyors to carry boxes from the new filler over to the main line, and a small pusher to merge the two lines without turning the boxes." },
      { heading: "The fix", text: "I designed the custom sloped conveyors and their parts (the 90 degree section was the one piece I didn't design), plus the pusher assembly, its stand and the guarding. A LinMot linear servo pushes each box into a staging spot beside the main line, and when a gap opens up on the main line, it pushes the box into the gap, so it joins without turning. Photo-eyes at the entrance, the exit and the push zone find the gaps and also catch jams. I programmed it on a small Allen-Bradley CompactLogix processor." },
      { heading: "Looking back", text: "It did exactly what it needed to do. It wasn't overly complex, and it merged the lines reliably. We did add a leg to the pusher assembly after install to make it more stable. If I did it again, I'd tie the pusher into the conveyor frame from the start." }
    ],
    media: [
      { type: "image", label: "Installed", src: "assets/work/parallel-merge-08.jpg", caption: "The sloped conveyors installed on the line" },
      { type: "image", label: "Curve", src: "assets/work/parallel-merge-09.jpg", caption: "Sloped curve carrying boxes from the new filler" },
      { type: "image", label: "Run to merge", src: "assets/work/parallel-merge-10.jpg", caption: "The conveyor run toward the main line" },
      { type: "image", label: "Pusher", src: "assets/work/parallel-merge-05.jpg", caption: "Merge pusher assembly on the bench during the build" },
      { type: "image", label: "Slope joint", src: "assets/work/parallel-merge-01.jpg", caption: "Adjustable pivot plate where the conveyor changes slope" },
      { type: "image", label: "Joint installed", src: "assets/work/parallel-merge-16.jpg", caption: "The pivot joint installed, with the belt running over it" },
      { type: "image", label: "Fit-up", src: "assets/work/parallel-merge-03.jpg", caption: "Marking and fitting the side frames during the build" },
      { type: "image", label: "Detail", src: "assets/work/parallel-merge-04.jpg", caption: "Side frame detail during fit-up" },
      { type: "image", label: "Sections", src: "assets/work/parallel-merge-02.jpg", caption: "Two conveyor sections bolted together" }
    ]
  },
  {
    id: "carton-orientor",
    title: "Ice cream carton orientor",
    year: "2013",
    role: "Mechanical design, panel build & commissioning",
    tools: "SolidWorks, Allen-Bradley PLC, servo & HMI",
    tags: ["Automation", "Mechanical", "Controls"],
    summary:
      "A servo-driven pusher system that lines up ice cream cartons before they go into a spiral blast freezer, so nobody has to stand there fixing pile-ups by hand.",
    sections: [
      { heading: "The problem", text: "The filling machines sent cartons single file onto a wide conveyor that fed a spiral blast freezer. When the longer products ran, cartons backed up at the transfer and fell off. The fix at the time was a person standing in front of the freezer moving packages by hand." },
      { heading: "The idea", text: "My boss and mentor at the time came up with the concept: hold the cartons back with a gate, then push them into place with a servo-driven plate. There were two incoming lines, so we needed two systems running side by side. We looked at air cylinders for the push, but package sizes varied and each product needed its own stroke so we wouldn't crush the ice cream, so we went with a servo." },
      { heading: "The fix", text: "Pusher plates on linear guides, driven by a servo through a gearbox and HTD belt, and a stainless stop gate running in UHMW guides on an air cylinder. Metering gates upstream spaced the cartons out so each push had room, and short products that didn't cause the problem could bypass the whole thing. An Allen-Bradley PLC ran the servo drives and stored a stroke length recipe for each product, with an HMI for the operators." },
      { heading: "Looking back", text: "It worked, and they didn't need someone standing at the freezer anymore. I learned a lot on this one. A mechanic helping with the build pointed out the bearings would be a pain to service, so I redesigned how they were mounted and reached. We spent a lot of time on the safety doors and ended up with a big hinged cage that opens up fully for cleaning and service. The floor wasn't level, so the flat feet got cut off and swapped for adjustable ones. The build ran off hand-drawn electrical sketches, and I did the proper wiring drawings after install. And honestly, it was overbuilt. With little time to iterate and not much experience, we could have moved engine blocks with it." }
    ],
    media: [
      { type: "image", label: "Render", src: "assets/work/orientor-render.jpg", caption: "SolidWorks render of the orientor frame and guarding" },
      { type: "model", label: "3D model", src: "assets/work/orientor.glb", caption: "Full assembly, drag to rotate (13 MB)" },
      { type: "image", label: "Installed", src: "assets/work/orientor-installed.jpg", caption: "The machine installed on the line" },
      { type: "image", label: "Servo", src: "assets/work/orientor-servo.jpg", caption: "Servo actuator driving the pusher" },
      { type: "pdf", label: "Drawings", src: "assets/work/orientor-drawings.pdf", caption: "Drawing set excerpt, 5 sheets: assembly, framework and belt tensioning" },
      { type: "image", label: "HMI", src: "assets/work/orientor-hmi.jpg", caption: "Operator HMI and controls" },
      { type: "image", label: "Panel", src: "assets/work/orientor-panel.jpg", caption: "Control panel" }
    ]
  },
  {
    id: "reject-conveyor",
    title: "Reject conveyor",
    year: "2013",
    role: "Project manager & mechanical design",
    tools: "SolidWorks, AutoCAD",
    tags: ["Automation", "Mechanical"],
    summary:
      "A reject station that catches shipping cases with open flaps and pushes them off the line before they jam the next machine. My first project as project manager.",
    sections: [
      { heading: "The problem", text: "After a packer loaded cans into cardboard cases, some came out with open flaps. Those cases jammed the next machine in hard-to-reach spots. Nothing was checking the cases, so there was a person watching the line, and they didn't catch them all." },
      { heading: "The idea", text: "The first idea was a camera system, but it cost too much. So the plan became: find the open cases, push them off the main conveyor, and send them down sloped gravity roller conveyors to a spot where operators could grab them." },
      { heading: "The fix", text: "A metering conveyor and a slick-top conveyor spaced the cases out going into an inspection area. Laser photo-eyes checked each case for open flaps. Encoders to measure the case were in the original design but got cut to save cost. Bad cases got pushed off by a two-way pusher onto the roller conveyors. A PLC ran it with no HMI, and product changeovers were done by moving the photo-eyes." },
      { heading: "Looking back", text: "It finished on time and worked well. The gravity conveyors ended up hitting the motor and gearbox, so I redesigned the drive to mount under the conveyor instead of on the side, which taught me a lot about conveyor design and belt wrap around pulleys. It was also my first time as project manager. I was nervous about directing a team, but we delivered on schedule. Looking back, a camera with an HMI would have made changeovers easier, but maintenance liked how simple it was." }
    ],
    media: [
      { type: "pdf", label: "Drawings", src: "assets/work/reject-conveyor-drawings.pdf", caption: "Drawing set excerpt, 5 sheets: frame, pusher, saddle and cylinder mounts" }
    ]
  },
  {
    id: "rinse-tank",
    title: "Rinse tank hopper controls",
    year: "2013",
    role: "Electrical schematics",
    tools: "AutoCAD Electrical, relay logic",
    tags: ["Controls", "Mechanical"],
    summary:
      "A small relay-logic panel that keeps a rinse tank at the right water level and runs the sprayers. My part was the electrical schematics.",
    sections: [
      { heading: "The problem", text: "The customer needed to rinse plastic chips before processing them, which meant keeping a rinse tank at the right level and running the sprayers." },
      { heading: "The idea", text: "A rinse tank and hopper system was proposed. From what I remember, the bigger system was mostly a concept and didn't get fully built because of cost." },
      { heading: "The fix", text: "The controls were simple hard-wired relay logic, no PLC. Low and high level float switches drive two control relays with a seal-in, so the output stays on between the low and high levels. An Auto/Drain selector lets you override it by hand." },
      { heading: "Looking back", text: "It's a small job, and my memory of it is limited, but I like it as an example of keeping things simple: relay logic, labeled wiring and a clean panel layout. Like a lot of my early jobs, the drawings caught up after the build." }
    ],
    media: [
      { type: "image", label: "Panel", src: "assets/work/rinse-tank-panel.jpg", caption: "The control panel" },
      { type: "image", label: "Wiring", src: "assets/work/rinse-tank-control-wiring.png", caption: "Level control ladder diagram" },
      { type: "image", label: "Inside", src: "assets/work/rinse-tank-panel-inside.jpg", caption: "Panel interior" }
    ]
  },
  {
    id: "deck-design",
    title: "Back patio deck design",
    year: "2026",
    role: "CAD design & material estimate",
    tools: "SolidWorks",
    tags: ["Mechanical"],
    summary:
      "A side project helping a friend replace the back patio deck at their rental property. I modeled it in SolidWorks to compare materials and figure out exactly what to buy.",
    sections: [
      { heading: "The problem", text: "A friend fixing up their rental needed to replace the back patio deck. They were trying to decide between materials and wanted a realistic idea of what each would cost and look like before committing." },
      { heading: "The idea", text: "Model the deck against the house in CAD, compare materials there, then pull the quantities and cost straight from the model." },
      { heading: "The fix", text: "I built a SolidWorks assembly with a mock-up of the house, the structural lumber and the decking. We used it to compare options and went with composite decking so it would last as long as possible. I took the material list from the model and added a few extra boards as a margin." },
      { heading: "Looking back", text: "The estimate came in really close, and the spare boards never got used. Honestly, SolidWorks was mostly an excuse to brush up on my CAD skills. There are better tools made just for deck design, but it was fun and it was accurate." }
    ],
    media: [
      { type: "image", label: "Framing model", src: "assets/work/deck-framing-model.jpg", caption: "The framing in SolidWorks, modeled against a mock-up of the house" },
      { type: "image", label: "Framing", src: "assets/work/deck-framing.jpg", caption: "The framing going in, with the first composite boards down" },
      { type: "image", label: "Finished", src: "assets/work/deck-finished.jpg", caption: "The finished deck and steps" }
    ]
  }
];

/* About you: shown in the header. */
window.PROFILE = {
  name: "Albert",
  headline: "Automation & design engineer",
  intro:
    "I\'m passionate about machine design and the control systems that run them, from concept sketches and CAD through PLC code and commissioning. This site is a look at some of the projects I\'ve worked on, both past and current, with the drawings, photos and models behind them. It\'s a work in progress. A lot of my older designs and files are still spread across old drives, so I\'ll keep adding projects as I find them.",
  email: "aj.homem@gmail.com",
  links: [
    { label: "LinkedIn", url: "https://www.linkedin.com/in/alberthomem/" }
  ]
};
