// Single source for project content.
// The homepage imports this for its cards; tools/build-projects.mjs turns it into
// one static page per project at /projects/<slug>/. After editing, run:
//   node tools/build-projects.mjs
//
// Card fields:   slug, title, kicker, stat, blurb, tags, colors [light, dark], ink ('dark' forces dark text on the art),
//                image (path from the site root, 1800x760 WebP; a matching <slug>-og.jpg is used for link previews), imageAlt, imagePos (CSS object-position)
// Page fields:   context, year, team, status, facts [[value, label]], sections [{ title, text: [...], list: [...] }], links [[label, url]],
//                gallery [[image path from the site root, alt text, caption]] shown uncropped below the write-up,
//                flow { steps: [[label, detail]], note } drawn as an animated how-it-works diagram under the banner

export const PROJECTS = [
  {
    slug: 'amr-control',
    image: 'assets/projects/amr-control.webp', imageAlt: 'AMR Fleet dashboard overview: robots online, jobs, utilisation and battery, a live floor map with robots on it, and the robot list', imagePos: 'center',
    title: 'AMR Control', kicker: 'ROS 2 · Robot + fleet software', stat: '4 steps',
    blurb: "Building a mobile robot takes a weekend. Making it drive itself takes weeks of ROS 2 work, and every new robot starts that work again. AMR Control cuts it to four steps, all in a web browser: flash, install, describe, drive. Then, when one robot becomes five, it turns into a fleet manager.",
    tags: ['ROS 2', 'Nav2', 'FastAPI', 'React', 'ESP32'], colors: ['#2fbf8f', '#05231a'],
    context: 'Personal project', year: '2026', status: 'Active development',
    facts: [['4', 'steps from bare robot to navigation'], ['0', 'lines of ROS config written by hand'], ['59', 'automated tests'], ['~20k', 'lines of Python, TypeScript and C++']],
    gallery: [
      ['assets/projects/amr-control-live-map.webp', 'Live map of a warehouse floor with racks, charging docks and several robots, each with its planned path and current task', 'Live map: every robot, its path and its task on the warehouse floor, with traffic reservations keeping them apart.'],
      ['assets/projects/amr-control-robot-detail.webp', 'Robot detail page for AMR-01 showing battery, speed, localisation quality, odometer, its position on the map and telemetry charts', "One robot's page: battery, speed, localisation, its position on the map, telemetry and navigation state."],
      ['assets/projects/amr-control-setup.webp', 'Robot setup wizard with detected motor firmware and lidar, drive geometry settings and a guided drive-straight calibration step', 'Setup: the dashboard finds the motor board and lidar, then walks through drive geometry and calibration.'],
      ['assets/projects/amr-control-analytics.webp', 'Analytics page with jobs completed, success rate, throughput over time, time by state per robot, distance driven and battery level charts', 'Analytics: throughput, success rate, how each robot spends its time, distance driven and battery over the day.'],
    ],
    flow: {"steps": [["Browser", "Click a goal, start a mission"], ["Fleet server", "Plans the route, reserves floor space"], ["Robot computer", "Nav2 drives each reserved segment"], ["Motor board", "ESP32 firmware: PID, encoders, E-stop"]], "note": "Odometry, lidar and the map stream back to the browser at 10 Hz"},
    sections: [
      { title: 'The weeks nobody warns you about', text: [
        "The robot drives. Then the real work starts: a motor driver, odometry, a lidar driver, tuning slam_toolbox and Nav2, launch files and a URDF, and finally your own tools just to see what the robot is doing. Students, makers and labs rebuild that same stack for every project.",
        "AMR Control is open-source software that does all of it for any home-built or open-source robot: a Raspberry Pi or Jetson, an Arduino or ESP32 motor board, and a lidar.",
      ] },
      { title: 'Four steps instead', list: [
        'Flash the provided firmware to the motor controller.',
        'Install one script on the robot computer. It sets up ROS 2, the lidar drivers, permissions and a service that starts on boot.',
        'Describe the hardware in a web form, or press Scan devices and let the robot find it.',
        'Drive, map and navigate from the browser.',
      ] },
      { title: 'The robot introduces itself', text: [
        "Scan devices asks every USB port what is plugged in: AMR firmware with its version, an RPLidar, YDLidar or LDLidar with its model and baud rate, or an ESP32 on Wi-Fi. Ports are named by the physical socket, so an ESP32 and a lidar with identical USB chips never get swapped.",
        "Everything ROS-specific, from drivers and URDF to sensor fusion, SLAM and Nav2 parameters, is generated from one robot.yaml that the dashboard edits for you. Then a calibration wizard drives the robot exactly 1 m by its own odometry; you measure how far it really went, and it corrects the wheel radius. A 360° spin does the same for wheel spacing.",
      ] },
      { title: 'Drive it, map it, send it', list: [
        'Teleop by on-screen joystick, WASD keys or a gamepad, with a dead-man watchdog.',
        'Mapping: the SLAM map builds live in the browser as you drive. Click to send the robot exploring, then save the map.',
        'Navigation: click a goal with a heading, name locations, and draw keep-out, slow, one-way and preferred-lane zones that the planner respects.',
      ] },
      { title: 'When one robot becomes five', text: [
        "Now the robots have to share the floor. The server plans every route and reserves space on a 0.25 m grid; each robot only drives short segments it already owns, with Nav2 handling obstacles on board. When two robots deadlock, the lower priority one yields, and idle robots are asked to move aside.",
        "On top of that: a task queue with priorities, deadlines, retries and auto-assignment; a drag-and-drop mission builder with docking, charging, operator waits, webhooks and reusable templates; and fleet rules for auto-charging, idle parking and a fleet-wide E-stop.",
      ] },
      { title: 'Fixed without opening the robot', list: [
        'A Health tab checks drivers, ports, data rates, localisation, under-voltage, CPU temperature, disk and clock, and gives a fix for each problem.',
        'Alerts raise and clear themselves: offline, E-stop, low battery, lost localisation, long traffic waits.',
        'One button updates the robot software. The robot backs up, rebuilds and restarts, and rolls back on its own if the build fails.',
        'Another button compiles the motor firmware on the server and flashes the ESP32 through the robot.',
      ] },
      { title: 'How it fits together', text: [
        "One dashboard runs on a robot or any PC, and every robot connects out to it, so robots need no open ports and can sit behind NAT. The server is FastAPI with SQLite or PostgreSQL and a React and TypeScript dashboard; the robots run ROS 2 Humble or Jazzy. A REST API, live WebSocket feed, signed webhooks, an MQTT bridge and Prometheus metrics connect it to warehouse systems, with role-based sign-in and an audit log of every command.",
        'Simulated and real robots share the same interface, so the whole system can be built and tested on a laptop.',
      ] },
      { title: 'Where it stands', text: [
        "Brought up on a real Raspberry Pi with ROS 2 Jazzy, an ESP32 motor controller and an RPLidar A1: odometry at 50 Hz and lidar scans at 7.7 Hz reach the dashboard. The newest features (device scan, health checks, calibration, remote updates and firmware flashing) pass end-to-end tests against a stand-in robot and are next to try on the Pi.",
      ] },
    ],
  },
  {
    slug: 'jigyasa',
    image: 'assets/projects/jigyasa.webp', imageAlt: 'Fusion 360 render of the JIGYASA robot: a rounded sheet-metal body with a black bumper band, drive wheels and a lifted tray on top', imagePos: 'right center',
    title: 'JIGYASA', kicker: 'Lab transport AMR · Mini project', stat: '15 kg payload',
    blurb: 'An autonomous robot that carries materials around the lab. Its body is a flat-pack design of laser-cut, bent mild steel under a clear acrylic lid, and the whole robot is tested in a Gazebo lab aisle, driven from MATLAB over ROS 2, before it is built.',
    tags: ['Fusion 360', 'Sheet metal', 'ROS 2', 'Gazebo', 'MATLAB'], colors: ['#ff7ad9', '#2a0722'],
    context: 'Semester 5 mini project, Team 04, Automation & Robotics, KLE Tech', year: '2026', team: 'Team project', status: 'In progress',
    facts: [['15 kg', 'payload'], ['19', 'laser-cut parts'], ['≤ 15 mm', 'station stop target'], ['~120 ms', 'lidar obstacle stop']],
    gallery: [
      ['assets/projects/jigyasa-assembly.webp', 'Two renders of the JIGYASA body: the full assembly with bumper band and wheels, and the powder-coated shell with its lifted pallet tray', 'The assembly in Fusion 360, and the sheet-metal shell with its pallet tray as it will look powder coated.'],
      ['assets/projects/jigyasa-flat-patterns.webp', 'Eight flat sheet-metal patterns: body band, base pan, top ring, left and right Z holders, acrylic lid, camera stand panel and pallet', 'Flat patterns, unfolded from the 3D model: each goes to the laser cutter as a 1:1 drawing.'],
    ],
    flow: {"steps": [["Requirements", "15 kg payload, 15 mm stops"], ["Fusion 360", "Flat-pack sheet-metal body"], ["Gazebo aisle", "ROS 2, driven from MATLAB"], ["Checks", "Drift, stop error, turn heading"], ["Laser cutter", "19 parts as 1:1 DXFs"]], "note": "A failed check sends the design back to Fusion 360"},
    sections: [
      { title: 'The brief', text: [
        'An autonomous mobile robot for moving material between lab stations: a two-wheel differential drive with castors, LiDAR and IMU, a Raspberry Pi for high-level control and an ESP32 driving the motors.',
      ] },
      { title: 'A flat-pack body', text: [
        'The body is designed to be cut flat and folded, so it can be made at any laser-cutting shop without welding. A single 1.6 m band of 1.2 mm mild steel bends round to form the rounded sides, closed by a seam strap and held to a base pan below and a top ring above by eight small clips.',
        "Left and right Z-shaped holders lift a 2 mm steel pallet tray above the body for the payload. Inside, bent straps hold the drive motors, a stand carries the Intel RealSense D455 depth camera, and a 3 mm clear acrylic lid closes the top under the RPLIDAR. Everything is powder coated after bending.",
      ] },
      { title: 'Made to be manufactured', list: [
        '19 parts in all: 17 in 1.2 mm mild steel, the pallet in 2 mm mild steel, and the lid in 3 mm acrylic.',
        'Every steel part is unfolded to a flat pattern in Fusion 360 and sent as a 1:1 DXF, with a cut list giving sizes, quantities and bend notes.',
        'Fit is checked against real parts: the base pan carries the hole pattern for 1-inch ball casters, and the motor straps bend round a 32 mm bar.',
      ] },
      { title: 'Virtual prototype', text: [
        'The chassis is modelled in Fusion 360 and exported into a Gazebo Harmonic lab aisle on ROS 2 Jazzy. MATLAB drives it over ROS 2 and controls from odometry, as the real ESP32 and Pi will, while Gazebo ground truth acts as the measuring instrument. A model of the Rhino IG32 drive motor sits in the loop.',
      ] },
      { title: 'What each run checks', list: [
        'Straight line: at most 50 mm lateral deviation over 2 m.',
        'Station stop error and repeatability: at most 15 mm.',
        'Heading after a 180° turn: within 5°.',
        'Clearance from the aisle walls while turning in place, and a swept circle of at most 500 mm.',
      ] },
      { title: 'Safety budget', list: [
        'About 30 ms from a fault flag to a zero-speed command.',
        'About 120 ms to stop for an obstacle: one 10 Hz LiDAR scan plus one control cycle.',
        '100 ms watchdog between the Pi and the ESP32, and 500 ms stall detection.',
      ] },
      { title: 'Process', text: [
        'Built through the staged mini-project handbook, from requirements and a functional architecture in System Composer to CAD, the bill of materials and embedded programming, with a faculty review at each step.',
      ] },
    ],
  },
  {
    slug: 'sees-and-feels-sorter',
    image: 'assets/projects/sees-and-feels-sorter.webp', imageAlt: 'Overhead camera view of the SO-101 arm above the mat, with an item and the paper drop spots', imagePos: 'center',
    title: 'Sees & Feels Sorter', kicker: 'Physical AI · Hackathon', stat: 'No load cell',
    blurb: 'Team build at the B1 Hacktober Physical AI hackathon in Bengaluru. An SO-101 arm grasps items with a learned ACT policy, weighs them through its own motor load instead of a load cell, checks every motion in a MuJoCo digital twin, and sorts them by weight.',
    tags: ['LeRobot', 'ACT', 'MuJoCo', 'Python'], colors: ['#b86e00', '#2b1d00'],
    context: 'B1 Hacktober Physical AI Hackathon, Bharat1.ai, Bengaluru', year: 'Oct 2026', team: 'Team project',
    facts: [['3', 'weight classes'], ['~2 s', 'to weigh after the lift'], ['2', 'cameras: top and wrist'], ['0', 'load cells']],
    flow: {"steps": [["Cameras", "Top and wrist views"], ["ACT policy", "Grasps the nearest item"], ["Stall detected", "The script takes over"], ["Weigh", "Shoulder dithers, load becomes grams"], ["Sort", "Under 50 g, 50 to 100 g, over 100 g"]], "note": "Every move is checked in the MuJoCo twin before it reaches the motors"},
    gallery: [["assets/projects/sees-and-feels-sorter-gripper.webp", "The wrist camera's view: the SO-101 gripper jaws open above a white item on a dark mat", "The wrist camera, one of the two views the ACT policy learns to grasp from."], ["assets/projects/sees-and-feels-sorter-overhead.webp", "Top camera view of the SO-101 arm over a dark mat with small white items scattered on it", "The top camera: the arm and the items it has to find, grasp and weigh."]],
    sections: [
      { title: 'The idea', text: [
        "Vision can't tell a full box from an empty one. Three identical-looking containers, filled to about 25 g, 75 g and 125 g, are scattered in front of the arm. It has to sort them by weight using only what it already has: cameras and its own servos.",
      ] },
      { title: 'How it works', list: [
        'An ACT policy trained with LeRobot on the top and wrist cameras grasps the item closest to the robot and lifts it.',
        'A script detects the grasp from the gripper stalling on the item, then takes over.',
        'To weigh, the shoulder dithers by a few degrees while the motor load is averaged. A gravity model from the digital twin turns that load into grams at any pose.',
        'The item goes to one of three spots: under 50 g, 50 to 100 g, or over 100 g.',
      ] },
      { title: 'Digital twin', text: [
        "A MuJoCo model of the SO-101 mirrors the real arm's joints live. Every scripted move is swept in simulation first and blocked if it would hit the table or a placed item, and every command from the policy is checked the same way before it reaches the motors.",
      ] },
      { title: 'Why the policy only grasps', text: [
        'The grasp is the only step where the world varies. The weighing pose and drop spots are fixed, so recorded poses are more reliable there, and the weight decision has to live outside the policy because ACT sees images and joint angles, not motor load.',
      ] },
    ],
  },
  {
    slug: 'depth-from-rgb',
    image: 'assets/projects/depth-from-rgb.webp', imageAlt: 'Camera feed beside its metric depth map, with a keyboard, mouse and phone each labelled with its distance', imagePos: 'center',
    title: 'Depth from RGB', kicker: 'Perception · Gen AI', stat: '±5% to 4 m',
    blurb: 'Warehouse perception from a single cheap webcam. Depth Anything V2 turns each frame into a depth map in metres, YOLOv8 finds the objects, and every detection gets its real distance and a danger, warning or clear zone, live in a browser dashboard.',
    tags: ['Depth Anything V2', 'YOLOv8', 'PyTorch', 'Raspberry Pi'], colors: ['#a77bff', '#160b2e'],
    context: 'Gen-AI for All open-ended project, KLE Tech', year: '2026', team: 'Team of 4',
    facts: [['~5%', 'distance error up to 4 m'], ['8–10%', 'error from 4 to 8 m'], ['3 cm', 'RMS jitter on a static scene'], ['3', 'proximity zones']],
    gallery: [
      ['assets/projects/depth-from-rgb-dashboard.webp', 'Warehouse Depth Perception dashboard with distance, zone, depth range, inference time, camera feed, depth map and a table of detected objects', 'The live dashboard: a danger alert, the camera feed and its depth map side by side, and every detected object with its distance.'],
      ['assets/projects/depth-from-rgb-architecture.webp', 'System architecture: USB camera to Raspberry Pi 4 to MacBook Pro running YOLOv8n and Depth Anything V2, then distance analysis and output', 'System architecture, from the USB camera through the Raspberry Pi to the models on the laptop.'],
    ],
    flow: {"steps": [["Webcam", "Logitech C270, 1280×720"], ["Raspberry Pi 4", "MJPEG over the network"], ["Depth Anything V2", "Metres for every pixel"], ["YOLOv8n", "Each box takes its median depth"], ["Zones", "Danger, warning or clear"], ["Dashboard", "Live over WebSocket"]]},
    sections: [
      { title: 'The question', text: [
        'Warehouse robots usually see in 3D with LiDAR, stereo rigs or RGB-D cameras, which small operators often cannot afford. Can a single webcam and a metric depth model do the job instead?',
      ] },
      { title: 'How it works', list: [
        'A Logitech C270 on a tripod at 1.2 m streams 1280×720 frames through a Raspberry Pi 4, as MJPEG over the local network.',
        "A MacBook runs Depth Anything V2 (Metric Indoor) from Hugging Face on PyTorch with Apple's MPS, giving a depth in metres for every pixel.",
        'YOLOv8n detects objects in the same frame, and each box takes the median depth of its centre region as its distance.',
        'Each object is zoned: danger under 0.5 m, warning to 1.5 m, clear beyond.',
        'A browser dashboard, fed over WebSocket, shows the camera, the colourised depth map with boxes, the distances and alerts.',
      ] },
      { title: 'How well it works', text: [
        'Tested in a mock warehouse aisle, about 6 m by 2.5 m with racks and cartons, against a laser distance meter: estimates stayed within about 5% up to 4 m and 8 to 10% between 4 and 8 m, and depth on a static scene held steady to 3 cm RMS.',
        'The first pipeline averaged 0.42 s per frame on the laptop. A later version of the dashboard adds on-demand scene analysis by a Gemma model, from the last few frames, detections and depth history.',
      ] },
      { title: 'Scope', text: [
        'Perception only, by design. Mapping, navigation and robot control are the next step, with the depth map as their input.',
      ] },
    ],
  },
  {
    slug: 'pick-and-place-arm',
    title: 'Pick & Place Arm', kicker: '2-DOF · Mechanical design', stat: '±0.1 mm',
    blurb: 'A revolute planar arm for desktop SMT assembly. Kinematics, harmonic-drive sizing, static and modal FEA. All 18 quantitative specs met, in Aluminium 6061-T6 chosen with Ashby indices. Fabrication-ready.',
    tags: ['SolidWorks', 'MATLAB', 'FEA'], colors: ['#d9dde3', '#3a4048'],
    context: 'Mechanical design project',
    facts: [['±0.1 mm', 'positioning'], ['18 / 18', 'quantitative specs met'], ['2', 'degrees of freedom']],
    flow: {"steps": [["18 specs", "±0.1 mm repeatability"], ["Kinematics", "Forward and inverse"], ["Harmonic drives", "Sized for each joint"], ["FEA", "Static and modal"], ["Material", "Ashby indices pick Al 6061-T6"], ["Fabrication-ready", "All 18 specs met"]]},
    sections: [
      { title: 'The brief', text: [
        'A two-degree-of-freedom revolute planar arm for desktop surface-mount assembly, where parts have to land within a tenth of a millimetre.',
      ] },
      { title: 'Design work', list: [
        'Forward and inverse kinematics of the planar arm.',
        'Harmonic-drive sizing for the joints.',
        'Static and modal finite element analysis.',
        'Material selection with Ashby indices, which pointed to Aluminium 6061-T6.',
      ] },
      { title: 'Outcome', text: ['All 18 quantitative specifications met, with a fabrication-ready design.'] },
    ],
  },
  {
    slug: 'quadruped',
    image: 'assets/projects/quadruped.webp', imageAlt: 'The quadruped crawling in the MuJoCo simulation', imagePos: 'center',
    title: 'Quadruped', kicker: 'Legged robot · Simulation', stat: '0.5 kg',
    blurb: 'A small servo-driven quadruped designed in Fusion 360 and simulated in MuJoCo. A model of the MG90S servo, with torque that falls off with speed, drives four behaviours: stand, crawl, rear up on the back feet, and jump.',
    tags: ['Fusion 360', 'MuJoCo', 'Python'], colors: ['#0b7f93', '#032a30'],
    context: 'Personal project', year: '2026', status: 'In progress',
    facts: [['0.503 kg', 'design mass'], ['0.216 N·m', 'servo stall torque'], ['4', 'behaviours']],
    flow: {"steps": [["Fusion 360", "Body and legs, version 6"], ["MuJoCo model", "Real masses, simple collision shapes"], ["MG90S servo model", "Torque falls with speed"], ["Behaviours", "Stand, crawl, rear up, jump"]]},
    gallery: [["assets/projects/quadruped-crawl.webp", "The quadruped in MuJoCo walking with a crawl gait on a checkered floor, with time, distance and pitch overlaid", "Crawl gait in MuJoCo, played at twice real speed, with distance and pitch logged live."], ["assets/projects/quadruped-rear-up.webp", "The quadruped reared up on its back feet in simulation, pitched about 40 degrees nose-up", "Rearing up and balancing on the back feet, about 40° nose-up, within what the MG90S model can deliver."]],
    sections: [
      { title: 'Design', text: [
        'The body and legs are designed in Fusion 360, now on version 6, around MG90S micro servos.',
      ] },
      { title: 'Simulation', text: [
        "The MuJoCo model uses the Fusion parts for visuals and simple boxes and rods for physics, with the design's real masses. The servo model is honest about its limits: 0.216 N·m at stall and 10.5 rad/s with no load at 4.8 V, with torque falling linearly with speed.",
        'On top of that sit four behaviours: stand, crawl, rear up and balance on the back feet, and jump.',
      ] },
    ],
  },
  {
    slug: 'person-follower-bot',
    title: 'Person Follower Bot', kicker: 'Mobile robot · Vision', stat: 'Real-time',
    blurb: 'A mobile robot that finds a person and follows them. OpenCV face detection on an IP camera feed decides the steering, and a Raspberry Pi drives ESC-controlled DC motors from a LiPo with buck-regulated rails.',
    tags: ['Raspberry Pi', 'OpenCV', 'Python'], colors: ['#4f8cff', '#07122b'],
    context: 'Mechatronics Lab course project, KLE Tech', year: '2025', team: 'Team of 4',
    facts: [['1', 'camera'], ['4', 'team members']],
    flow: {"steps": [["IP camera", "Streams frames"], ["Laptop", "A Haar cascade finds the face"], ["Steering", "Offset from centre, with a dead zone"], ["TCP socket", "Commands to the Pi"], ["Motors", "ESCs drive the wheels"]], "note": "Every frame, the robot turns to keep the face centred"},
    sections: [
      { title: 'How it works', list: [
        'An IP camera streams frames to a laptop, where OpenCV finds the face in each one with a Haar cascade.',
        "The face's offset from the centre, with a dead zone so the robot doesn't twitch, becomes a steering command.",
        'Commands go over a TCP socket to a motor server on the Raspberry Pi, which drives the ESCs.',
      ] },
      { title: 'Power', text: [
        'A LiPo pack feeds ESC-controlled DC motors, with buck converters giving the Pi and logic clean, regulated rails.',
      ] },
    ],
  },
  {
    slug: 'textileconnect',
    image: 'assets/projects/textileconnect.webp', imageAlt: 'TextileConnect app showing a gate pass with live tracking and delivery progress', imagePos: 'right center',
    title: 'TextileConnect', kicker: 'Platform · In progress', stat: '25 tables',
    blurb: "A digital chain of custody for India's textile MSMEs: QR-verified gate passes, warehouse scans and delivery confirmations replace oral yarn contracts and handwritten paperwork. Flutter app and NestJS/PostgreSQL backend, 6 user roles, role-based access and an immutable audit trail.",
    tags: ['Flutter', 'NestJS', 'PostgreSQL', 'AWS'], colors: ['#ff6a2b', '#2a0d04'],
    context: 'Product for the yarn trade in Ichalkaranji, Maharashtra', year: '2026', status: 'In progress',
    facts: [['6', 'user roles'], ['11', 'contract stages'], ['3', 'gate-pass transfer flows'], ['25', 'database tables']],
    flow: {"steps": [["Contract", "An agent drafts the deal"], ["Accept", "Each side picks its invoicing firm"], ["Gate pass", "Signed QR code"], ["Hand-over", "Transporter or sizing unit"], ["Warehouse scan", "Goods released"], ["Delivered", "Payment tracked, contract closed"]]},
    sections: [
      { title: 'The problem', text: [
        "In Ichalkaranji's yarn market, deals are made by word of mouth, gate passes are written by hand and everything else happens over phone calls. When a consignment goes missing or a payment is disputed, there is no record to go back to.",
      ] },
      { title: 'How a deal moves', list: [
        'A yarn agent drafts a contract between a dealer group and a weaver group.',
        'Each side accepts and picks the firm, with its own GSTIN, that will invoice.',
        'The dealer issues a digital gate pass carrying a signed QR code.',
        'The weaver hands the gate pass on to a transporter or a sizing unit, with the delivery location.',
        'Warehouse staff scan the QR to release the goods. Delivery confirmation and payment tracking close the contract.',
      ] },
      { title: 'Built around how the market works', text: [
        'Dealers and weavers trade as family groups that own several firms. One login manages every firm, the warehouse is shared across them, and credit is scored at group level. Warehouse staff get scan-only access and never see financials.',
        'A sizing order, with ten warp specification fields, is linked to a specific gate pass so the technical brief travels with the yarn.',
      ] },
      { title: 'Stack', text: [
        'Flutter app (Android first), NestJS and Prisma on PostgreSQL 16, Redis and BullMQ queues, Firebase OTP sign-in with RS256 JWTs, RS256-signed QR codes scanned with ML Kit, and WhatsApp and SMS notifications.',
      ] },
    ],
  },
  {
    slug: 'kavach',
    image: 'assets/projects/kavach.webp', imageAlt: 'Kavach admin console overview with campus counters and the live campus map', imagePos: 'right center',
    title: 'Kavach', kicker: 'Campus safety · Prototype', stat: 'Rotating QR',
    blurb: 'Campus safety for KLE Tech: identify at the doors, anonymous in between. Rotating-QR checks at checkpoints, CCTV that flags dangerous behaviour without identifying anyone, and Saathi Walk night escorts. Android app for students and guards, laptop console with a 3D digital twin.',
    tags: ['React', 'Capacitor', 'Cesium', 'Node.js'], colors: ['#ff4d6d', '#2b0710'],
    context: 'Campus safety prototype for KLE Technological University, Hubballi', year: '2026',
    facts: [['10 s', 'QR code refresh'], ['3', 'apps: student, guard, admin'], ['2', 'editions: phone and laptop']],
    links: [['Source on GitHub', 'https://github.com/Shlokvenga/KavachAPP']],
    flow: {"steps": [["Gate", "Rotating QR and fingerprint"], ["On campus", "CCTV flags behaviour, never identities"], ["SOS or Saathi Walk", "Routed to the nearest guard"], ["Campus hub", "Replays every action to every device"], ["Console", "3D twin, alerts, audit log"]]},
    gallery: [["assets/projects/kavach-command-centre.webp", "Kavach command centre on the security laptop: setup steps, campus counts, a campus map and alert panels", "The command centre on the security-office laptop, ready for its first cameras, phones and visitors."], ["assets/projects/kavach-phone.webp", "The Kavach phone app sign-in screen, which accepts only KLE Tech email addresses", "The phone app for students and guards, signed in with a college email."]],
    sections: [
      { title: 'The idea', text: [
        'Identify at the doors, anonymous in between. Students are verified at checkpoints with a rotating QR code. Between checkpoints, CCTV only watches for dangerous behaviour and never identifies anyone. At night, students can ask for an escort called Saathi Walk.',
      ] },
      { title: "What's in it", list: [
        'Student app: a QR ID that changes every 10 seconds and unlocks with a fingerprint, anti-passback at the gates, SOS, and Saathi Walk with checkpoints and missed-checkpoint alerts.',
        'Guard app: on-duty status, with alerts and escort requests routed to the guard at the nearest post.',
        'Admin console on the security-office laptop: a 3D digital twin of the campus, CCTV, alerts, visitors, lab stock and an audit log.',
      ] },
      { title: 'How the pieces talk', text: [
        'The laptop runs a campus hub, and phones pair with it by scanning a QR code. Every change is a named action that a phone applies at once and the hub replays and pushes to every other device. If the Wi-Fi drops, the phone keeps working and sends its actions later.',
        'The app starts empty: no demo people. Every account, alert, scan and walk comes from people actually using it.',
      ] },
      { title: 'Stack', text: [
        'React and Tailwind, packaged for Android with Capacitor. Cesium renders the 3D campus, behaviour detection runs on the device, and a small Node hub keeps the shared state.',
      ] },
    ],
  },
  {
    slug: 'cims',
    image: 'assets/projects/cims.webp', imageAlt: 'CIMS sign-in page in KLE Tech branding', imagePos: 'right center',
    title: 'CIMS', kicker: 'University project management · Web app', stat: '10 project types',
    blurb: "A project management system for the Automation & Robotics department at KLE Tech. Students register their projects, mentors and the HOD approve them, and every project gets a number, a team, a timeline and a live status, with the lab's components, purchases and returns run under it.",
    tags: ['Node.js', 'Express', 'SQLite', 'JWT'], colors: ['#f1ede4', '#5a1a1a'],
    context: 'Built for the Automation & Robotics department, KLE Tech', year: '2026',
    facts: [['10', 'project types, from mini projects to capstones'], ['5', 'roles: student, mentor, HOD, lab staff, admin'], ['1', 'dashboard for everyone'], ['0', 'internet needed']],
    flow: {"steps": [["Draft", "Team, dates, mentor"], ["Mentor", "Reviews"], ["HOD", "Approves"], ["Numbered", "Project goes active"], ["BOM and purchases", "HOD signs, stock arrives"], ["Issue and return", "Overdue alerts"], ["Completed", "Everything back"]]},
    sections: [
      { title: 'Why', text: [
        'A department runs dozens of student projects at once: mini and minor projects, capstones, SDP, IRP and REU work, competitions and lab open-ended tasks. CIMS gives each one a single record, from proposal to close, that students, faculty and lab staff all work from.',
      ] },
      { title: 'Project lifecycle', list: [
        'The team creates the project as a draft: type, semester, dates, summary, team members and mentor.',
        'On submission it goes to the mentor for review, then to the HOD.',
        'Once approved, the project is given its official project number and becomes active.',
        'An active project carries its bill of materials, purchases and issued components.',
        'It closes as completed once everything is returned, or ends as rejected or cancelled.',
      ] },
      { title: 'Always know what is next', text: [
        'The server works out, in one sentence, what each project is waiting on: faculty approval, the HOD, a component list being prepared, a purchase, ready to collect, or components overdue. The dashboard and the project page show the same answer because it is computed in one place, and overdue items always come first.',
        'Every action is logged as a project event with who did it and when, so each project has a full timeline.',
      ] },
      { title: 'Lab resources under the project', text: [
        "Lab staff compile the bill of materials in revisions, the HOD signs it off, and purchases are followed through to stock. Components are issued and returned against the project, with overdue alerts, and the catalogue is imported straight from the lab's existing workbook.",
      ] },
      { title: 'Built for a department network', text: [
        'Node.js and Express with SQLite and JWT sign-in, limited to university email addresses. It runs on one machine that everyone reaches over the department network, with no internet, no build step and no framework, and the interface follows the KLE Tech brand guidebook.',
      ] },
    ],
  },
];

export const pad = n => String(n).padStart(2, '0');

// White text over photos (a scrim keeps it readable); otherwise dark text when the gradient starts light,
// or when a project asks for it.
export const artInk = p => {
  if (p.image) return '#fff';
  const light = parseInt(p.colors[0].slice(1, 3), 16) > 200 && parseInt(p.colors[0].slice(5, 7), 16) > 200;
  return p.ink === 'dark' || light ? '#141416' : '#fff';
};
