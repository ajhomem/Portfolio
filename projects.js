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
      { type: "image", label: "Breadboard", src: "assets/work/reindeer-breadboard-led-strip.jpg", caption: "Early test: one ESP32 on a breadboard driving an LED strip" },
      { type: "image", label: "Dashboard", src: "assets/work/reindeer-dashboard.png", caption: "Home screen on the Pi's 7 inch display; Prancer is out of range, so it gets its commands through Dancer" },
      { type: "image", label: "Controls", src: "assets/work/reindeer-controls.png", caption: "Per-reindeer color, RGBW sliders, effects, speed and brightness" },
      { type: "image", label: "Signal map", src: "assets/work/reindeer-network.png", caption: "Live signal between every pair of boards, weakest links listed first" },
      { type: "image", label: "Pixel map", src: "assets/work/reindeer-pixel-map.png", caption: "Mapping a folded strip by tapping each lit section on the reindeer outline" }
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
  }
];

/* About you: shown in the header. */
window.PROFILE = {
  name: "Albert",
  headline: "Automation & design engineer",
  intro:
    "I design machines and the controls that run them, from concept sketches and CAD through PLC code and commissioning. This site is a look at some of the projects I've worked on, both past and current, with the drawings, photos and models behind them. It's a work in progress. A lot of my older designs and files are still spread across old drives, so I'll keep adding projects as I find them. If it looks a little light right now, that's why. It's not everything I've done, just what I've pulled together so far.",
  email: "aj.homem@gmail.com",
  links: [
    { label: "LinkedIn", url: "https://www.linkedin.com/in/alberthomem/" }
  ]
};

/* PARKED: hidden until each has a render, photo or 3D model to show.
   Rule: only publish projects that have at least one picture or model.
   To bring it back, add media and move the entry into window.PROJECTS above.

  {
    id: "deck-design",
    title: "Backyard deck design",
    year: "2026",
    role: "CAD design & material estimate",
    tools: "SolidWorks",
    tags: ["Mechanical"],
    summary:
      "A side project helping a friend replace the deck at their rental. I modeled it in SolidWorks to compare materials and figure out exactly what to buy.",
    sections: [
      { heading: "The problem", text: "A friend fixing up their rental needed to replace the backyard deck. They were trying to decide between materials and wanted a realistic idea of what each would cost and look like before committing." },
      { heading: "The idea", text: "Model the deck against the house in CAD, compare materials there, then pull the quantities and cost straight from the model." },
      { heading: "The fix", text: "I built a SolidWorks assembly with a mock-up of the house, the structural lumber and the decking. We used it to compare options and went with composite decking so it would last as long as possible. I took the material list from the model and added a few extra boards as a margin." },
      { heading: "Looking back", text: "The estimate came in really close, and the spare boards never got used. Honestly, SolidWorks was mostly an excuse to brush up on my CAD skills. There are better tools made just for deck design, but it was fun and it was accurate." }
    ],
    media: []
  },

  {
    id: "flow-carts",
    title: "Flow meter carts",
    status: "Ongoing",
    year: "2026",
    role: "Concept, proposal & design",
    tools: "Industrial sensing & controls, CAD",
    tags: ["Automation", "Mechanical", "Controls"],
    summary:
      "Current work: a new generation of flow meter carts that I pitched to my employer. The first one is in daily use, and operators don't have to stand and watch every batch anymore.",
    sections: [
      { heading: "The problem", text: "The facility relied on expensive, aging flow meters on mobile carts. Replacing them would cost a lot without adding anything new, and since the meters only measured flow, operators had to stand by and watch every batch." },
      { heading: "The idea", text: "I proposed building a new generation of meter carts around modern industrial sensing and controls. Start with an R&D cart to prove the concept, then move to purpose-built carts that are easier to move around." },
      { heading: "The result", text: "The R&D cart is in daily use for batching, and it turned into a set-it-and-forget-it tool. Operators start a batch and go do other work. The meter on it costs a fraction of the units it replaces. The first rollout went over well, and a more compact cart design is next in line." },
      { heading: "Looking back", text: "This one was about taking an idea to leadership, proving it with a working prototype, and iterating toward a production design." }
    ],
    media: []
  }
*/
