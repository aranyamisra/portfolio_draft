import { useEffect, useState } from 'react'
import './App.css'

const desktopItems = [
  { id: 'about', label: 'About Me', icon: '👤' },
  { id: 'skills', label: 'Skills', icon: '🛠️' },
  { id: 'projects', label: 'Projects', icon: '💻' },
  { id: 'experience', label: 'Experience', icon: '🏢' },
  { id: 'education', label: 'Education', icon: '🎓' },
  { id: 'achievements', label: 'Achievements', icon: '🏆' },
  { id: 'courses', label: 'Courses', icon: '📚' },
  { id: 'resume', label: 'Resume', icon: '📄' },
]

const profileData = {
  about: {
    title: 'Aranya Nath Misra',
    subtitle: 'Integrated B.Tech CSE Student | MIT-WPU, Pune',
    lines: [
      'A motivated and detail-oriented Computer Science and Engineering student with a strong foundation in programming, web development, and database skills.',
      'Passionate about solving problems through technology, with hands-on experience in C, C++, Python, and SQL.',
      'A proactive learner with strong analytical skills, teamwork abilities, and effective communication.',
    ],
  },
  skills: [
    'C',
    'C++',
    'Python',
    'SQL',
    'HTML',
    'CSS',
    'Git',
    'Github',
    'Flask',
    'Problem Solving',
    'Teamwork',
    'Presentation',
  ],
  experience: [
    {
      heading: 'Dhristhi System Private Ltd., Pune - Data Analyst Intern',
      meta: 'June 2025 - July 2025',
      points: [
        'Developed DataGenie, a full-stack EDA automation web app using React, Flask, and Python.',
        'Automated data profiling, cleaning, visualization, and report generation (HTML/PDF).',
        'Built dynamic visualizations (heatmaps, box plots, charts) using Chart.js and Plotly.js.',
        'Performed and automated EDA on real-world datasets (Netflix, Titanic) using Pandas and NumPy.',
        'Implemented modular backend logic for scalable data analysis.',
        'Used Git and GitHub for version control and collaborative development.',
      ],
    },
  ],
  education: [
    {
      heading:
        'MIT World Peace University, Pune - Integrated B.Tech. in Computer Science and Engineering',
      meta: 'August 2023 - May 2029',
      points: ['Current CGPA: 9.67', 'Activities: Ideathon, Workathon, Technophilia'],
    },
    {
      heading: 'The Orchid School, Pune - 10th Graduate',
      meta: 'August 2023 - May 2029',
      points: [
        'Actively participated in scholastic and co-scholastic events including Youth Summit and inter-school competitions like Seed the Future Entrepreneur, Cyber Genius, and Tirangaa.',
        'Percentage in 10th Grade: 95.4%',
      ],
    },
  ],
  projects: [
    {
      heading: 'DataGenie - An Exploratory Data Analysis Automation Web App',
      meta: 'July 2025',
      points: [
        'Built a full-stack web application to automate Exploratory Data Analysis (EDA) and reduce manual analysis effort.',
        'Designed a guided workflow covering data upload, quality assessment, cleaning, visualization, and report export.',
        'Implemented automated data profiling, null handling, outlier detection, and data type optimization using Python (Pandas, NumPy).',
        'Developed interactive visualizations (bar, line, box plots, heatmaps) using Chart.js and Plotly.js.',
        'Enabled configurable and dataset-aware analysis supporting CSV, Excel, and JSON formats.',
        'Integrated HTML/PDF report generation for sharing insights with stakeholders.',
        'Tech Stack: React, Flask, Python, Pandas, NumPy, Chart.js, Plotly.js, Git.',
      ],
    },
    {
      heading: 'Wellness Wave - A Habit Tracker',
      meta: 'December 2024',
      points: [
        'Developed a web application to help users track and achieve daily habit goals.',
        'Implemented secure user authentication with login and registration.',
        'Built features for habit creation, progress tracking, and archive review.',
        'Designed an intuitive UI using HTML, CSS, and Bootstrap; powered by Flask and SQLite.',
        'Integrated dynamic progress visualisation to boost user engagement.',
        'Project Demonstration.',
      ],
    },
    {
      heading: 'Visual Traffic Communicator',
      meta: 'July 2020 - June 2022',
      points: [
        'Represented The Orchid School in the Made in 3D - Seed the Future Entrepreneurs competition by Dassault Systèmes, India.',
        'Secured 2nd Runner-Up position in the second year of participation.',
        'Developed VTC, a smart visual traffic communication system that helps drivers convey real-time intent and emergencies to nearby vehicles, improving road safety.',
        'Led team management, strategic decision-making, and full project execution as CEO of V2C (Vehicle to Vehicle Communications).',
        'Gained hands-on experience in CAD modelling, product development, pricing strategies, marketing campaigns, and promotional video creation.',
      ],
    },
  ],
  courses: [
    {
      heading: 'Data Structures Visualised - by Sanjay Vyas',
      meta: 'March 2025 - April 2025',
      points: [
        'Implemented key data structures in C++ (linked lists, stacks, queues, trees, hash tables) while strengthening understanding of memory, pointers, and data flow through visual learning.',
        'Practised recursive and iterative problem-solving approaches and analysed algorithm efficiency using Big O, theta, and omega notations.',
      ],
    },
    {
      heading: 'CS50x: Introduction to Computer Science, Harvard University',
      meta: 'June 2023 - December 2024',
      points: [
        'Explored C, Python, SQL, Flask, HTML, CSS, and JavaScript for software development.',
        'Gained experience in algorithms, data structures, memory management, web development, and databases.',
        'Enhanced problem-solving skills through hands-on projects and coding assignments.',
        'Built a final project - Wellness Wave, applying learned concepts to create a fully functional web application.',
      ],
    },
  ],
  achievements: [
    {
      heading: "Bugzapper, Technophilia '25, Pune",
      meta: 'April 2025',
      points: [
        'Ranked 3rd out of approximately 96 participants in a multi-round competitive debugging event.',
        'Identified and corrected logical and syntactical errors in C code snippets under time constraints across 4 increasingly challenging rounds.',
        'Ensured accuracy and efficiency through successful test case execution.',
        'Demonstrated strong problem-solving, debugging, and time management skills in a high-pressure competitive environment.',
      ],
    },
    {
      heading: "Ideathon Finalist, Hack MIT-WPU '25, Pune",
      meta: 'March 2025',
      points: [
        'Selected as 1 of 27 finalist teams from over 100+ entries in an innovation challenge.',
        'Proposed an AI-powered smart surveillance system to detect and alert real-time medical emergencies like falls and seizures, enhancing care for elderly and high-risk patients.',
        'Delivered technical and strategic pitches to panels of industry experts and received constructive feedback.',
      ],
    },
    {
      heading: "Volunteer, Hack MIT-WPU '25",
      meta: 'March 2025',
      points: [
        'Served as Student Liaison Officer for multiple jury members, facilitating smooth communication and session flow.',
        'Managed classroom activities, troubleshooting issues, and coordinating logistics during the event.',
        'Strengthened problem-solving, time management, and teamwork while engaging with industry professionals and exploring innovative tech solutions.',
      ],
    },
    {
      heading: 'Speaker, Youth Summit, The Orchid School',
      meta: 'August 2022',
      points: [
        'Selected to speak on the UN Sustainable Goal - Clean Water and Sanitation, presenting insights on water conservation and global challenges.',
        'Video of my speech.',
      ],
    },
    {
      heading:
        'Organising Committee Member and Session Moderator, Youth Summit, The Orchid School, Pune',
      meta: 'September 2021 - January 2022',
      points: [
        'Part of the Organizing Committee for the first-ever Youth Summit, managing event planning and coordination.',
        'Contributed to ideation and planning, helping shape the event structure, session topics, and overall execution.',
        'Served as a Moderator for the session Media: Black, White or Grey?, facilitating discussions on media bias and influence.',
      ],
    },
    {
      heading: 'Cyber Genius - Interschool Competition, Dr. Kalmadi Shamarao High School',
      meta: 'December 2022',
      points: [
        'Co-created IntelliGames, an edtech pseudo start-up promoting student engagement through gamified learning.',
        'Ideated and designed QuizGenie, a multi-subject learning app with interactive gameplay and subject-based challenges.',
        'Contributed to UI mockups and proposed AR-based features to enhance the learning experience.',
      ],
    },
    {
      heading: 'Tirangaa - Interschool Competition, Ryan International Academy, Pune',
      meta: 'March 2025',
      points: [
        'Event: Product Melodrama - Created an advertisement based on the theme "Family."',
        'Role: Contributed to video editing, shooting, and acting in the skit.',
        'Product Advertised: Masterkool Popsicle Stands - Showcased its impact on strengthening family bonds.',
        'Achieved 1st Place among all participating schools.',
      ],
    },
  ],
}

function App() {
  const [isBooting, setIsBooting] = useState(true)
  const [bootStep, setBootStep] = useState(0)
  const [activeWindow, setActiveWindow] = useState('about')
  const [showDesktopIcons, setShowDesktopIcons] = useState(true)
  const [currentTime, setCurrentTime] = useState(new Date())

  useEffect(() => {
    const bootTimer = setInterval(() => {
      setBootStep((previousStep) => {
        if (previousStep >= 100) {
          clearInterval(bootTimer)
          setTimeout(() => setIsBooting(false), 450)
          return 100
        }
        return previousStep + 5
      })
    }, 90)

    return () => clearInterval(bootTimer)
  }, [])

  useEffect(() => {
    const timeInterval = setInterval(() => {
      setCurrentTime(new Date())
    }, 1000)

    return () => clearInterval(timeInterval)
  }, [])

  const openWindow = (windowId) => {
    setActiveWindow(windowId)
  }

  const closeWindow = () => {
    setActiveWindow(null)
  }
  const activeItem = desktopItems.find((item) => item.id === activeWindow)

  if (isBooting) {
    return (
      <main className="boot-screen">
        <h1 className="boot-name">Aranya Nath Misra</h1>
        <p className="boot-text">Loading portfolio desktop...</p>
        <div className="boot-bar">
          <div className="boot-bar-fill" style={{ width: `${bootStep}%` }}></div>
        </div>
      </main>
    )
  }

  return (
    <main className={`desktop ${showDesktopIcons ? '' : 'desktop-no-icons'}`}>
      <header className="menu-bar">
        <div className="menu-left">
          <span className="apple-dot" aria-hidden="true"></span>
          <strong>AranyaOS</strong>
          <span>File</span>
          <span>Edit</span>
          <span>View</span>
          <span>Go</span>
          <span>Window</span>
          <span>Help</span>
        </div>
        <div className="menu-right">
          {currentTime.toLocaleDateString()} | {currentTime.toLocaleTimeString()}
        </div>
      </header>

      {showDesktopIcons && (
        <section className="desktop-icons">
          {desktopItems.map((item) => (
            <button
              key={item.id}
              className={`desktop-icon ${activeWindow === item.id ? 'desktop-icon-active' : ''}`}
              onClick={() => openWindow(item.id)}
            >
              <span className="desktop-icon-emoji">{item.icon}</span>
              <span>{item.label}</span>
            </button>
          ))}
        </section>
      )}

      <section className="windows-layer">
        {activeWindow && (
          <Window
            title={`${activeItem.icon} ${activeItem.label}`}
            isActive={true}
            onActivate={() => setActiveWindow(activeWindow)}
            onClose={closeWindow}
          >
            <SectionContent section={activeWindow} />
          </Window>
        )}
      </section>

      <footer className="dock">
        <div className="dock-items">
          <button
            type="button"
            className="dock-item"
            onClick={() => setActiveWindow('about')}
            title="Go to home"
          >
            <span className="dock-emoji">🏠</span>
            <span className="dock-label">Home</span>
          </button>
          <button
            type="button"
            className="dock-item"
            onClick={() => setShowDesktopIcons((previous) => !previous)}
            title="Show or hide desktop icons"
          >
            <span className="dock-emoji">🧭</span>
            <span className="dock-label">{showDesktopIcons ? 'Hide Icons' : 'Show Icons'}</span>
          </button>
          <button
            type="button"
            className="dock-item"
            onClick={closeWindow}
            title="Close current window"
          >
            <span className="dock-emoji">🗙</span>
            <span className="dock-label">Close Window</span>
          </button>
          <span className="dock-divider" aria-hidden="true"></span>
          <a className="dock-item dock-link" href="/resume.pdf" target="_blank" rel="noreferrer">
            <span className="dock-emoji">📄</span>
            <span className="dock-label">Resume PDF</span>
          </a>
          <a className="dock-item dock-link" href="https://github.com/aranyamisra" target="_blank" rel="noreferrer">
            <span className="dock-emoji">🐙</span>
            <span className="dock-label">GitHub</span>
          </a>
          <a
            className="dock-item dock-link"
            href="https://www.linkedin.com/in/aranya-misra"
            target="_blank"
            rel="noreferrer"
          >
            <span className="dock-emoji">💼</span>
            <span className="dock-label">LinkedIn</span>
          </a>
          <a className="dock-item dock-link" href="mailto:aranyanathmisra@gmail.com">
            <span className="dock-emoji">✉️</span>
            <span className="dock-label">Contact</span>
          </a>
        </div>
      </footer>
    </main>
  )
}

function Window({ title, children, onClose, onActivate, isActive }) {
  return (
    <article
      className={`window ${isActive ? 'window-active' : ''}`}
      onMouseDown={onActivate}
    >
      <header className="window-titlebar">
        <div className="window-controls">
          <button className="traffic-light red" onClick={onClose} aria-label="Close"></button>
          <button className="traffic-light yellow" type="button" aria-label="Minimize"></button>
          <button className="traffic-light green" type="button" aria-label="Maximize"></button>
        </div>
        <h2>{title}</h2>
        <div className="titlebar-spacer"></div>
      </header>
      <section className="window-body">{children}</section>
    </article>
  )
}

function SectionContent({ section }) {
  if (section === 'about') {
    return (
      <>
        <article className="hero-card">
          <h3>{profileData.about.title}</h3>
          <p className="hero-subtitle">{profileData.about.subtitle}</p>
        </article>
        {profileData.about.lines.map((line) => (
          <p key={line}>{line}</p>
        ))}
      </>
    )
  }

  if (section === 'skills') {
    return (
      <ul className="pill-list">
        {profileData.skills.map((skill) => (
          <li key={skill}>{skill}</li>
        ))}
      </ul>
    )
  }

  if (section === 'resume') {
    return (
      <div>
  
        <p><i>Last updated: March 2026</i></p>
  
        <iframe
          src="/resume.pdf"
          width="100%"
          height="500px"
          title="Resume Preview"
        />
  
        <div style={{ marginTop: "10px" }}>
          <a href="/resume.pdf" download>
            <button>Download Resume</button>
          </a>
        </div>
      </div>
    );
  }

  const sectionData = profileData[section]
  if (!Array.isArray(sectionData)) return null

  return sectionData.map((entry) => (
    <article className="entry-card" key={`${entry.heading}-${entry.meta}`}>
      <h3>{entry.heading}</h3>
      <p className="entry-meta">{entry.meta}</p>
      <ul>
        {entry.points.map((point) => (
          <li key={point}>{point}</li>
        ))}
      </ul>
    </article>
  ))
}

export default App
