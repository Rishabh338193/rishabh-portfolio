import { z } from "zod";
export const sections = [
  "About",
  "Skills",
  "Projects",
  "Research",
  "Achievements",
  "Resume",
  "Contact",
];
export const tables = [
  "profiles",
  "skills",
  "projects",
  "publications",
  "certifications",
  "achievements",
  "leadership",
  "intellectual_property",
  "site_settings",
];
const url = z.url({ protocol: /^https$/ });
export const schema = z
  .object({
    title: z.string().min(1),
    body: z.string().default(""),
    slug: z
      .string()
      .regex(/^[a-z0-9-]+$/)
      .optional(),
    tags: z.string().optional(),
    flow: z.string().optional(),
    problem: z.string().optional(),
    limitations: z.string().optional(),
    future: z.string().optional(),
    stack: z.string().optional(),
    results: z.string().optional(),
    dataset: z.string().optional(),
    github: url.optional(),
    demo: url.optional(),
    availability: z.string().optional(),
    education: z.string().optional(),
    category: z.string().optional(),
    authors: z.string().optional(),
    publisher: z.string().optional(),
    venue: z.string().optional(),
    date: z.string().optional(),
    doi: z.string().optional(),
    verification: url.optional(),
    status: z.string().optional(),
    sections: z.array(z.enum(sections)).optional(),
    photo: z
      .string()
      .regex(/^[a-f0-9-]+\.(png|jpg)$/)
      .optional(),
    asset: z
      .string()
      .regex(/^[a-f0-9-]+\.(pdf|png|jpg)$/)
      .optional(),
  })
  .strict();
export type Item = z.infer<typeof schema>;
export type Data = Record<string, Item[]>;
export const defaults: Data = {
  profiles: [
    {
      title: "Rishabh Gupta",
      availability: "Available for internships · Apr – Oct 2027",
      education:
        "B.Tech in Artificial Intelligence and Data Science · Semester 6 · Wardha, Maharashtra, India",
      body: `I'm Rishabh Gupta, an Artificial Intelligence and
Data Science undergraduate at Adani Institute of
Higher Education and Research, graduating in 2028.

My interests include computer vision, deep learning,
explainable AI and healthcare technology. I have
worked on projects involving retinal OCT analysis,
multimodal COPD detection, deepfake detection and
retrieval-augmented generation.

Alongside AI research, I develop full-stack
applications and explore IoT-based automation.
My student leadership experience has also helped
me develop teamwork, communication and
organizational skills.`,
    },
  ],
  skills: [
    {
      title: "Programming",
      body: "Python, C++, JavaScript, TypeScript, SQL, Java (Basic)",
    },
    {
      title: "AI & Machine Learning",
      body: "Machine Learning, Deep Learning, CNN, Computer Vision, Random Forest, Explainable AI, RAG, SHAP, Grad-CAM",
    },
    {
      title: "Frameworks",
      body: "PyTorch, TensorFlow, Keras, OpenCV, Scikit-learn, Pandas, NumPy",
    },
    {
      title: "Web Development",
      body: "React, Node.js, Express.js, REST APIs, Tailwind CSS, Streamlit",
    },
    { title: "Databases", body: "PostgreSQL, MongoDB, Redis, Prisma ORM" },
    {
      title: "Cloud & Development",
      body: "Git, GitHub, Docker, GitHub Actions, Google Colab, VS Code, AWS S3",
    },
    {
      title: "Other Tools",
      body: "WEKA, KNIME, Jupyter Notebook, Arduino IDE",
    },
  ],
  projects: [
    [
      "ClinicFlow",
      "Full Stack|Healthcare",
      "A multi-tenant platform for patient records, scheduling and clinic administration.",
      "How can clinics share infrastructure while keeping records separate and preventing double bookings?",
      "React client|Express API|JWT and role checks|Scheduling and audit logs|Postgres · MongoDB · Redis",
      "Five dashboards serve super administrators, clinic administrators, receptionists, doctors and patients. Tenant checks isolate records. PostgreSQL exclusion constraints block overlaps. Check-in generates a token. Times are stored in UTC and displayed in Asia/Kolkata.",
      "React, TypeScript, Vite, Tailwind CSS, Node.js, Express, Prisma, Neon, Atlas, Upstash, Docker, GitHub Actions",
      "Local tests cover a development checkpoint only.",
      "Stress-test concurrent scheduling across clinics.",
    ],
    [
      "OCT Insight AI",
      "AI/ML|Healthcare|Research",
      "Comparing deep learning models for retinal disease classification from OCT scans.",
      "Which model best distinguishes CNV, DME, drusen and normal scans?",
      "OCT scans|Preprocessing|Transfer learning|Four classes",
      "Augment training images and compare EfficientNet-B0, ResNet50 and DenseNet121 using confusion matrices, precision, recall and F1.",
      "Python, PyTorch, OpenCV, NumPy, Colab",
      "Image labels cannot locate or quantify fluid.",
      "Explore Grad-CAM, confidence calibration, uncertainty, overconfidence and out-of-distribution detection.",
    ],
    [
      "Smart COPD Detection",
      "AI/ML|Healthcare|Research",
      "Combining lung function, respiratory sounds and chest X-rays.",
      "How can three distinct signals inform a single classification?",
      "Spirometry · audio · X-ray|DNN · CNN · ResNet50|Decision fusion|SHAP and Grad-CAM",
      "Extract MFCCs for the sound CNN and combine predictions with spirometry and imaging branches.",
      "Python, CNN, ResNet50, SHAP, Grad-CAM",
      "Clinical validation remains open.",
      "Measure sensitivity to missing modalities.",
    ],
    [
      "PhotoProof",
      "AI/ML",
      "Detecting manipulated images through feature fusion.",
      "Can frequency and edge cues expose edits missed in RGB?",
      "Image|RGB · DCT · edges|CNN fusion|Binary decision",
      "Combine spatial features with discrete cosine coefficients and edge maps before classification.",
      "Python, TensorFlow, Keras, OpenCV",
      "Compression can alter frequency cues.",
      "Evaluate on unseen generators.",
    ],
    [
      "Hybrid RAG",
      "AI/ML|Research",
      "Citation-aware verification for academic question answering.",
      "Can readers trace generated answers to evidence?",
      "Hybrid search|Context selection|Generation|Citation verification",
      "Retrieve relevant passages, generate an answer and check its citations against selected context.",
      "Hybrid retrieval, RAG",
      "Missing sources limit verification.",
      "Evaluate unsupported claims sentence by sentence.",
    ],
    [
      "AarogyaMist",
      "IoT",
      "A sensor-controlled mist fan for automated cooling zones.",
      "How can mist delivery respond to occupancy and local conditions?",
      "PIR · DHT22 · flow sensor|ESP32|Relay control|Pump and solenoid valves|Mist zones",
      "Read motion, humidity, temperature and water flow to control a diaphragm pump and zone valves.",
      "ESP32, PIR, DHT22, relays",
      "Sensor placement affects coverage.",
      "Measure water consumption per zone.",
    ],
    [
      "Rheumatoid Arthritis Prediction",
      "Healthcare|Research|AI/ML",
      "Exploring clinical features for rheumatoid arthritis classification.",
      "How informative are inflammatory markers together?",
      "Anti-CCP · ESR · CRP|Preprocessing|Random Forest|Evaluation",
      "Prepare clinical inputs, train a classifier and analyze feature contributions.",
      "Python, Random Forest",
      "Generalization across populations is unknown.",
      "Evaluate on independent cohorts.",
    ],
  ].map(
    (
      [
        title,
        tags,
        overview,
        problem,
        flow,
        method,
        stack,
        limitations,
        future,
      ],
      i,
    ) => ({
      title,
      tags,
      body: overview + "\n\n" + method,
      problem,
      flow,
      stack,
      limitations,
      future,
      slug: title.toLowerCase().replaceAll(" ", "-"),
      ...(i === 0
        ? {
            results:
              "Reported local checkpoint · 89 backend and 30 frontend tests passed (119 total).",
          }
        : i === 1
          ? { dataset: "Kermany OCT2017" }
          : {}),
    }),
  ),
  publications: [],
  achievements: [
    {
      category: "Awards",
      title: "Best Paper Award · NMIC 2026",
      body: "Hybrid Retrieval-Augmented Generation with Citation-Aware Response Verification for Academic Question Answering",
      venue:
        "6th International Conference on Nanoelectronics, Machine Learning, Internet of Things & Computing Systems",
      status: "Team award · IEEE technical sponsorship",
    },
  ],
  intellectual_property: [
    {
      category: "Copyrights",
      title: "Canopy of Green Leaves – Morning Sunlight",
      body: "Registered in India · November 2026",
    },
    {
      category: "Patents",
      title: "Smart IoT Fan",
      body: "Patent application filed",
    },
  ],
  certifications: [
    {
      title: "Data Analytics Job Simulation",
      body: "Deloitte · 3 December 2026",
    },
    { title: "Theory of Computation", body: "NPTEL" },
  ],
  leadership: [
    "IBM Club Chairperson",
    "Former NSS Secretary",
    "IEEE Member",
    "Head of Hospitality Committee",
  ].map((title) => ({ title, body: "" })),
  site_settings: [{ title: "Navigation", sections, body: "" }],
};
