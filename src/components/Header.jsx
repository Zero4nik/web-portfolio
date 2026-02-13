import './Header.css'
import { motion } from 'framer-motion'
import { useState } from 'react'
import { FaBars, FaTimes } from 'react-icons/fa'

const scrollToSection = (sectionId) => {
  const element = document.getElementById(sectionId)
  if(element) {
    element.scrollIntoView({ behavior: 'smooth' })
  }
}

export function Header() {
  const [menuOpen, setMenuOpen] = useState(false)

  const handleLinkClick = (sectionId) => {
    scrollToSection(sectionId)
    setMenuOpen(false)
  }

  return (
    <header className='containerHeader'>
      <div className='header-info'>
        <p className='PortfolioHeader'>Portfolio</p>
        
        <div className={`allLinkBtn ${menuOpen ? 'active' : ''}`}>
          <motion.button 
            className='linkBtn'
            onClick={() => handleLinkClick('hero')}
            whileHover={{ scale: 1.1, color: '#00c8dd' }}
            whileTap={{ scale: 0.95 }}
          >
            Home
          </motion.button>
          
          <motion.button 
            className='linkBtn'
            onClick={() => handleLinkClick('about')}
            whileHover={{ scale: 1.1, color: '#00c8dd' }}
            whileTap={{ scale: 0.95 }}
          >
            About
          </motion.button>
          
          <motion.button 
            className='linkBtn'
            onClick={() => handleLinkClick('project')}
            whileHover={{ scale: 1.1, color: '#00c8dd' }}
            whileTap={{ scale: 0.95 }}
          >
            Portfolio
          </motion.button>
          
          <motion.button 
            className='linkBtn'
            onClick={() => handleLinkClick('contact')}
            whileHover={{ scale: 1.1, color: '#00c8dd' }}
            whileTap={{ scale: 0.95 }}
          >
            Contact
          </motion.button>
        </div>

        <div className='burger-menu' onClick={() => setMenuOpen(!menuOpen)}>
          {menuOpen ? <FaTimes /> : <FaBars />}
        </div>
      </div>
    </header>
  )
}