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
      { type: "image", label: "Installed", src: "assets/work/reject-conveyor-1.jpg", caption: "Rejector mounted along the main conveyor" },
      { type: "pdf", label: "Drawings", src: "assets/work/reject-conveyor-drawings.pdf", caption: "Drawing set excerpt, 5 sheets: frame, pusher, saddle and cylinder mounts" },
      { type: "image", label: "Detail", src: "assets/work/reject-conveyor-2.jpg", caption: "Pusher and cylinder mounts" },
      { type: "image", label: "Structure", src: "assets/work/reject-conveyor-structure.jpg", caption: "Support structure and walkway" }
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
