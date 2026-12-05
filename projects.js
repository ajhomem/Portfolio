/*
  YOUR PROJECTS LIVE HERE. This is the only file you need to edit to add work.

  Each project has:
    id        short name with no spaces, used in links (#conveyor-diverter)
    title     project name
    year      when you did it
    role      what you did
    tools     software / hardware used
    tags      used for the filter buttons at the top
    summary   2 to 4 sentences: problem, what you did, result
    media     list of files to show. Optional "label" sets the tab name. type is one of:
                "image"  PNG, JPG or SVG diagram
                "pdf"    PDF shown in an inline page viewer
                "model"  3D model, GLB or glTF (convert STEP/STL first, see README)

  Put the files in the assets/ folder and point "src" at them.
*/
window.PROJECTS = [
  {
    id: "reindeer-lights",
    title: "Wireless reindeer light controller",
    year: "2026",
    role: "Idea, hardware & testing, code written with Claude (AI)",
    tools: "ESP32 (Arduino C++), ESP-NOW, Raspberry Pi, Python, HTML/JS, Claude (AI)",
    tags: ["Embedded", "Software", "Controls"],
    summary:
      "I wanted one touchscreen that could control all of our light-up reindeer, even though they're spread across a few different yards. Each reindeer has an ESP32 running an RGBW LED strip, and the boards pass messages along to each other, so a reindeer that's too far from the controller still gets its commands through the ones near it. The controller is a Raspberry Pi with a 7 inch touchscreen. From it I can change colors and effects and keep them in sync on every reindeer, see the signal strength between each board, map out where the strip runs on each reindeer, and push firmware updates without plugging anything in. I built this with Claude as my AI assistant. I came up with the idea, picked the hardware and tested everything on the real boards, and Claude wrote most of the code as I described what I wanted and what wasn't working. It went from a blink test to a working system in about a week.",
    media: [
      { type: "image", label: "Overview", src: "assets/work/reindeer-architecture.svg", caption: "System overview: Pi touchscreen, USB bridge and the reindeer relay mesh" },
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
      "Designed a servo-driven pusher and shuttle that turns ice cream cartons to the right orientation on a production line, with a stainless frame, belt tensioning, guarding and section conveyors. Produced the full drawing package and cut list for fabrication (9 assemblies, 70+ parts), then helped install and commission the machine and its control panel on site.",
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
    title: "Reject conveyor system",
    year: "2013",
    role: "Mechanical design & installation",
    tools: "SolidWorks, AutoCAD",
    tags: ["Automation", "Mechanical"],
    summary:
      "Designed a reject station for a food processing line: a rodless air cylinder pusher that kicks rejected cases off the main line onto 24 inch and 82 inch reject conveyors. Detailed the frame, pusher, saddles, telescoping section, supports and walkways, plus the floor cut-outs for installation.",
    media: [
      { type: "pdf", label: "Drawings", src: "assets/work/reject-conveyor-drawings.pdf", caption: "Drawing set excerpt, 5 sheets: frame, pusher, saddle and cylinder mounts" }
    ]
  },
  {
    id: "rinse-tank",
    title: "Rinse tank level control",
    year: "2013",
    role: "Mechanical & controls design, panel build",
    tools: "SolidWorks, AutoCAD Electrical",
    tags: ["Controls", "Mechanical"],
    summary:
      "Designed a rinse tank hopper and the relay logic that keeps it filled: high and low level switches drive two control relays, and a selector switch chooses automatic fill or drain through a solenoid valve. Drew the wiring diagram and built the field control panel.",
    media: [
      { type: "image", label: "Panel", src: "assets/work/rinse-tank-panel.jpg", caption: "Field control panel as installed" },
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
    "I design machines and the controls that run them, from concept sketches and CAD through PLC code and commissioning. Below is a selection of past work with the diagrams, drawings and models behind it.",
  email: "aj.homem@gmail.com",
  links: [
    { label: "LinkedIn", url: "https://www.linkedin.com/in/alberthomem/" }
  ]
};
