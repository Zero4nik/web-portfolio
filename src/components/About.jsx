import './About.css'
import avatar from '../assets/avatar1.jpg'
import { motion } from 'framer-motion'

export function About() {
  return (
    <motion.div 
      className="AboutContainer" 
      id='about'
      initial={{ opacity: 0 }}
      whileInView={{ opacity: 1 }}
      transition={{ duration: 0.6 }}
      viewport={{ once: true, amount: 0.2 }}
    >
      <motion.h1 
        className='headerAbout'
        initial={{ y: -30, opacity: 0 }}
        whileInView={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.6 }}
        viewport={{ once: true, amount: 0.2 }}
      >
        About me
      </motion.h1>
      
      <div className="AboutMeInfo">
        <motion.div 
          className="img"
          initial={{ x: 30, opacity: 0 }}
          whileInView={{ x: 0, opacity: 1 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true, amount: 0.2 }}
        >
          <motion.img className='AboutAvatar' src={avatar} alt=""
          whileHover={{ 
                scale: 1.1,
                boxShadow: "0 0 20px #00c8dd" 
                }}
                transition={{ type: "spring", stiffness: 440 }} />
        </motion.div>
        
        <motion.div 
          className='AboutMyText'
          initial={{ x: -30, opacity: 0 }}
          whileInView={{ x: 0, opacity: 1 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true, amount: 0.2 }}
        >
          <motion.h1 
            className='AboutDeveloper'
            initial={{ y: -30, opacity: 0 }}
            whileInView={{ y: 0, opacity: 1 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true, amount: 0.2 }}
          >
            passionate developer
          </motion.h1>
          
          <div>
            <motion.p 
              className='TextAbout'
              initial={{ y: -30, opacity: 0 }}
              whileInView={{ y: 0, opacity: 1 }}
              transition={{ duration: 1.2 }}
              viewport={{ once: true, amount: 0.2 }}
            >
              I am studying information technology and I have a passion for more. 
              I am confidently learning programming languages such as HTML, CSS, JS, and React. 
              Additionally, I am becoming interested in backend development to fully become a full-stack developer.
            </motion.p>
          </div>
          
          <div className='AllAboutMySkills'>
            <motion.p 
              className='AboutMySkills'
              initial={{ y: 30, opacity: 0 }}
              whileInView={{ y: 0, opacity: 1 }}
              transition={{ duration: 0.6 }}
              viewport={{ once: true, amount: 0.2 }}
            >
              HTML
            </motion.p>
            <motion.p 
              className='AboutMySkills'
              initial={{ y: 30, opacity: 0 }}
              whileInView={{ y: 0, opacity: 1 }}
              transition={{ duration: 0.9 }}
              viewport={{ once: true, amount: 0.2 }}
            >
              CSS
            </motion.p>
            <motion.p 
              className='AboutMySkills'
              initial={{ y: 30, opacity: 0 }}
              whileInView={{ y: 0, opacity: 1 }}
              transition={{ duration: 1.1 }}
              viewport={{ once: true, amount: 0.2 }}
            >
              JS
            </motion.p>
            <motion.p 
              className='AboutMySkills'
              initial={{ y: 30, opacity: 0 }}
              whileInView={{ y: 0, opacity: 1 }}
              transition={{ duration: 1.3 }}
              viewport={{ once: true, amount: 0.2 }}
            >
              React
            </motion.p>
          </div>
        </motion.div>
      </div>
    </motion.div>
  )
}