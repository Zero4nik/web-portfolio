import './Hero.css'
import { motion } from 'framer-motion'
import avatar from '../assets/avatar1.jpg'
import { useState, useEffect } from 'react'
import { FaInstagram, FaTelegram, FaGithub, FaTiktok } from 'react-icons/fa';
export function Hero(){




const [text, setText] = useState('')
  const [isDeleting, setIsDeleting] = useState(false)
  const fullText = "frontend developer"

  useEffect(() => {
    const timer = setTimeout(() => {
      if (!isDeleting) {
        if (text.length < fullText.length) {
          setText(fullText.slice(0, text.length + 1))
        } else {
          setTimeout(() => setIsDeleting(true), 2000)
        }
      } else {
        if (text.length > 0) {
          setText(text.slice(0, -1))
        } else {
          setIsDeleting(false)
        }
      }
    }, isDeleting ? 50 : 100)

    return () => clearTimeout(timer)
  }, [text, isDeleting, fullText])

    return(
        <motion.div className='ContainerMainInfo' id='hero'
        initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 1.3 }}>
            <motion.div className='infoText'
            initial={{x:-50, opacity:0}}
            animate={{x:0,opacity:1}}
            transition={{duration:0.6,delay:0.2}}>
                <p className='infoName'>Hi , i'm <span className='spanName'>Timur</span></p>
                 <p className='workName'>
          {text}
          <motion.span
            animate={{ opacity: [0, 1, 0] }}
            transition={{ duration: 1, repeat: Infinity }}
          >
            |
          </motion.span>
        </p>
        
        <p className='mainInfo'>I am a web developer...</p>            
                <p className='mainInfo'>I am a web developer with sufficient experience. Especially in the website interface. I can create a simple website like this. I also develop the client side of web applications and actively learn the basic server side technologies with the goal of becoming a fullstack developer.</p>
                <div className='socialNetworks'>
            </div>
            <div className='MyContact'>
                <motion.a rel="noopener noreferrer" target="_blank" href="https://t.me/Msmink9191"
                whileHover={{ 
                scale: 1.1,
                rotate: -11,
                boxShadow: "0 0 20px #00c8dd" 
                }}
                transition={{ type: "spring", stiffness: 400 }}><FaTelegram/></motion.a>
                <motion.a rel="noopener noreferrer" target="_blank" href="https://www.instagram.com/msminkyyyy?igsh=MTQ2NGVreWNrdGlvdw=="
                whileHover={{ 
                scale: 1.1,
                rotate: 11,
                boxShadow: "0 0 20px #00c8dd" 
                }}
                transition={{ type: "spring", stiffness: 400 }}><FaInstagram/></motion.a>
                <motion.a rel="noopener noreferrer" target="_blank" href="https://github.com/Zero4nik"
                whileHover={{ 
                scale: 1.1,
                rotate: -11,
                boxShadow: "0 0 20px #00c8dd" 
                }}
                transition={{ type: "spring", stiffness: 400 }}><FaGithub/></motion.a>
                <motion.a rel="noopener noreferrer" target="_blank" href="https://www.tiktok.com/@12333bytterfly?_r=1&_t=ZS-93nuJEeJWRZ"
                whileHover={{ 
                scale: 1.1,
                rotate: 11,
                boxShadow: "0 0 20px #00c8dd" 
                }}
                transition={{ type: "spring", stiffness: 400 }}><FaTiktok/></motion.a>
            </div>
            
            <motion.button className='ContactMeBtn'
            onClick={() => {
            const element = document.getElementById('contact')
            if (element) {
            element.scrollIntoView({ behavior: 'smooth' })
            }
        }}
            >Contact me</motion.button>
            </motion.div>
            <motion.img className='AvatarInfo' src={avatar} alt=""
            initial={{x:50,opacity:0}}
            animate={{x:0,opacity:1,rotate:[0, 5, -5, 5, 0]}}
            transition={{duration:0.6,delay:0.2, rotate: {duration:8,repeat:Infinity,ease:'ease'}}}
            />
            
        </motion.div>
    )
}

