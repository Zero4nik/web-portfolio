import './Projects.css'
import { useState } from 'react'
import landingJS from '../assets/landingJS.jpg';
import Portfolio from '../assets/portfolio.jpg';
import ecoMarket from '../assets/ecoMarket.jpg';
import { FaHtml5, FaCss3Alt, FaReact, FaNodeJs, FaTelegramPlane } from 'react-icons/fa';
import { SiJavascript, SiTailwindcss, SiFramer } from 'react-icons/si';
import { motion } from 'framer-motion'

export function Projects() {
  const [activeView, setActiveView] = useState('projects');
  const [selectedProject, setSelectedProject] = useState(null); 

  const MassiveModal = [
    { id: 1, img: landingJS, name: 'landingJS' },
    { id: 2, img: Portfolio, name: 'Portfolio' },
    { id: 3, img: ecoMarket, name: 'eco market' }
  ];

  const techStackData = [
    { id: 1, name: 'HTML5', icon: FaHtml5, color: '#00c8dd' },
    { id: 2, name: 'CSS3', icon: FaCss3Alt, color: '#00c8dd' },
    { id: 3, name: 'JavaScript', icon: SiJavascript, color: '#00c8dd' },
    { id: 4, name: 'React', icon: FaReact, color: '#00c8dd' },
    { id: 5, name: 'Node.js', icon: FaNodeJs, color: '#00c8dd' },
    { id: 6, name: 'Tailwind CSS', icon: SiTailwindcss, color: '#00c8dd' },
    { id: 9, name: 'Telegram API', icon: FaTelegramPlane, color: '#00c8dd'},
    { id:10, name: 'Framer Motion', icon: SiFramer, color:'#00c8dd'}
  ];

  const fullModal = [
    {
      id: 1,
      img: landingJS,
      name: 'landingJS is a personal website built entirely with pure HTML, CSS, and JavaScript — no frameworks or libraries. Its standout feature is the abundant use of modal windows. Almost every interactive element triggers a unique modal, creating a dynamic, layered user experience. The site demonstrates how vanilla JavaScript can handle complex UI interactions efficiently. Each modal is custom-styled and serves different content, making the project both a creative portfolio piece and a technical showcase of front-end fundamentals. It reflects the developers deep understanding of core web technologies.'
    },
    {
      id: 2,
      img: Portfolio,
      name: 'Portfolio Site — a React-based personal website where I document everything I’ve learned as a developer. The project goes beyond static pages, integrating multiple animation libraries and icon sets to create a rich, interactive experience. Framer Motion, or similar tools bring smooth transitions to life, while icon libraries like React Icons add visual clarity. It’s not just a showcase of work — it’s a reflection of my growth, built with modern tools and attention to detail.'
    },
    {
      id: 3,
      img: ecoMarket,
      name: 'EcoMarket — an online store built entirely with pure React, without frameworks or external state managers. The project stands out for its fast and well-optimized filtering and search — both instant, URL-synced, and fully controlled via React hooks and context. The most time-consuming part was the catalog page: implementing multi-criteria filtration, preserving state in the URL, and ensuring smooth UI feedback without lag. The site is clean, responsive, and focused on logic over decoration. It reflects strong skills in React architecture and building real-world functionality from scratch.'
    }
  ];

  const setView = (view) => {
    setActiveView(view);
    setSelectedProject(null);
  };

  const openDetails = (project) => {
    setSelectedProject(project);
  };

  const closeDetails = () => {
    setSelectedProject(null);
  };

  const getProjectDetails = (project) => {
    return fullModal.find(p => p.id === project.id);
  };

  return (
    <motion.div className="containerProjects" id='project'
      initial={{ opacity: 0 }}
      whileInView={{ opacity: 1 }}
      transition={{ duration: 0.6 }}
      viewport={{ once: true, amount: 0.2 }}
    >
      <motion.h1 className="HeaderProject"
        initial={{ y: -30, opacity: 0 }}
        whileInView={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.7 }}
        viewport={{ once: true, amount: 0.2 }}
      >
        My projects
      </motion.h1>

      <div className='twoBtn'>
        <motion.button
          className={`openBtnProject ${activeView === 'projects' ? 'active' : ''}`}
          onClick={() => setView('projects')}
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
        >
          Projects
        </motion.button>
        <motion.button
          className={`openBtnProject ${activeView === 'tech' ? 'active' : ''}`}
          onClick={() => setView('tech')}
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
        >
          Tech stack
        </motion.button>
      </div>

      {activeView === 'projects' && !selectedProject && (
        <motion.div 
          className='contentModal' 
          onClick={(e) => e.stopPropagation()}
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.5 }}
        >
          {MassiveModal.map((element, index) => (
            <motion.div 
              key={element.id} 
              className='CardStyle'
              initial={{ opacity: 0, y: 25 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: index * 0.2 }}
              viewport={{ once: true, amount: 0.2 }}
              whileHover={{ scale: 1.05 }}
            >
              <img src={element.img} alt={element.name} />
              <p>{element.name}</p>
              <motion.button 
                onClick={() => openDetails(element)}
                whileHover={{ scale: 1.1 }}
                whileTap={{ scale: 0.95 }}
              >
                Detailed
              </motion.button>
            </motion.div>
          ))}
        </motion.div>
      )}

      {activeView === 'tech' && (
        <motion.div 
          className='contentModal techGrid' 
          onClick={(e) => e.stopPropagation()}
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.5 }}
        >
          {techStackData.map((item, index) => {
            const IconComponent = item.icon;
            return (
              <motion.div 
                key={item.id} 
                className='techCard'
                initial={{ opacity: 0, y: 25 }}
                whileInView={{ opacity: 1, y: 0}}
                transition={{ duration: 0.5, delay: index * 0.2 }}
                viewport={{ once: true, amount: 0.1 }}
              
              >
                <IconComponent style={{ color: item.color, fontSize: '3rem' }} />
                <p>{item.name}</p>
              </motion.div>
            );
          })}
        </motion.div>
      )}

      {selectedProject && (
        <div className='overlay' onClick={closeDetails}>
          <motion.div 
            className='contentModal detailsModal' 
            onClick={(e) => e.stopPropagation()}
            initial={{ scale: 0.8, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            transition={{ duration: 0.3 }}
          >
            <button className='closeBtn' onClick={closeDetails}>×</button>
            <img src={selectedProject.img} alt={selectedProject.name} />
            <h3>{selectedProject.name}</h3>
            <p>{getProjectDetails(selectedProject)?.name}</p>
          </motion.div>
        </div>
      )}
    </motion.div>
  );
}