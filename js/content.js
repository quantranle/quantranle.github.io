/* ============================================================================
   CONTENT.JS  —  all the text on the website lives in this file.
   ============================================================================

   HOW TO EDIT
     1. Change the text between the "quotes". Keep the quotes and the commas.
     2. Save the file, then refresh the page in your browser (F5).

   HOW TO ADD AN ENTRY (an experience, a project, a degree, a skill group)
     1. Copy one whole block, from its opening  {  to its closing  },
     2. Paste it above or below the others. The order here is the order
        on the page, so put the newest entry first.
     3. Change the text.

   TWO LANGUAGES
     This file is the English version (the default). The German version is
     js/content.de.js and has exactly the same layout. When you change
     something here, make the same change there, so both stay in step.
     Visitors switch between them with the EN / DE button in the top bar.

   IF THE PAGE SHOWS AN ERROR after an edit, there is a typo in this file —
   usually a missing comma, quote or bracket. Press F12 in the browser and
   open the "Console" tab: it tells you the line number.
   ========================================================================= */

const CONTENT = {

  /* --------------------------------------------------------------------------
     PROFILE  —  the top of the page (your introduction)
     ----------------------------------------------------------------------- */
  profile: {
    name: "Quan Tran",
    initials: "QT",                      // shown in the top-left corner
    role: "Mechatronics Engineer",
    location: "Munich, Germany",

    // The large sentence under your name.
    headline:
      "I model, build and program engineering systems — from battery simulations to embedded hardware and AI agents.",

    // The smaller sentence under the headline.
    intro:
      "M.Sc. student in Mechatronics, Robotics and Biomechanical Engineering at the Technical University of Munich, with internship experience in energy storage simulation at PowerCo.",

    // Optional status badge next to your photo, for example
    // "Open to working student roles". Leave it as "" to hide it.
    availability: "Open to working student & internship roles",

    email: "quan.lm.tran@gmail.com",

    // What the Email button does:
    //   "gmail" opens a new Gmail message to you in the visitor's browser.
    //   "app"   opens the visitor's own mail program (Outlook, Apple Mail, ...).
    emailOpensIn: "gmail",

    // Your photo. Replace the file in the assets folder, or leave "" to
    // show your initials instead.
    photo: "assets/profile.jpg",

    // To add a "CV" button: copy your CV into the assets folder and write
    // its path here, for example "assets/CV_Quan_Tran.pdf".
    cv: "assets/CV_Quan_Tran.pdf?v=2026-12-23d",

    links: [
      { label: "GitHub",   url: "https://github.com/quantranle" },
      { label: "LinkedIn", url: "https://www.linkedin.com/in/quan-lm-tran/" },
    ],

    // The small table of facts next to your photo.
    facts: [
      { label: "Based in",  value: "Munich, Germany" },
      { label: "Studying",  value: "M.Sc. Mechatronics, Robotics and Biomechanical Engineering, TUM" },
      { label: "Focus",     value: "Modelling & simulation · Embedded systems · Applied AI" },
      { label: "Looking for", value: "Working student or internship in robotics, Munich" },
      { label: "Available", value: "Immediately · work permit for Germany" },
      { label: "Languages", value: "English C1 · German B1 · Vietnamese (native)" },
    ],
  },

  /* --------------------------------------------------------------------------
     ABOUT ME  —  one "..." per paragraph. The first one is shown larger.
     ----------------------------------------------------------------------- */
  about: {
    paragraphs: [
      "I'm a mechatronics engineer based in Munich. I hold a B.Sc. in Mechatronic Systems Engineering from Rhine-Waal University of Applied Sciences and am now studying for an M.Sc. in Mechatronics, Robotics and Biomechanical Engineering at the Technical University of Munich.",
      "I like working where hardware meets software. At PowerCo I built and validated electro-thermal battery models for energy storage systems. In student projects I have designed PCBs and embedded firmware, worked on motor control and navigation for a Mars rover, published a computer vision paper and built AI agents in a 24-hour hackathon.",
      "Alongside engineering I have taught: SolidWorks tutorials for university students and coding classes for young learners.",
    ],
  },

  /* --------------------------------------------------------------------------
     EDUCATION  —  shown next to "About me". Newest first.
     "notes" is optional: use  notes: [],  for none.
     ----------------------------------------------------------------------- */
  education: [
    {
      degree: "M.Sc. Mechatronics, Robotics and Biomechanical Engineering",
      school: "Technical University of Munich",
      location: "Munich, Germany",
      period: "Oct 2026 – Present",
      notes: [],
    },
    {
      degree: "B.Sc. Mechatronic Systems Engineering",
      school: "Rhine-Waal University of Applied Sciences",
      location: "Kleve, Germany",
      period: "Sep 2021 – Oct 2026",
      notes: [
        "Bachelor's thesis: Implementation of an Environmental Sensor for an Electric Go-Cart",
        "Activities: Robotics Club, E Go-Cart",
      ],
    },
    {
      degree: "Freshman Institute",
      school: "FH Aachen University of Applied Sciences",
      location: "Geilenkirchen, Germany",
      period: "Sep 2020 – Sep 2021",
      notes: [],
    },
  ],

  /* --------------------------------------------------------------------------
     EXPERIENCE  —  newest first.
       points : what you did, one "..." per bullet
       tags   : small labels under the bullets
       images : pictures, see below. Use  images: [],  for none.

     PICTURES (the same for experience and projects)
       1. Copy the picture file into  assets/experience  or  assets/projects.
          Use simple file names without spaces, e.g. powerco-test-bench.jpg
       2. Write its path between the [ ]:

            images: ["assets/experience/powerco-test-bench.jpg"],

          Several pictures are separated by commas:

            images: [
              "assets/projects/rover-1.jpg",
              "assets/projects/rover-2.jpg",
            ],

          To give a picture a caption, write it like this instead:

            images: [
              { src: "assets/projects/rover-1.jpg", caption: "Testing the rover outdoors" },
            ],

       Visitors see small pictures and can click one to view it large.
     ----------------------------------------------------------------------- */
  experience: [
    {
      role: "Intern, ESS Modelling and Simulation",
      company: "PowerCo SE",
      location: "Braunschweig, Germany",
      period: "Apr 2025 – Dec 2025",
      points: [
        "Developed and validated multi-level 1D electro-thermal LFP battery models in MATLAB/Simulink/Simscape to support energy storage system (ESS) design evaluation under varying load and temperature conditions.",
        "Simulated charge/discharge and thermal behavior for BMS-relevant scenarios, enabling cross-functional teams to assess cooling strategy implications and system-level operating constraints.",
        "Evaluated key ESS performance indicators (round-trip efficiency, usable energy and capacity) and documented simulation workflows and results for engineering handover and model reuse.",
      ],
      tags: ["MATLAB", "Simulink", "Simscape", "Battery modelling", "Thermal simulation"],
      images: [],
    },
    {
      role: "Student Assistant, Engineering Drawing and Design",
      company: "Rhine-Waal University of Applied Sciences",
      location: "Kleve, Germany",
      period: "Apr 2023 – Jul 2023",
      points: [
        "Delivered SolidWorks tutorials to 30 students, achieving a 90% success rate in the final exam.",
      ],
      tags: ["SolidWorks", "CAD", "Teaching"],
      images: [],
    },
    {
      role: "Teaching Assistant, Coding",
      company: "ICANTECH",
      location: "Remote, Vietnam",
      period: "Aug 2022 – Apr 2023",
      points: [
        "Taught Scratch, Minecraft Education and Python to more than 70 young learners.",
      ],
      tags: ["Python", "Scratch", "Teaching"],
      images: [],
    },
  ],

  /* --------------------------------------------------------------------------
     PROJECTS  —  newest first.
       category : used for the filter buttons above the projects. Projects
                  with the same category are grouped under one button, so
                  re-use an existing name or invent a new one.
       featured : true makes the card full width with its details open.
       summary  : one or two sentences — this is what people skim.
       points   : details, shown under "What I did". Use  points: [],  for none.
       links    : buttons at the bottom of the card. Use  links: [],  for none.
       images   : pictures of the project (see PICTURES under EXPERIENCE).
                  Put the files in assets/projects. Use  images: [],  for none.

     PROJECT STORY PAGE (optional)
       A project with a "story" gets its own page: visitors click the card
       (or "Read the story") to open it. See "Wireless Emergency Stop Button"
       below for a full example.
       cover    : one big picture, shown on the card and at the top of the
                  story page:  cover: { src: "assets/projects/x.jpg", caption: "..." },
       story    : {
                    facts:    small table at the top, like the one on the home page
                    chapters: the story, in order. Each chapter has
                      heading : its title
                      text    : one "..." per paragraph
                      images  : pictures with captions, same as above. Add
                                wide: true  to show a picture full width and
                                uncropped (good for schematics and drawings).
                  }
       The page address is  index.html#projects/ + the title in lower case
       with dashes, e.g.  index.html#projects/wireless-emergency-stop-button
     ----------------------------------------------------------------------- */
  projects: [
    {
      title: "RoboTUM ATLAS: Artificial Muscles for Robots",
      category: "Robotics",
      featured: false,
      context: "roboTUM · Student initiative at the Technical University of Munich",
      period: "Nov 2026 – Present",
      summary:
        "ATLAS explores artificial muscles for robots. Its concept, the Braided-Rose Motor, is a flexible actuator made of braided conductive and elastic elements, instead of a traditional motor and gearbox. I am a member of the simulation team.",
      points: [
        "Concept: when current flows, electromagnetic forces inside the braid should make the actuator contract, like a muscle. The elastic parts keep it flexible.",
        "Goal: a light, robust and affordable actuator for robots that work close to people.",
        "My role: member of the simulation team since November 2026. The planned simulation tool is ANSYS.",
      ],
      tags: ["Artificial muscles", "Electromagnetic actuators", "Soft robotics", "Simulation"],
      links: [
        { label: "Project page", url: "https://www.robotum.info/projects/atlas" },
      ],
      images: [],
    },
    {
      title: "Three Out of Forty",
      category: "AI & Software",
      featured: false,
      context: "SiviHack 2026 · 24-hour AI hackathon · Frankfurt am Main",
      period: "Sep 2026",
      summary:
        "AI agents that screen weekly German public construction tenders and recommend which ones a company should bid on, with a reason for each decision. Built in a team of 6 for the Arctis AI sponsor challenge.",
      points: [
        "Built a data pipeline that collects construction tenders (CPV 45) from TED and oeffentlichevergabe.de, extracts bid-critical criteria (references, construction period, penalties, guarantees) from the tender documents and stores them in PostgreSQL.",
        "Implemented an LLM-based fit analysis with LangGraph, combining embedding retrieval and LLM reranking to check each tender against company constraints and return a green / yellow / red verdict.",
        "Delivered a clickable prototype with AI-assisted development (FastAPI) and presented it to the sponsor jury.",
        "Hackathon organized by the Vietnamese Student Association in Germany e. V.",
      ],
      tags: ["LangGraph", "LLM", "Embeddings", "FastAPI", "PostgreSQL"],
      links: [
        { label: "GitHub", url: "https://github.com/quantranle/sivihack_hackathon_2026" },
      ],
      images: [],

      cover: { src: "assets/projects/sivihack/team-working.jpg", caption: "Our team at work during SiviHack 2026" },

      story: {
        facts: [
          { label: "Team", value: "6 people" },
          { label: "Event", value: "SiviHack 2026, Frankfurt am Main" },
          { label: "Challenge", value: "Arctis AI: find the right public tenders" },
          { label: "Tools", value: "Python, FastAPI, LangGraph, PostgreSQL" },
        ],
        chapters: [
          {
            heading: "The problem",
            text: [
              "A construction company can see about 40 new public tenders every week, but its team may only have time to prepare bids for 3 of them. That is where the name of our project comes from.",
              "A wrong choice costs weeks of work. A tender can look like a perfect match and still be impossible, for example because the contract is too large, the guarantee is too high or a required reference project is missing.",
            ],
            images: [
              { src: "assets/projects/sivihack/group-photo.jpg", caption: "Group photo at the opening of SiviCamp 2026" },
            ],
          },
          {
            heading: "Collecting the tenders",
            text: [
              "We collected German construction tenders from two public sources: TED, the tender portal of the EU, and oeffentlichevergabe.de. Large tenders can appear on both sites, so the pipeline also finds duplicates.",
              "It then reads the documents, picks out the points that decide a bid, such as references, construction period, penalties and guarantees, and stores everything in one PostgreSQL database.",
            ],
            images: [],
          },
          {
            heading: "Red, yellow or green",
            text: [
              "For each tender, the system first searches for the text passages that matter for the company. A language model then checks them against the company's limits.",
              "A simple rule gives the final color. Green means that no limit is broken. Yellow means that there is a problem, but a realistic solution. Red means that there is a problem without a realistic solution. Each result comes with a reason, so a person can check it.",
            ],
            images: [],
          },
          {
            heading: "24 hours, one table",
            text: [
              "Six people worked in parallel on data, analysis and the user interface, and merged everything into one prototype. At the end, we presented it to the jury of Arctis AI.",
            ],
            images: [
              { src: "assets/projects/sivihack/team-working.jpg", caption: "Working on the prototype" },
            ],
          },
          {
            heading: "What was still open",
            text: [
              "It was a 24-hour prototype. Some important details are only in attachments that we could not always download, and we did not measure how often the recommendations were right. That would be the first thing to test in a next version.",
            ],
            images: [],
          },
        ],
      },
    },
    {
      title: "Faster Physics",
      category: "AI & Software",
      featured: false,
      context: "START Hack League Munich 2026 · Feyer Challenge · TUM Audimax",
      period: "Nov 2026",
      summary:
        "An optical physics simulator made 8.5 times faster with the same physics, in a weekend hackathon. My part: a faster setup, sparse matrices and a custom sparse solver.",
      points: [
        "Rewrote the build step of the simulator (1.06 s to 0.08 s on my laptop) and stored only the non-zero values of its large matrices.",
        "Developed a sparse LU solver with a custom gradient: the forward run went from about 4 s to 0.27 s on my laptop.",
        "Fixed a bug that produced invalid values, wrote most of the documentation, and presented the result in the pitch with my teammates.",
      ],
      tags: ["Python", "JAX", "NumPy", "SciPy", "Sparse matrices", "Profiling"],
      links: [
        { label: "GitHub", url: "https://github.com/YuechenWang331/START_Hack_Munich_2026_Feyer_Faster_Physics" },
      ],
      images: [],

      cover: { src: "assets/projects/start-hack-munich/pitch.jpg", caption: "Our team during the pitch at START Hack Munich 2026" },

      story: {
        facts: [
          { label: "Team", value: "Silly Entropy, 5 people" },
          { label: "Date", value: "21–22 Nov 2026" },
          { label: "Challenge", value: "Feyer: make a physics simulator faster" },
          { label: "Tools", value: "Python, JAX, NumPy, SciPy, Git, Claude" },
        ],
        chapters: [
          {
            heading: "The challenge",
            text: [
              "Differometor is an open-source simulator for optical systems such as gravitational-wave detectors. The company Feyer asked us to make it as fast as possible without changing the physics.",
              "The timer covered one complete first run on one CPU core: imports, setup, compilation, simulation and gradients. The final test used a different optical setup, so we could not tune the code for one example.",
            ],
            images: [],
          },
          {
            heading: "Why it was slow",
            text: [
              "About half of the time went into compiling the program, before any physics was calculated.",
              "The simulator also solved systems of 751 × 751 values at each of 101 frequencies as if every value mattered. In fact, about 99.7% of them are zero.",
            ],
            images: [],
          },
          {
            heading: "What I worked on",
            text: [
              "I first wrote tools that compare the old and the new code on 11 optical setups, so we could see that the results stayed the same. Then I measured each phase to find the slow parts.",
              "I rewrote the build step and grouped similar component calls, which gives the compiler less work. Then I changed the matrices to store only non-zero values, and developed a sparse solver with its own gradient calculation. On my laptop, the forward run went from about 4 s to 0.27 s.",
              "I also fixed a bug with total internal reflection that produced invalid values and could crash the solver.",
            ],
            images: [],
          },
          {
            heading: "The result",
            text: [
              "In the official test, our version needed 3.5 s instead of 30.0 s: 8.5 times faster. The largest sensitivity error was 5.4e-6, below the limit of 1e-5.",
              "At the end, we presented our solution in the pitch.",
            ],
            images: [
              { src: "assets/projects/start-hack-munich/pitch.jpg", caption: "Presenting our solution in the pitch" },
              { src: "assets/projects/start-hack-munich/team-photo.jpg", caption: "At START Hack Munich 2026" },
            ],
          },
          {
            heading: "What I learned",
            text: [
              "We did not win. The fastest team needed only 0.098 s. About 2.2 s of our 3.5 s was still compilation, and the other solutions showed no visible compilation time.",
              "My lesson: for a program that runs only once, compile time matters as much as calculation time. Next time I would question the framework first, before I optimize the code inside it.",
            ],
            images: [],
          },
        ],
      },
    },
    {
      title: "Environmental Sensor for an Electric Go-Cart",
      category: "Embedded & Hardware",
      featured: false,
      context: "Bachelor's thesis · Rhine-Waal University of Applied Sciences",
      period: "May 2026 – Aug 2026",
      summary:
        "A forward-facing LiDAR sensor that shows, in real time, how far away the next object in front of the university's electric go-cart is. It is a basis for monitoring and future safety functions on the go-cart.",
      points: [
        "Motivation: at an assumed top speed of 50 km/h the go-cart covers about 14 m every second. With a driver reaction time of 1 to 2 seconds, it travels 14 to 28 m before braking even starts, so the sensor has to see about 30 m ahead. Common ultrasonic and infrared sensors only reach a few meters.",
        "Sensor choice: compared ultrasonic, infrared, radar, single-point LiDAR and scanning LiDAR, and selected the Benewake TF02-Pro single-point LiDAR (up to 40 m on bright targets, 100 readings per second over UART).",
        "Electronics and firmware: connected the sensor to the go-cart's Arduino CAN Board (ATmega2560) and wrote C++ firmware that only accepts frames with a valid checksum, then sends timestamped distance and signal strength to a laptop over USB.",
        "Mechanical mount: designed two 120° mounting blocks in Tinkercad and 3D-printed them in PLA, so the sensor sits under the inclined front aluminum profile and points straight ahead.",
        "Software: built a Python app (pySerial, Matplotlib) with a live numeric display, live plots of distance and signal strength, and CSV logging of every reading.",
        "Results: tested at 15 distances from 10 cm to 40 m, and every reading was within the datasheet accuracy. At the 30 m requirement the system showed 30.24 m (24 cm off, ±30 cm allowed). Driving tests are the next step, as the go-cart's battery was out of order during the thesis.",
      ],
      tags: ["LiDAR", "Arduino", "UART", "C++", "Python", "3D printing"],
      links: [],
      images: [],

      cover: { src: "assets/projects/go-cart-lidar/electric-go-cart.jpg", caption: "The Electric Go-Cart at Rhine-Waal University" },

      story: {
        facts: [
          { label: "Type", value: "Bachelor's thesis" },
          { label: "Duration", value: "May 2026 – Aug 2026" },
          { label: "Hardware", value: "Benewake TF02-Pro LiDAR, Arduino CAN Board (ATmega2560)" },
          { label: "Tools", value: "PlatformIO, Python, Matplotlib, Tinkercad, 3D printer" },
        ],
        chapters: [
          {
            heading: "Why 30 meters",
            text: [
              "At an assumed top speed of 50 km/h, the go-cart covers about 14 m every second. A driver needs 1 to 2 seconds to react, so the cart travels 14 to 28 m before it even starts to slow down. The sensor therefore has to see about 30 m ahead.",
              "The goal was a real-time distance reading for monitoring and future safety functions. Automatic braking and autonomous driving were not part of the thesis.",
            ],
            images: [],
          },
          {
            heading: "Choosing the sensor",
            text: [
              "I compared five technologies: ultrasonic, infrared, radar, single-point LiDAR and scanning LiDAR. Ultrasonic and infrared sensors do not reach far enough. Radar and scanning LiDAR need much more signal processing and software.",
              "I chose the Benewake TF02-Pro, a single-point LiDAR, as the best balance of range and integration effort. It reaches up to 40 m on bright targets and sends 100 readings per second. On dark targets the range drops to about 13.5 m.",
            ],
            images: [],
          },
          {
            heading: "How it works",
            text: [
              "The sensor sends its readings over UART to the Arduino CAN Board on the go-cart. My C++ firmware finds the start of each 9-byte frame, checks the checksum and rejects damaged frames. Valid readings get a timestamp and go over USB to a laptop.",
              "Before installing anything on the cart, I tested the sensor and the board on the bench.",
            ],
            images: [
              { src: "assets/projects/go-cart-lidar/system-architecture.jpg", caption: "System architecture: green arrows show data, red arrows show power", wide: true },
              { src: "assets/projects/go-cart-lidar/bench-test.jpg", caption: "Bench test of the TF02-Pro with the Arduino CAN Board" },
            ],
          },
          {
            heading: "Designing the mount",
            text: [
              "The front aluminum profile of the go-cart is inclined, but the sensor has to look straight ahead. I designed a block with a 120° angle in Tinkercad and 3D-printed two of them in PLA, one for each side of the sensor.",
              "The blocks are held in the slot of the profile with screws and sliding nuts, so the mount can be removed without changing the sensor or the cart.",
            ],
            images: [
              { src: "assets/projects/go-cart-lidar/mount-cad.jpg", caption: "The mounting block in Tinkercad" },
              { src: "assets/projects/go-cart-lidar/printed-block.jpg", caption: "The 3D-printed PLA block" },
              { src: "assets/projects/go-cart-lidar/mounting-blocks-on-profile.jpg", caption: "Both blocks on the front profile" },
              { src: "assets/projects/go-cart-lidar/sensor-mounted-front.jpg", caption: "The sensor installed on the go-cart" },
              { src: "assets/projects/go-cart-lidar/sensor-mounted-side.jpg", caption: "Side view: the sensor points straight ahead" },
            ],
          },
          {
            heading: "Live display and logging",
            text: [
              "On the laptop, a Python app reads the data with pySerial. It shows the latest distance in the terminal, draws live plots of distance and signal strength with Matplotlib, and saves every valid reading to a CSV file.",
            ],
            images: [
              { src: "assets/projects/go-cart-lidar/live-plots.jpg", caption: "Live plots of distance and signal strength" },
            ],
          },
          {
            heading: "Testing from 10 cm to 40 m",
            text: [
              "I measured 15 distances from 10 cm to 40 m against a flat white wall. All 15 readings were within the accuracy given in the datasheet. At the required 30 m, the system showed 30.24 m: 24 cm off, with ±30 cm allowed. The largest deviation was 29 cm at 40 m.",
              "This was an engineering comparison, not a calibration: I took one stable reading per distance and used a tape measure as the reference.",
            ],
            images: [
              { src: "assets/projects/go-cart-lidar/accuracy-results.jpg", caption: "Measured error compared with the datasheet tolerance", wide: true },
            ],
          },
          {
            heading: "What comes next",
            text: [
              "All tests were done with the cart standing still, because its battery was out of order during the thesis. Driving tests with vibration and moving targets are the next step.",
              "After that, the readings could go onto the cart's CAN bus. Several sensors or a scanning LiDAR could cover more of the area in front of the cart, because a single beam only sees a narrow spot.",
            ],
            images: [],
          },
        ],
      },
    },
    {
      title: "Mouth Detector",
      category: "Research",
      featured: false,
      context: "Publication · World Journal of Advanced Research and Reviews (WJARR)",
      period: "Mar 2024 – Mar 2025",
      summary:
        "Real-time lip movement detection that combines LipNet and PyImageSearch. Published in WJARR, with me as corresponding author.",
      points: [
        "Implemented machine learning models in Python (OpenCV, PyImageSearch, TensorFlow) for real-time lip movement detection using computer vision techniques.",
        "Developed and tested a deep-learning-based mouth detection pipeline.",
      ],
      tags: ["Python", "OpenCV", "TensorFlow", "Deep learning"],
      links: [
        { label: "Publication", url: "https://wjarr.com/content/mouth-detector-combination-between-lipnet-and-pyimagesearch" },
        { label: "GitHub", url: "https://github.com/quantranle/MouthDetector" },
      ],
      images: [
        { src: "assets/projects/mouth-detector/realtime-demo.gif", caption: "Real-time demo: the mouth aspect ratio (MAR) is measured live, and the app shows when the mouth is open" },
      ],
    },
    {
      title: "Wireless Emergency Stop Button",
      category: "Embedded & Hardware",
      featured: false,
      context: "Practical Electronics · Rhine-Waal University of Applied Sciences",
      period: "Oct 2024 – Jan 2025",
      summary:
        "A handheld emergency stop for the university's electric go-cart, so that a supervisor can stop the cart from outside. Two custom ESP8266 boards, designed in EAGLE and assembled by hand in the university lab.",
      points: [
        "Performed circuit design and PCB layout in EAGLE.",
        "Carried out soldering, assembly and testing, plus battery life and power consumption analysis.",
        "Implemented embedded software in C (Arduino IDE) for reliable wireless communication and emergency signal handling.",
      ],
      tags: ["ESP8266", "Wi-Fi", "LoRa", "PCB design", "EAGLE", "C"],
      links: [
        { label: "GitHub", url: "https://github.com/quantranle/WirelessEmergencyStopButton" },
      ],
      images: [],

      cover: { src: "assets/projects/wireless-e-stop/final-boards.jpg", caption: "The two finished boards: transmitter and receiver" },

      story: {
        facts: [
          { label: "Team",     value: "2 students, with Pham Duc Binh" },
          { label: "Duration", value: "Oct 2024 – Jan 2025" },
          { label: "Hardware", value: "ESP8266-12F, SX1268 LoRa, CP2102N USB-UART" },
          { label: "Tools",    value: "EAGLE, Arduino IDE, PlatformIO, reflow oven" },
        ],
        chapters: [
          {
            heading: "Why we built it",
            text: [
              "At a student festival at Rhine-Waal University, students were driving the faculty's electric go-cart around campus under supervision. One driver panicked, lost control of the cart and put the people around them at risk. The cart had an emergency stop button on board, but in that moment of panic the driver did not press it.",
              "That was the starting point of our project in the Practical Electronics course: an on-board button only helps if the person in the seat can still think clearly. We wanted to give the supervisor standing next to the track a button of their own, so the cart can be stopped from outside.",
            ],
            images: [],
          },
          {
            heading: "How it works",
            text: [
              "The system has two boards. The transmitter is the handheld part: a mechanical push button, a buzzer, a green and a red LED, running on batteries through a 3.3 V regulator. The receiver sits on the go-cart and is connected to the cart's controller through a digital input/output.",
              "The transmitter opens its own Wi-Fi access point, and the receiver connects to it. Five times a second the transmitter reports the state of its button. While all is well the green LED is on. When the button is pressed, the message switches to the stop signal: the red LED turns on, the buzzer plays an SOS pattern, and the cart's controller starts its emergency braking sequence and brings the cart to a halt.",
            ],
            images: [],
          },
          {
            heading: "Prototyping on the breadboard",
            text: [
              "Before designing any board we tested every function on its own on a breadboard: the button, the buzzer, the ESP8266 as Wi-Fi server and as Wi-Fi client, and a sleep mode to save battery. Once each piece worked, we combined them into the transmitter and receiver firmware.",
              "We also got a LoRa module running on the breadboard, because LoRa reaches much further than Wi-Fi. Putting LoRa into the final design turned out to need much deeper RF knowledge and programming than the semester allowed, so the final firmware uses Wi-Fi. The LoRa transceiver is still on the board, ready for a next version.",
            ],
            images: [
              { src: "assets/projects/wireless-e-stop/breadboard-prototype.jpg", caption: "Transmitter and receiver prototyped on breadboards" },
            ],
          },
          {
            heading: "Schematic and PCB design",
            text: [
              "I drew the schematic and laid out the PCB in EAGLE. Next to the ESP8266-12F, the board has a CP2102N USB-to-UART chip so it can be programmed over micro-USB, an SPX1117 regulator for the 3.3 V supply, TVS diodes to protect the USB lines, and a Semtech SX1268 LoRa transceiver with its RF matching network and an SMA antenna connector.",
              "Many of the parts were not in EAGLE's standard libraries, so we imported footprints from the Component Search Engine and built a small library for the project.",
            ],
            images: [
              { src: "assets/projects/wireless-e-stop/schematic.jpg", caption: "Final schematic", wide: true },
              { src: "assets/projects/wireless-e-stop/pcb-layout.jpg", caption: "Final PCB layout", wide: true },
            ],
          },
          {
            heading: "Building the boards",
            text: [
              "We assembled the boards ourselves in the university's electronics lab. For the tiny SMD parts, we laid a stencil over the board and spread solder paste through it, placed every component with a pick-and-place machine, and baked the board in a reflow oven so the paste melted and fixed the parts in place. Afterwards we checked every connection with a multimeter.",
              "I soldered the larger through-hole parts by hand: the battery holders, button, buzzer, LEDs and pin headers.",
            ],
            images: [
              { src: "assets/projects/wireless-e-stop/solder-paste-stencil.jpg", caption: "Stencil for applying solder paste" },
              { src: "assets/projects/wireless-e-stop/pick-and-place.jpg", caption: "Placing the SMD components" },
              { src: "assets/projects/wireless-e-stop/reflow-oven.jpg", caption: "The reflow oven" },
              { src: "assets/projects/wireless-e-stop/reflow-baking.jpg", caption: "The board baking in the oven" },
              { src: "assets/projects/wireless-e-stop/tht-soldering.jpg", caption: "Soldering the through-hole parts by hand" },
            ],
          },
          {
            heading: "When it did not work",
            text: [
              "The boards powered up over USB, but the laptop did not detect the USB port, even with the correct CP2102N driver installed, so we could not flash the firmware through the on-board USB chip.",
              "As a workaround we used an external FTDI FT232RL module. It programmed a bare ESP8266 without problems, but once the chip was soldered onto our PCB the FTDI module could no longer program it either. The programming path is the first thing I would design differently in a next version.",
            ],
            images: [
              { src: "assets/projects/wireless-e-stop/ftdi-module.jpg", caption: "The FTDI FT232RL module used as a workaround" },
            ],
          },
          {
            heading: "The result",
            text: [
              "In the end we had two working boards: press the button on the transmitter, and the receiver switches to red and sounds the alarm.",
              "I measured the power consumption at about 200 mA from a 6 V supply, roughly 1.2 W, which gives a battery life of around 6 hours. That is enough for a test day, but not for a device that should always be ready. The next steps are therefore a sleep mode to save battery, LoRa for longer range and a more reliable link, one transmitter that can stop several carts or robots at once, and an ergonomic housing that shows battery level and signal strength.",
            ],
            images: [
              { src: "assets/projects/wireless-e-stop/demo-running.gif", caption: "Demo: pressing the button switches the receiver to emergency mode" },
              { src: "assets/projects/wireless-e-stop/final-boards.jpg", caption: "The finished transmitter and receiver" },
              { src: "assets/projects/wireless-e-stop/power-measurement.jpg", caption: "Measuring the current draw" },
            ],
          },
        ],
      },
    },
    {
      title: "Mars Rover",
      category: "Robotics",
      featured: false,
      context: "Robotics Club · Rhine-Waal University of Applied Sciences",
      period: "Jun 2022 – Aug 2022",
      summary:
        "Embedded motor control and higher-level navigation for the Robotics Club's Mars rover.",
      points: [
        "Developed embedded control functions in C on an Arduino Due for motor control.",
        "Used a Raspberry Pi 2 with Python for higher-level navigation tasks.",
        "Contributed to computer-vision-based navigation experiments and collaborated using GitLab/GitHub version control workflows.",
      ],
      tags: ["Arduino Due", "Raspberry Pi", "C", "Python", "Computer vision"],
      links: [],
      images: [],
    },
  ],

  /* --------------------------------------------------------------------------
     SKILLS  —  each block is one box on the page.
     ----------------------------------------------------------------------- */
  skills: [
    {
      group: "Programming",
      items: ["Python", "NumPy", "Pandas", "SciPy", "scikit-learn", "OpenCV", "MATLAB", "Simulink", "Simscape", "C/C++", "Java"],
    },
    {
      group: "Embedded & hardware",
      items: ["ESP32 / ESP8266", "Arduino", "Raspberry Pi", "PCB design", "EAGLE", "Altium", "LoRa"],
    },
    {
      group: "Tools & frameworks",
      items: ["SolidWorks", "TensorFlow", "LangGraph", "FastAPI", "PostgreSQL", "Git (GitHub / GitLab)", "MS Office"],
    },
    {
      group: "Languages",
      items: ["English — C1", "German — B1", "Vietnamese — native"],
    },
  ],

  /* --------------------------------------------------------------------------
     CONTACT  —  the box at the bottom. Your email and links are taken from
     the profile block at the top of this file.
     ----------------------------------------------------------------------- */
  contact: {
    title: "Get in touch",
    text: "I'm looking for a working student position or an internship in robotics in Munich, and I can start right away. The quickest way to reach me is by email or on LinkedIn.",
  },

  /* --------------------------------------------------------------------------
     SMALL TEXTS  —  button labels and headings used all over the site.
     ----------------------------------------------------------------------- */
  ui: {
    // The navigation buttons and the page titles.
    nav: {
      about: "About me",
      experience: "Experience",
      projects: "Projects",
      skills: "Skills",
      contact: "Contact",
    },
    // The small grey line on the big buttons of the home page.
    jumpMeta: {
      about: "Background",
      skills: "Tools & languages",
      contact: "Say hello",
    },
    role: "role", roles: "roles",
    project: "project", projects: "projects",

    home: "Home",
    skipLink: "Skip to content",
    education: "Education",
    whatIDid: "What I did",
    readStory: "Read the story",
    allProjects: "All projects",
    filterAll: "All",
    email: "Email",
    cv: "CV",
    clickToEnlarge: "Click to enlarge",
    picture: "picture",
    quickFacts: "Quick facts",
    portraitOf: "Portrait of",
    pages: "Pages",
    technologies: "Technologies",
    filterProjects: "Filter projects by category",
    pagerLabel: "Previous and next page",
    backToProjects: "Back to projects",
    pictureViewer: "Picture viewer",
    previousPicture: "Previous picture",
    nextPicture: "Next picture",
    close: "Close",
    toLightTheme: "Switch to light theme",
    toDarkTheme: "Switch to dark theme",
    lightTheme: "Light theme",
    darkTheme: "Dark theme",
    // Shown on the EN / DE button: what clicking it does.
    switchLanguage: "Auf Deutsch lesen",
  },
};
