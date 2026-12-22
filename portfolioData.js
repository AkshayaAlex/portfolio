import faceRecognitionImg from '../assets/projects/face-recognition.jpg'
import tomatoDiseaseImg from '../assets/projects/tomato-disease.jpg'
import salaryPredictionImg from '../assets/projects/salary-prediction.jpg'

/**
 * =============================================================================
 *  SINGLE SOURCE OF TRUTH — EDIT ONLY THIS FILE TO UPDATE THE ENTIRE PORTFOLIO
 * =============================================================================
 *
 *  Change any value below and it automatically updates across EVERY section,
 *  the navigation bar, footer, browser tab title, meta description, modal,
 *  buttons, email copy action, and resume download link.
 *
 *  Separate asset to swap when ready:
 *    - public/resume.pdf  -> Replace this file with your real resume PDF.
 *    - src/assets/projects/*.jpg -> Optional: swap project preview screenshots.
 * =============================================================================
 */

/* 1. BASIC PROFILE, SITE META & SOCIAL LINKS */
export const PROFILE = {
  // Shown in the browser tab and search previews (auto-synced by App.jsx)
  siteTitle: 'Akshaya  AS — Frontend & Creative Developer',
  siteDescription:
    'Personal portfolio — Frontend Developer, Creative Developer & Machine Learning Enthusiast.',

  // Navbar monogram & status pill
  monogram: 'AS', // Change to your initials (e.g. 'AK')
  showNavStatus: true,
  navStatus: 'Available', // e.g. 'Available' / 'Open to Work' / 'Hiring'

  // Hero text
  greeting: "HELLO, I'M",
  name: 'AKSHAYA AS',
  displayRole: 'Frontend Developer | Creative Developer',
  heroSummary:
    'I build responsive web interfaces, interactive 3D experiences, and applied machine learning systems — prioritizing clarity, speed, and quiet precision.',
  heroModelLabel: 'OBJ / Geodesic Core',

  // Bottom Hero bar & Contact details
  location: 'Nagercoil, India · IST',
  availability: 'Open to internships & collaborations',
  email: 'akshayaalex74@gmail.com',
  github: 'https://github.com/AkshayaAlex',
  linkedin: 'https://linkedin.com/in/Akshaya AS',

  // Resume download (place your actual PDF at public/resume.pdf)
  resumeUrl: '/resume.pdf',
  resumeFilename: 'Akshaya-Resume.pdf',
}

/* 2. NAVIGATION ITEMS (ids match section ids on the page) */
export const NAV_ITEMS = [
  { id: 'home', label: 'Home' },
  { id: 'about', label: 'About' },
  { id: 'skills', label: 'Skills' },
  { id: 'projects', label: 'Projects' },
  { id: 'education', label: 'Education' },
  { id: 'contact', label: 'Contact' },
]

/* 3. ABOUT ME SECTION */
export const ABOUT = {
  headline:
    'Engineering interfaces and intelligent systems that feel deliberate, fast, and quietly distinctive.',
  paragraphs: [
    'I am a computer science student and frontend-focused developer who enjoys working where interface craft, interactive graphics, and practical machine learning intersect. Rather than chasing visual noise, I focus on hierarchy, typography, and responsive behavior that holds up on every screen.',
    'My development journey started with HTML, CSS, and JavaScript, grew into component-driven architectures with React and Tailwind CSS, and expanded into computer vision and deep learning projects powered by Python and PyTorch.',
    'Outside coursework, I spend time refining interaction details, studying modern web performance, and turning research models into clean software people can actually explore.',
  ],
  details: [
    { label: 'Education', value: 'B.E - CSE(Artificial Intelligent aand Machine Learning)' },
    { label: 'Focus', value: 'Frontend Engineering · Creative 3D · ML' },
    { label: 'Interests', value: 'Computer Vision, UI Systems, Motion Design' },
    { label: 'Based In', value: 'Nagercoil, India' },
  ],
  stats: [
    { value: '04', label: 'Featured Projects' },
    { value: '12+', label: 'Core Technologies' },
    { value: '2026', label: 'Active Focus Year' },
    { value: '100%', label: 'Responsive Craft' },
  ],
  canvasLabel: 'Signal Matrix / Interactive',
  canvasCaption: 'Frontend Systems × ML Tensors',
}

/* 4. SKILLS SECTION */
export const SKILLS_META = {
  heading:
    'Tools and disciplines I rely on to ship clean interfaces and intelligent systems.',
}

export const SKILL_CATEGORIES = [
  {
    index: '01',
    title: 'Frontend Development',
    description: 'Accessible, responsive interfaces with thoughtful layout and motion.',
    skills: [
      { name: 'HTML', note: 'Semantic markup & accessibility' },
      { name: 'CSS', note: 'Modern grid, layout & typography' },
      { name: 'JavaScript', note: 'ES6+, async flows & DOM APIs' },
      { name: 'React.js', note: 'Component architecture & hooks' },
      { name: 'Tailwind CSS', note: 'Design tokens & utility styling' },
    ],
  },
  {
    index: '02',
    title: 'Programming Languages',
    description: 'Core languages used across software engineering and ML workflows.',
    skills: [
      { name: 'Python', note: 'ML pipelines, scripting & CV' },
      { name: 'Java', note: 'Object-oriented programming & DSA' },
      { name: 'JavaScript', note: 'Interactive web applications' },
    ],
  },
  {
    index: '03',
    title: 'Tools & Technologies',
    description: 'Version control, collaborative workflows, and modern build tooling.',
    skills: [
      { name: 'Git and GitHub', note: 'Branching, reviews & repositories' },
    ],
  },
  {
    index: '04',
    title: 'Machine Learning',
    description: 'Supervised modeling, feature engineering, and classical ML pipelines.',
    skills: [
      { name: 'Machine Learning', note: 'Classification, regression & tuning' },
      { name: 'Scikit-learn', note: 'Random Forest, GridSearchCV & metrics' },
    ],
  },
  {
    index: '05',
    title: 'Deep Learning',
    description: 'Neural networks, transfer learning, and real-time computer vision.',
    skills: [
      { name: 'PyTorch', note: 'Deep learning & EfficientNet models' },
      { name: 'OpenCV', note: 'Webcam capture & vision pipelines' },
    ],
  },
]

/* 5. PROJECTS SECTION */
export const PROJECTS_META = {
  heading:
    'Computer vision, deep learning, and predictive analytics projects built with precision.',
}

export const PROJECTS = [
  {
    id: 'face-recognition-system',
    index: '01',
    title: 'Face Recognition System',
    category: 'Computer Vision',
    year: '2026',
    image: faceRecognitionImg,
    imageAlt:
      'Minimal dark studio visualization of a biometric wireframe head mesh with subtle emerald contour lines',
    shortDescription:
      'Developed a real-time face recognition system that identifies registered individuals using a webcam.',
    fullDescription:
      'Developed a real-time face recognition system that identifies registered individuals using a webcam. Frames are captured via OpenCV, faces are detected and aligned with MTCNN, embeddings are extracted using FaceNet in PyTorch, and a trained Support Vector Machine matches identities accurately.',
    highlights: [
      'Real-time webcam capture and frame processing with OpenCV.',
      'Face detection and alignment powered by MTCNN.',
      'Deep facial embedding extraction using FaceNet and PyTorch.',
      'Identity classification handled by a tuned SVM classifier.',
    ],
    tech: ['Python', 'OpenCV', 'FaceNet', 'MTCNN', 'SVM', 'PyTorch'],
    githubUrl: 'https://github.com/Akshaya/face-recognition-system',
    demoUrl: 'https://github.com/Akshaya/face-recognition-system',
    demoLabel: 'Live Demo',
  },
  {
    id: 'tomato-leaf-disease-detection',
    index: '02',
    title: 'Tomato Leaf Disease Detection',
    category: 'Deep Learning',
    year: '2026',
    image: tomatoDiseaseImg,
    imageAlt:
      'Macro studio photograph of a dark botanical tomato leaf illuminated by soft emerald rim light with delicate computer-vision grid lines',
    shortDescription:
      'Developed a deep learning model to identify and classify tomato leaf diseases from images using EfficientNet.',
    fullDescription:
      'Developed a deep learning model to identify and classify tomato leaf diseases from images using EfficientNet. Built with PyTorch transfer learning, augmentation pipelines, stratified splits, and per-class evaluation metrics to distinguish healthy leaves from disease categories reliably.',
    highlights: [
      'Fine-tuned EfficientNet backbone implemented with PyTorch.',
      'Data augmentation improving robustness across lighting conditions.',
      'Per-class precision, recall, and confusion-matrix evaluation.',
      'Clean single-image inference workflow for disease classification.',
    ],
    tech: ['Python', 'PyTorch', 'EfficientNet', 'Deep Learning'],
    githubUrl: 'https://github.com/Akshaya/tomato-leaf-disease-detection',
    demoUrl: 'https://github.com/Akshaya/tomato-leaf-disease-detection',
    demoLabel: 'Live Demo',
  },
  {
    id: 'student-salary-prediction',
    index: '03',
    title: 'Student Salary Prediction',
    category: 'Machine Learning',
    year: '2026',
    image: salaryPredictionImg,
    imageAlt:
      'Minimal studio 3D data sculpture of ascending brushed dark aluminum slabs with a muted emerald green linear regression trend line',
    shortDescription:
      'Developed a machine learning application that predicts salary based on input features using a trained Random Forest regression model.',
    fullDescription:
      'Developed a machine learning application that predicts salary based on input features using a trained Random Forest regression model. Built in Python with Scikit-learn preprocessing and evaluation, then wrapped in an interactive Gradio web interface for instant predictions.',
    highlights: [
      'Trained Random Forest regression model built with Scikit-learn.',
      'Structured preprocessing and feature encoding for clean inference.',
      'Interactive Gradio interface enabling live salary estimation.',
      'Model evaluation tracking R², MAE, and RMSE performance.',
    ],
    tech: ['Python', 'Scikit-learn', 'Random Forest', 'Gradio'],
    githubUrl: 'https://github.com/Akshaya/student-salary-prediction',
    demoUrl: 'https://github.com/Akshaya/student-salary-prediction',
    demoLabel: 'Live Demo',
  },
  {
    id: 'diabetes-prediction-system',
    index: '04',
    title: 'Diabetes Prediction System',
    category: 'Predictive Analytics',
    year: '2026',
    customPreview: 'diabetes',
    imageAlt:
      'Minimal dark studio visualization of calibrated concentric diagnostic rings and a muted emerald predictive probability curve',
    shortDescription:
      'Developed a machine learning application that predicts the likelihood of diabetes using patient input features.',
    fullDescription:
      'Developed a machine learning application that predicts the likelihood of diabetes using patient input features. Powered by a Scikit-learn Random Forest classifier tuned via GridSearchCV cross-validation and deployed through a clean Gradio web interface.',
    highlights: [
      'Random Forest classifier tuned using GridSearchCV hyperparameter search.',
      'Patient-feature preprocessing and balanced evaluation in Scikit-learn.',
      'Interactive Gradio interface delivering quick risk likelihood predictions.',
      'Validated across classification metrics including accuracy, precision, and recall.',
    ],
    tech: ['Python', 'Scikit-learn', 'Random Forest', 'GridSearchCV', 'Gradio'],
    githubUrl: 'https://github.com/Akshaya/diabetes-prediction-system',
    demoUrl: 'https://github.com/Akshaya/diabetes-prediction-system',
    demoLabel: 'Live Demo',
  },
]

/* 6. EDUCATION, CERTIFICATIONS & JOURNEY TIMELINE */
export const EDUCATION_META = {
  heading: 'Academic foundation, continuous learning, and milestones.',
  subtitle:
    'A concise record of education, self-directed frontend exploration, applied machine learning work, and certifications.',
}

export const TIMELINE = [
  {
    period: '2024 — 2028 (Academic Year)',
    type: 'Education',
    title: 'BE — CSE(Artificial Intelligence and Machine Learning)',
    institution: 'Cape Institute of Technology / Anna University',
    description:
      'Core coursework covering data structures, algorithms, object-oriented programming, database systems, and machine learning fundamentals.',
    tags: ['BE', 'CSE(AI&ML)', '2024-2028'],
  },
  {
    period: '2025 — 2026',
    type: 'Learning Journey',
    title: 'Frontend Engineering & Applied Machine Learning',
    institution: 'Self-Directed Projects & Research',
    description:
      'Built responsive React and Tailwind interfaces alongside computer vision pipelines in OpenCV and PyTorch — focusing on clean structure and real-world usability.',
    tags: ['React.js', 'PyTorch', 'Three.js'],
  },
  {
    period: '2026',
    type: 'Certification',
    title: 'Certification Title Placeholder',
    institution: 'Issuing Platform / Organization (Edit)',
    description:
      'Replace this entry with your completed frontend development, Python, cloud, or machine learning certification and credential ID.',
    tags: ['Editable'],
  },

]

/* 7. CONTACT SECTION */
export const CONTACT = {
  heading: "LET'S BUILD SOMETHING TOGETHER.",
  invitation:
    'Whether you have an internship opportunity, a collaborative web or ML project, or simply want to talk about interface engineering, my inbox is open.',
  // Optional: paste your Formspree endpoint (e.g. 'https://formspree.io/f/xxxxxx')
  // Leave empty '' to validate locally and prompt direct email via mailto.
  formEndpoint: '',
}

/* 8. FOOTER */
export const FOOTER = {
  note: 'React · Vite · Tailwind · Three.js',
}
