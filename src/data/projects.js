// Single source of truth for all project content on the site.
// Asset paths point into public/assets/projects/<slug>/, populated by scripts/copy-assets.ps1.

const projects = [
  {
    slug: "dynamic-time-signature-device",
    title: "Dynamic Time Signature Device",
    hook: "Embedded music device with real-time audio and touch UI.",
    shortDescription:
      "An ESP32-S3 based programmable metronome device designed for musicians practicing changing time signatures, with a custom embedded UI, audio playback, SD card storage, and real-time control.",
    problem:
      "Standard metronomes handle a single fixed time signature well, but musicians playing pieces that shift meters mid-song have to stop and manually reprogram the device at every change, breaking the flow of practice.",
    solution:
      "I designed and built a pocket-sized standalone embedded metronome that plays a pre-programmed sequence of changing time signatures automatically. An ESP32-S3 running FreeRTOS drives beat-accurate audio clicks through an I2S/ES8311 codec, while a round touchscreen — built in LVGL after prototyping the layout in Figma with SquareLine Studio — shows the live time signature, tempo, and beat position.",
    myRole:
      "I owned the project end to end: hardware selection and PCB-level integration, FreeRTOS task structure, the I2S/I2C audio driver chain, the touchscreen UI build in LVGL, the SD-card song format, and the SolidWorks enclosure design.",
    keyFeatures: [
      "Compose a song as a sequence of beat, note-value, and BPM sections directly on-device",
      "Beat-accurate audio playback via a hardware timer and I2S/ES8311 codec",
      "Round touchscreen UI showing live time signature, tempo, and beat position",
      "Save and recall songs from an SD card",
      "Synchronised audio and visual cues that switch cleanly at bar boundaries",
    ],
    tools: ["ESP32-S3", "FreeRTOS", "LVGL", "SquareLine Studio", "I2S", "I2C", "ES8311", "SolidWorks", "Audacity"],
    skillsDemonstrated: [
      "Embedded real-time systems (FreeRTOS, hardware timers)",
      "Embedded UI/UX design (LVGL, Figma, SquareLine Studio)",
      "Audio driver integration (I2S/I2C codec)",
      "Mechanical enclosure design (SolidWorks)",
    ],
    challenges:
      "A board revision broke the existing audio driver and forced a rework of the I2S/I2C signal path; a mismatched UI template required rebuilding parts of the LVGL layout from scratch; and the first enclosure design didn't fit the final PCB stack-up cleanly, requiring a redesign in SolidWorks.",
    result:
      "The finished device reliably plays composed multi-section songs with synchronised audio and visual cues, switching cleanly between time signatures at bar boundaries, and was completed as my final year engineering project.",
    coverImage: "/assets/projects/dynamic-time-signature-device/cover.png",
    gallery: [
      { type: "image", src: "/assets/projects/dynamic-time-signature-device/gallery-01.png", alt: "Design concept 1" },
      { type: "image", src: "/assets/projects/dynamic-time-signature-device/gallery-02.png", alt: "Design concept 2" },
      { type: "image", src: "/assets/projects/dynamic-time-signature-device/gallery-03.png", alt: "Design concept 3" },
      { type: "image", src: "/assets/projects/dynamic-time-signature-device/gallery-04.png", alt: "Design concept 4" },
      { type: "image", src: "/assets/projects/dynamic-time-signature-device/gallery-05.png", alt: "Device photo" },
      { type: "image", src: "/assets/projects/dynamic-time-signature-device/gallery-06.jpeg", alt: "Device photo" },
      { type: "image", src: "/assets/projects/dynamic-time-signature-device/gallery-07.jpeg", alt: "Device photo" },
      { type: "image", src: "/assets/projects/dynamic-time-signature-device/gallery-08.jpeg", alt: "Device photo" },
      { type: "image", src: "/assets/projects/dynamic-time-signature-device/gallery-09.jpeg", alt: "Device photo" },
      { type: "image", src: "/assets/projects/dynamic-time-signature-device/gallery-10.png", alt: "Device photo" },
      { type: "image", src: "/assets/projects/dynamic-time-signature-device/gallery-11.jpeg", alt: "Device photo" },
      { type: "image", src: "/assets/projects/dynamic-time-signature-device/gallery-12.jpeg", alt: "Device photo" },
      { type: "image", src: "/assets/projects/dynamic-time-signature-device/gallery-13.jpeg", alt: "Device photo" },
      { type: "image", src: "/assets/projects/dynamic-time-signature-device/gallery-14.jpeg", alt: "Device photo" },
      { type: "image", src: "/assets/projects/dynamic-time-signature-device/gallery-15.png", alt: "Device photo" },
    ],
    demoVideo: "/assets/projects/dynamic-time-signature-device/demo.mp4",
    reportLink: "/assets/projects/dynamic-time-signature-device/report.pdf",
    githubLink: null,
    featured: true,
  },
  {
    slug: "vision-guided-robotic-arm",
    title: "Vision-Guided Robotic Arm",
    hook: "Robotic manipulation and motion control system.",
    shortDescription:
      "A vision-guided pick-and-place system built around an ABB IRB 120 robotic arm, combining camera calibration, image processing, and inverse kinematics to detect, localize, and grasp objects with industrial robot programming.",
    problem:
      "Picking and placing arbitrary objects with an industrial arm requires the robot to know exactly where an object is and how it's oriented — information a robot arm has no way of sensing on its own without a vision pipeline bridging camera space to robot space.",
    solution:
      "As part of a four-person team, I built the vision-to-robot pipeline for an ABB IRB 120 arm: correcting camera lens distortion, calibrating the pixel-to-millimetre mapping, segmenting objects through adaptive thresholding and morphological filtering, and extracting each object's centroid and orientation. These coordinates streamed live to the ABB controller over a TCP/IP socket, where RAPID code executed the pick-and-place motion. The team solved the arm's forward and inverse kinematics from its D-H parameters and validated them against a MATLAB Robotics Toolbox simulation and the ABB Robot Studio model.",
    myRole:
      "I owned the image-processing chain and the MATLAB-to-controller bridge: lens distortion correction, pixel-to-millimetre calibration, object segmentation, centroid/orientation extraction, and streaming live coordinates to the ABB controller over TCP/IP.",
    keyFeatures: [
      "Camera lens distortion correction and pixel-to-millimetre calibration",
      "Adaptive thresholding and morphological filtering for object segmentation",
      "Centroid and orientation extraction for gripper alignment",
      "Live coordinate streaming to the ABB controller over TCP/IP",
      "Forward/inverse kinematics validated against MATLAB Robotics Toolbox and ABB Robot Studio",
    ],
    tools: ["ABB IRB 120", "MATLAB", "RAPID", "Computer Vision", "Inverse Kinematics", "TCP/IP", "ABB Robot Studio"],
    skillsDemonstrated: [
      "Computer vision and camera calibration",
      "Robot kinematics (forward/inverse, D-H parameters)",
      "Industrial robot programming (RAPID)",
      "Systems integration across vision, networking, and motion control",
    ],
    challenges:
      "The camera calibration toolbox proved unreliable, so I derived a manually fine-tuned scale factor instead of relying on it; aligning the camera's frame to the robot's world frame required measured offsets and a coordinate flip rather than a full transformation matrix; and validating the kinematics solution required cross-checking against both a MATLAB simulation and the Robot Studio model to catch errors.",
    result:
      "The completed pipeline reliably detected, localized, and aligned objects for the gripper, producing a working digital-twin-style system linking vision, kinematics, and real robot motion.",
    coverImage: "/assets/projects/vision-guided-robotic-arm/cover.jpeg",
    gallery: [
      { type: "image", src: "/assets/projects/vision-guided-robotic-arm/gallery-01.jpeg", alt: "Robotic arm setup" },
      { type: "image", src: "/assets/projects/vision-guided-robotic-arm/gallery-02.jpeg", alt: "Vision system setup" },
      { type: "image", src: "/assets/projects/vision-guided-robotic-arm/gallery-03.jpeg", alt: "Pick-and-place in progress" },
      { type: "video", src: "/assets/projects/vision-guided-robotic-arm/gallery-video-01.mp4", alt: "Arm in motion clip 1" },
      { type: "video", src: "/assets/projects/vision-guided-robotic-arm/gallery-video-02.mp4", alt: "Arm in motion clip 2" },
      { type: "video", src: "/assets/projects/vision-guided-robotic-arm/gallery-video-03.mp4", alt: "Arm in motion clip 3" },
    ],
    demoVideo: "/assets/projects/vision-guided-robotic-arm/demo.mp4",
    reportLink: "/assets/projects/vision-guided-robotic-arm/report.pdf",
    githubLink: null,
    featured: true,
  },
  {
    slug: "switchboard-automation",
    title: "Internship Switchboard Automation",
    hook: "Industrial automation and electrical control experience.",
    shortDescription:
      "An industrial automation project completed during a 12-week internship with a switchboard manufacturer, involving electrical panel design, robot programming, HMI development, and production-floor testing.",
    problem:
      "The company's panel-bending line relied on an undocumented robot program that looped infinitely and couldn't adapt to varying stack heights or panel quantities, limiting the line's flexibility and making it hard to maintain.",
    solution:
      "During a 12-week internship with Tenaga Kenari, a switchboard manufacturing company, I worked across electrical design — drafting distribution boards, switchboards, and control panels in Aucotec Engineering Base — and industrial automation. My main project was automating the panel-bending line, where a Kawasaki robot on a linear rail feeds sheet-metal panels into a CNC press brake and a Borunte robot stacks the finished pieces. I rewrote the robot program into modular AS-language code, built a dynamic pick-and-place algorithm that adjusts for stack height and panel quantity, and designed a touchscreen HMI running as a concurrent PC program alongside the robot's motion program.",
    myRole:
      "I rewrote the undocumented robot program into modular AS-language code, built the dynamic pick-and-place algorithm, designed the touchscreen HMI, and supported electrical panel drafting and PLC wiring fault troubleshooting on the factory floor.",
    keyFeatures: [
      "Modular AS-language robot program replacing an undocumented infinite loop",
      "Dynamic pick-and-place algorithm adjusting for stack height and panel quantity",
      "Touchscreen HMI for real-time control, running concurrently with the robot's motion program",
      "Electrical panel drafting in Aucotec Engineering Base",
      "PLC wiring fault troubleshooting on the production floor",
    ],
    tools: ["PLC", "HMI", "Kawasaki Robot (AS Language)", "Aucotec Engineering Base", "Kroset Simulation", "Electrical Panels", "Wiring Diagrams"],
    skillsDemonstrated: [
      "Industrial robot programming and automation",
      "Electrical panel design and documentation",
      "HMI development for real-time industrial control",
      "Production-floor troubleshooting and systems thinking",
    ],
    challenges:
      "The existing robot program had no documentation and looped infinitely, requiring careful reverse-engineering before it could be rewritten; building a pick-and-place algorithm that dynamically adapted to stack height and panel quantity took several rounds of Kroset simulation; and running the HMI as a concurrent program alongside the robot's own motion program required careful real-time coordination.",
    result:
      "The rewritten robot program and dynamic pick-and-place algorithm, paired with the new touchscreen HMI, gave the panel-bending line flexible, maintainable automation — a deeper, hands-on appreciation for deploying automation in a real manufacturing environment rather than a lab.",
    coverImage: "/assets/projects/switchboard-automation/cover.png",
    gallery: [
      { type: "image", src: "/assets/projects/switchboard-automation/gallery-01.png", alt: "Kroset simulation" },
      { type: "image", src: "/assets/projects/switchboard-automation/gallery-02.jpg", alt: "Kawasaki robot on the line" },
      { type: "image", src: "/assets/projects/switchboard-automation/gallery-03.jpg", alt: "Production floor" },
      { type: "image", src: "/assets/projects/switchboard-automation/gallery-04.jpg", alt: "Panel manufacturing" },
      { type: "image", src: "/assets/projects/switchboard-automation/gallery-05.jpg", alt: "Panel manufacturing" },
      { type: "image", src: "/assets/projects/switchboard-automation/gallery-06.jpg", alt: "Panel manufacturing" },
      { type: "image", src: "/assets/projects/switchboard-automation/gallery-07.jpg", alt: "Switchboard assembly" },
      { type: "image", src: "/assets/projects/switchboard-automation/gallery-08.jpg", alt: "Switchboard assembly" },
      { type: "image", src: "/assets/projects/switchboard-automation/gallery-09.jpg", alt: "CNC press brake bending" },
      { type: "image", src: "/assets/projects/switchboard-automation/gallery-10.jpg", alt: "Production floor" },
      { type: "image", src: "/assets/projects/switchboard-automation/gallery-11.jpg", alt: "Kawasaki robot" },
    ],
    demoVideo: null,
    reportLink: "/assets/projects/switchboard-automation/report.pdf",
    githubLink: null,
    featured: true,
  },
  {
    slug: "dish-collecting-robot",
    title: "Dish Collecting Robot",
    hook: "Service robot concept for real-world task automation.",
    shortDescription:
      "A mobile robot concept, JaxBot, designed to collect dishes in a restaurant setting using mechanical structure, sensors, control logic, and movement planning, as a budget alternative to commercial delivery robots.",
    problem:
      "Commercial restaurant delivery/bussing robots cost upwards of $10,000, putting automated dish collection out of reach for smaller restaurants that still need to reduce staff workload.",
    solution:
      "My three-person team built JaxBot, a budget-conscious autonomous mobile robot on an aluminium-and-acrylic chassis carrying a 3-deck rack. It follows taped floor lines using a 5-channel infrared sensor array with PID-tuned differential steering, counts grid junctions with rear IR sensors to track its position among 14 tables, and stops automatically using ultrasonic obstacle detection. Customers request a pickup by scanning a table QR code into a web app, which writes the request to a Firebase real-time database that the ESP32 polls over Wi-Fi.",
    myRole:
      "I helped design the mechanical chassis and rack, contributed to the embedded C++ firmware for line-following and obstacle detection, helped build the customer-facing web app, and worked through several rounds of motor-driver troubleshooting.",
    keyFeatures: [
      "PID-tuned line-following using a 5-channel infrared sensor array",
      "Grid-junction counting for position tracking among 14 tables",
      "Ultrasonic obstacle detection with automatic stopping",
      "QR-code pickup requests via a web app and Firebase real-time database",
      "Beam-break sensors for load capacity monitoring",
    ],
    tools: ["Arduino/ESP32", "Servo & DC Motors", "CAD", "IR & Ultrasonic Sensors", "Firebase", "Embedded C++", "L298N Motor Driver"],
    skillsDemonstrated: [
      "Mechanical chassis design",
      "Embedded C++ and sensor-driven control logic",
      "PID control tuning",
      "Web app and real-time database integration",
    ],
    challenges:
      "Initial designs considered a gesture-recognition pickup system before settling on the more reliable QR-code-plus-Firebase approach; the custom-soldered L298N motor driver board went through several rounds of troubleshooting cold joints and burnt traces; and tuning the PID line-following to stay reliable across 14 tables' worth of taped paths and junctions took repeated iteration.",
    result:
      "The working prototype reliably navigated taped floor paths, tracked its position by junction count, detected obstacles automatically, and accepted pickup requests end-to-end from QR scan to robot arrival, tying together mechanical design, embedded programming, circuit fabrication, and web development in one system.",
    coverImage: "/assets/projects/dish-collecting-robot/cover.png",
    gallery: [
      { type: "image", src: "/assets/projects/dish-collecting-robot/gallery-01.png", alt: "Design render" },
      { type: "image", src: "/assets/projects/dish-collecting-robot/gallery-02.png", alt: "Design render variant" },
      { type: "image", src: "/assets/projects/dish-collecting-robot/gallery-03.jpg", alt: "Design sketch" },
      { type: "image", src: "/assets/projects/dish-collecting-robot/gallery-04.jpg", alt: "Build photo" },
      { type: "image", src: "/assets/projects/dish-collecting-robot/gallery-05.jpg", alt: "Build photo" },
      { type: "image", src: "/assets/projects/dish-collecting-robot/gallery-06.png", alt: "Final robot photo" },
      { type: "image", src: "/assets/projects/dish-collecting-robot/gallery-07.png", alt: "Final robot photo" },
      { type: "image", src: "/assets/projects/dish-collecting-robot/gallery-08.png", alt: "Final robot photo" },
      { type: "image", src: "/assets/projects/dish-collecting-robot/gallery-09.png", alt: "Final robot photo" },
      { type: "image", src: "/assets/projects/dish-collecting-robot/gallery-10.png", alt: "Final robot photo" },
    ],
    demoVideo: null,
    reportLink: "/assets/projects/dish-collecting-robot/report.pdf",
    githubLink: null,
    featured: true,
  },
  {
    slug: "plc-pick-and-place",
    title: "PLC Pick-and-Place Automation",
    hook: "Industrial control logic and automation sequencing.",
    shortDescription:
      "A PLC-based automation project demonstrating ladder logic, input/output control, process sequencing, and industrial control thinking, driving a rotary actuator through a bearing pick-and-place cycle.",
    problem:
      "Moving parts reliably between fixed stations on a production line requires a control system that can sequence actuator motion, verify part presence with sensors, and recover gracefully from fault conditions — by hand, this kind of sequencing is slow and error-prone.",
    solution:
      "With a two-person team, I programmed a PLC-based control system that drives a rotary actuator through a pick-and-place sequence, moving bearings between two drop points. We mapped the process as a Sequential Function Chart before translating it into ladder logic, since planning states and transitions first made the PLC code far easier to debug. The finished program supports both automatic mode, which repeats indefinitely, and manual mode, which pauses after every step for deliberate operator control.",
    myRole:
      "I helped design the Sequential Function Chart, wrote and tested the ladder logic for both automatic and manual modes, and implemented the sensor-based fault-detection and timer-coordinated motion logic.",
    keyFeatures: [
      "Sequential Function Chart planned before ladder logic implementation",
      "Automatic mode: continuous pick, place, and return cycle",
      "Manual mode: step-by-step operator-paced operation",
      "Sensor-confirmed bearing presence with flashing fault-state latching",
      "Timers coordinating gripper closing, actuator travel, and release",
    ],
    tools: ["PLC", "Ladder Logic", "Sequential Function Chart", "Sensors", "Industrial Automation"],
    skillsDemonstrated: [
      "Ladder logic programming",
      "State-machine thinking for automated sequencing",
      "Sensor-based fault detection",
      "Hands-on PLC hardware testing",
    ],
    challenges:
      "Translating the Sequential Function Chart into ladder logic directly (rather than ad hoc) took discipline but paid off in debuggability; building a fault state that correctly latched only when both drop points were occupied or neither was, and cleared only once resolved, required careful logic to avoid false triggers; and coordinating timers for gripper closing, travel, and release so the sequence never overlapped took several rounds of hardware testing.",
    result:
      "The finished program ran reliably on real PLC hardware in both automatic and manual modes, correctly detecting and latching fault states, and gave hands-on grounding in ladder logic, industrial automation, and the state-machine thinking behind automated manufacturing equipment.",
    coverImage: "/assets/projects/plc-pick-and-place/cover.jpeg",
    gallery: [
      { type: "image", src: "/assets/projects/plc-pick-and-place/gallery-01.jpeg", alt: "PLC rig setup" },
      { type: "image", src: "/assets/projects/plc-pick-and-place/gallery-02.jpeg", alt: "Rotary actuator" },
      { type: "image", src: "/assets/projects/plc-pick-and-place/gallery-03.jpeg", alt: "Bearing pick-and-place" },
      { type: "image", src: "/assets/projects/plc-pick-and-place/gallery-04.jpeg", alt: "PLC control panel" },
    ],
    demoVideo: "/assets/projects/plc-pick-and-place/demo-01.mp4",
    demoVideoSecondary: "/assets/projects/plc-pick-and-place/demo-02.mp4",
    reportLink: "/assets/projects/plc-pick-and-place/report.pdf",
    githubLink: null,
    featured: true,
  },
  {
    slug: "people-counting-system",
    title: "People Counting Embedded System",
    hook: "Sensor-based embedded monitoring system.",
    shortDescription:
      "An embedded system designed to count people using ultrasonic sensing and display live occupancy data, built on a Freescale FRDM microcontroller for real-time room or venue monitoring.",
    problem:
      "Monitoring occupancy in a room or venue and enforcing a capacity limit usually requires either expensive commercial hardware or manual headcounts, when a simple low-cost embedded sensor system can do the job.",
    solution:
      "With two teammates, I helped design the hardware integration and firmware turning a Freescale FRDM board into a real-time people-counting system, linking an ultrasonic distance sensor, a 4x4 matrix keypad, an audible buzzer, and a Nokia LCD display into one responsive unit. The system detects entries and exits by timing the ultrasonic sensor's echo using hardware input-capture, updates live occupancy counts on the LCD, and lets the user set an optional capacity limit via the keypad, enforced both audibly and visually.",
    myRole:
      "I helped design the hardware integration and firmware: low-level C drivers for GPIO configuration, PIT/FTM timer interrupts, PWM trigger-pulse generation, and debounced keypad scanning, plus the low-power sleep mode and backlight shutoff.",
    keyFeatures: [
      "Real-time entry/exit detection via ultrasonic echo timing and input-capture",
      "Live occupancy count on a Nokia LCD display",
      "User-configurable capacity limit via 4x4 matrix keypad",
      "Audible and visual capacity-limit enforcement",
      "Low-power sleep mode with automatic backlight shutoff",
    ],
    tools: ["Freescale FRDM", "Embedded C", "Ultrasonic Sensor", "4x4 Matrix Keypad", "Nokia LCD", "PIT/FTM Timers", "PWM"],
    skillsDemonstrated: [
      "Bare-metal embedded programming",
      "Interrupt-driven design",
      "Sensor signal processing",
      "Low-power embedded design",
    ],
    challenges:
      "Timing the ultrasonic echo accurately enough for reliable entry/exit detection required careful use of hardware input-capture rather than software polling; debouncing the 4x4 keypad without missing or double-counting presses took iteration; and balancing responsiveness against power draw led to adding the sleep mode and automatic backlight shutoff.",
    result:
      "The finished system reliably tracked live occupancy, enforced an optional capacity limit audibly and visually, and conserved power via sleep mode — a deeper grounding in bare-metal embedded programming and interrupt-driven design applied to a real-world occupancy-management problem.",
    coverImage: "/assets/projects/people-counting-system/cover.png",
    gallery: [
      { type: "image", src: "/assets/projects/people-counting-system/gallery-01.png", alt: "Hardware setup" },
      { type: "image", src: "/assets/projects/people-counting-system/gallery-02.jpg", alt: "System in operation" },
    ],
    demoVideo: "/assets/projects/people-counting-system/demo.mp4",
    reportLink: "/assets/projects/people-counting-system/report.docx",
    reportLinkLabel: "Download Report (.docx)",
    githubLink: null,
    featured: true,
  },
  {
    slug: "automated-sorting-assembly",
    title: "Automated Sorting & Assembly Line",
    hook: "Robotic assembly line design and gripper engineering.",
    shortDescription:
      "A fully automated robotic assembly line concept for a seven-part hand sanitizer spray bottle, replacing a manual process with a Yaskawa Motoman GP4 arm, custom gripper fingers, vibratory bowl feeders, and a safety-interlocked work-cell.",
    problem:
      "The manual assembly process for a seven-part hand sanitizer spray bottle averaged over a minute per unit, with bottlenecks at the capping step and high part-to-part variability across seven different components, from a 6mm straw to a 40mm bottle.",
    solution:
      "With a four-person team, we timed and analyzed the conventional assembly to identify bottlenecks, then redesigned several components — shortening the bottle's threaded neck and enlarging its sealing washer — so a robot could cap it quickly and reliably. The system combines a Festo parallel gripper on a Yaskawa Motoman GP4 arm, seven custom vibratory bowl feeders with mechanical orientation traps, a precision alignment fixture, and a fenced work-cell with safety interlocks.",
    myRole:
      "I selected the gripper actuator and engineered the custom finger geometry, sizing jaw stroke, gripping force, and payload against every part in the assembly.",
    keyFeatures: [
      "Festo parallel gripper with custom-engineered finger geometry",
      "Seven custom vibratory bowl feeders with mechanical orientation traps",
      "Redesigned bottle neck and sealing washer for robotic capping",
      "Precision part-alignment fixture",
      "Fenced work-cell with safety interlocks",
    ],
    tools: ["Yaskawa Motoman GP4", "Festo Gripper", "Vibratory Bowl Feeders", "CAD", "Cycle-Time Analysis"],
    skillsDemonstrated: [
      "Gripper and end-effector design",
      "DFA (design for assembly) component redesign",
      "Cycle-time and economic analysis",
      "Industrial robotics work-cell design",
    ],
    challenges:
      "Sizing one gripper to reliably handle every part from a 6mm straw to a 40mm bottle without damaging or dropping any of them required several iterations of finger geometry; the original bottle neck and washer geometry made robotic capping unreliable until both were redesigned; and getting seven different vibratory bowl feeders to consistently orient their parts took repeated mechanical trap tuning.",
    result:
      "Cycle-time and economic analysis showed the automated line nearly doubling output and cutting defects, with a payback period under a year — a concrete demonstration of how thoughtful mechanical design translates into measurable manufacturing gains.",
    coverImage: "/assets/projects/automated-sorting-assembly/cover.png",
    gallery: [
      { type: "image", src: "/assets/projects/automated-sorting-assembly/gallery-01.png", alt: "Assembly line design" },
      { type: "image", src: "/assets/projects/automated-sorting-assembly/gallery-02.png", alt: "Gripper design" },
      { type: "image", src: "/assets/projects/automated-sorting-assembly/gallery-03.png", alt: "Bowl feeder design" },
      { type: "image", src: "/assets/projects/automated-sorting-assembly/gallery-04.png", alt: "Work-cell layout" },
      { type: "image", src: "/assets/projects/automated-sorting-assembly/gallery-05.png", alt: "Component redesign" },
      { type: "image", src: "/assets/projects/automated-sorting-assembly/gallery-06.png", alt: "Assembly sequence" },
      { type: "image", src: "/assets/projects/automated-sorting-assembly/gallery-07.png", alt: "Fixture design" },
      { type: "image", src: "/assets/projects/automated-sorting-assembly/gallery-08.png", alt: "Final assembly render" },
    ],
    demoVideo: null,
    reportLink: "/assets/projects/automated-sorting-assembly/report.pdf",
    githubLink: null,
    featured: false,
  },
  {
    slug: "object-detection",
    title: "AI Structural Defect Detection",
    hook: "AI-powered defect detection and inspection dashboard.",
    shortDescription:
      "An AI vision system benchmarking YOLOv8s, YOLOv26s, and RT-DETR to detect cracks, corrosion, and concrete spalling in infrastructure photos, packaged into an interactive Gradio inspection dashboard.",
    problem:
      "Manually inspecting buildings and infrastructure for structural defects like cracks, corrosion, and concrete spalling is slow and inconsistent, and there's no agreed answer for which modern object-detection architecture handles these defect types best.",
    solution:
      "With a five-person team, we built and benchmarked an automated defect-detection system, training and comparing three object detection architectures — YOLOv8s, YOLOv26s, and RT-DETR — on a 1,964-image dataset assembled by photographing deteriorating buildings around Kuching and supplementing it with public datasets, hand-annotated in Roboflow. After training all three under matched conditions and evaluating with precision-recall curves, F1 scores, and confusion matrices, we packaged the best-performing model into an interactive Gradio dashboard, AI Defect Inspection Studio.",
    myRole:
      "I contributed to dataset collection and annotation, model training and evaluation across the three architectures, and building the Gradio dashboard that turns the research comparison into a usable inspection tool.",
    keyFeatures: [
      "1,964-image hand-annotated dataset of real structural defects",
      "Head-to-head benchmark of YOLOv8s, YOLOv26s, and RT-DETR",
      "Evaluation via precision-recall curves, F1 scores, and confusion matrices",
      "Interactive Gradio dashboard with annotated detection maps",
      "Severity scoring and downloadable inspection reports",
    ],
    tools: ["YOLOv8", "RT-DETR", "Roboflow", "Python", "Gradio", "Computer Vision"],
    skillsDemonstrated: [
      "Dataset curation and annotation",
      "Object detection model training and benchmarking",
      "Quantitative model evaluation",
      "Applied AI tool/dashboard development",
    ],
    challenges:
      "Annotating thin, hard-to-bound cracks and corrosion patches with no clean edges was genuinely difficult and required iterating on labeling conventions; training and evaluating three different architectures under matched conditions took careful experiment control; and every model struggled more with missing defects than misclassifying them, which shaped how we framed the dashboard's severity scoring.",
    result:
      "YOLOv26s came out strongest across the benchmark, and the resulting AI Defect Inspection Studio dashboard lets a user upload a site photo and receive an annotated detection map, severity scoring, and a downloadable inspection report — turning a research comparison into a usable facilities-management tool.",
    coverImage: "/assets/projects/object-detection/cover.png",
    gallery: [
      { type: "image", src: "/assets/projects/object-detection/gallery-01.png", alt: "Defect detection example" },
      { type: "image", src: "/assets/projects/object-detection/gallery-02.png", alt: "Model comparison results" },
      { type: "image", src: "/assets/projects/object-detection/gallery-03.png", alt: "Gradio dashboard" },
    ],
    demoVideo: null,
    reportLink: "/assets/projects/object-detection/report.pdf",
    githubLink: null,
    featured: false,
  },
  {
    slug: "shell-eco-marathon-vehicle",
    title: "Shell Eco-Marathon Urban Vehicle Design",
    hook: "Energy-efficient vehicle design and CAD assembly.",
    shortDescription:
      "A full CAD design package for a hydrogen fuel-cell-powered urban concept vehicle built for the Shell Eco-marathon, modelling the chassis, body shell, steering, braking, and fuel cell stack for maximum energy efficiency.",
    problem:
      "The Shell Eco-marathon challenges teams to design the most energy-efficient car possible, which means every subsystem has to minimise weight and aerodynamic drag while still packaging tightly enough to fit a single-seat urban concept chassis.",
    solution:
      "Working in SolidWorks, I modelled and detailed the vehicle's major subsystems as a complete assembly: an aluminium-alloy chassis and bulkhead structure, a lightweight body shell, a steering mechanism, a pedal system, wheel assemblies, a brake assembly, and a custom hydrogen fuel cell stack sized and laid out to power the drive motor. Each subsystem was developed as a detailed part or assembly drawing before being combined into one full-vehicle assembly and exported to STEP format for verification.",
    myRole:
      "I modelled and detailed every major subsystem in SolidWorks, produced the engineering drawings for each, and combined them into the full-vehicle assembly.",
    keyFeatures: [
      "Aluminium-alloy chassis and bulkhead structure",
      "Lightweight body shell optimised for aerodynamic drag",
      "Custom hydrogen fuel cell stack sized for the drive motor",
      "Steering, pedal, wheel, and brake subsystem assemblies",
      "Full-vehicle assembly exported to STEP for verification",
    ],
    tools: ["SolidWorks", "CAD", "Hydrogen Fuel Cell", "Assembly Design", "STEP Export"],
    skillsDemonstrated: [
      "Parametric 3D modelling",
      "Assembly-level design coordination",
      "Engineering drawing standards",
      "Multi-disciplinary vehicle design trade-offs",
    ],
    challenges:
      "Minimising weight and drag while keeping every component packaged tightly enough for a single-seat chassis meant constantly trading off subsystem designs against each other; sizing and laying out a custom hydrogen fuel cell stack to fit the available envelope took several redesign passes; and coordinating detailed part drawings across chassis, body, steering, pedal, wheel, and brake subsystems into one coherent full-vehicle assembly required careful assembly-level management.",
    result:
      "The completed full-vehicle assembly, verified via STEP export, sharpened parametric modelling, assembly coordination, and engineering drawing skills across a genuinely multi-disciplinary vehicle build — the same weight-and-drag trade-offs real Eco-marathon teams make to squeeze the most distance out of a unit of hydrogen fuel.",
    coverImage: "/assets/projects/shell-eco-marathon-vehicle/cover.jpg",
    gallery: [
      { type: "image", src: "/assets/projects/shell-eco-marathon-vehicle/gallery-01.png", alt: "Vehicle CAD render" },
      { type: "image", src: "/assets/projects/shell-eco-marathon-vehicle/gallery-02.png", alt: "Chassis assembly" },
      { type: "image", src: "/assets/projects/shell-eco-marathon-vehicle/gallery-03.png", alt: "Body shell design" },
      { type: "image", src: "/assets/projects/shell-eco-marathon-vehicle/gallery-04.jpg", alt: "Fuel cell stack" },
    ],
    demoVideo: null,
    reportLink: "/assets/projects/shell-eco-marathon-vehicle/report.docx",
    reportLinkLabel: "Download Report (.docx)",
    githubLink: null,
    featured: false,
  },
];

export const getFeaturedProjects = () => projects.filter((p) => p.featured);
export const getAllProjects = () => projects;
export const getProjectBySlug = (slug) => projects.find((p) => p.slug === slug);

export default projects;
