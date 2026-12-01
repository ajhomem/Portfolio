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
    media     list of files to show. type is one of:
                "image"  PNG, JPG or SVG diagram
                "pdf"    PDF shown in an inline page viewer
                "model"  3D model, GLB or glTF (convert STEP/STL first, see README)

  Put the files in the assets/ folder and point "src" at them.
*/
window.PROJECTS = [
  {
    id: "conveyor-diverter",
    title: "Conveyor diverter cell",
    year: "2023",
    role: "Controls & mechanical design",
    tools: "Allen-Bradley PLC, SolidWorks, AutoCAD Electrical",
    tags: ["Automation", "Controls", "Mechanical"],
    summary:
      "Sample project. Designed a pneumatic diverter to split totes across two outbound lanes. Wrote the PLC sequence, sized the actuator and tuned the belt speed loop. Throughput went from 31 to 43 totes per minute with no jams across an 8 hour test.",
    media: [
      { type: "image", src: "assets/sample-control-diagram.svg", caption: "Belt speed control loop" },
      { type: "pdf", src: "assets/sample-design-report.pdf", caption: "Design report, 2 pages" },
      { type: "model", src: "assets/sample-bracket.glb", caption: "Actuator mounting bracket" }
    ]
  },
  {
    id: "palletizing-cell",
    title: "Robotic palletizing cell",
    year: "2022",
    role: "Cell layout & safety design",
    tools: "FANUC ROBOGUIDE, AutoCAD",
    tags: ["Automation", "Robotics"],
    summary:
      "Sample project. Laid out a two-pallet robotic cell with fencing, light curtains and an operator station. Checked robot reach and cycle time in simulation before ordering hardware.",
    media: [
      { type: "image", src: "assets/sample-cell-layout.svg", caption: "Cell plan view" }
    ]
  },
  {
    id: "fixture-design",
    title: "Weld fixture redesign",
    year: "2021",
    role: "Mechanical design",
    tools: "SolidWorks, GD&T",
    tags: ["Mechanical", "Design"],
    summary:
      "Sample project. Reworked a weld fixture to cut changeover time. Combined three brackets into one machined part and added quick-release clamps.",
    media: [
      { type: "model", src: "assets/sample-bracket.glb", caption: "Bracket, drag to rotate" },
      { type: "pdf", src: "assets/sample-design-report.pdf", caption: "Drawing package" }
    ]
  }
];

/* About you: shown in the header. */
window.PROFILE = {
  name: "Albert",
  headline: "Automation & design engineer",
  intro:
    "I design machines and the controls that run them, from concept sketches and CAD through PLC code and commissioning. Below is a selection of past work with the diagrams, drawings and models behind it.",
  email: "you@example.com",
  links: [
    { label: "LinkedIn", url: "https://www.linkedin.com/" },
    { label: "Résumé (PDF)", url: "assets/sample-design-report.pdf" }
  ]
};
