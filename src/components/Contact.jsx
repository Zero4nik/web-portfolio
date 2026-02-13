import { FaInstagram, FaTelegram,  FaTiktok } from 'react-icons/fa';
import { motion } from 'framer-motion'
import './Contact.css'
import { useState } from 'react';
export function Contact(){

    const[formInfo,setFormInfo] = useState({
        name:'',
        email:'',
        textarea:''
    })
    const[validateError,setValidateError] = useState({})

            const handleChange = function(event){
                const fieldName = event.target.name
                const newValue = event.target.value

                const updateForm= {
                    ...formInfo,
                    [fieldName]:newValue
                }
                const updatedError ={...validateError}
                delete updatedError[fieldName]


                setValidateError(updatedError)
                setFormInfo(updateForm)

            }
            const handleSubmit = function(event){
                event.preventDefault()

                const errors = {}

                if (!formInfo.name.trim()) {
        errors.name = 'name required'
        } else if (formInfo.name.length < 2) {
        errors.name = 'At least 2 characters'
        }
        if (!formInfo.email.trim()) {
        errors.email = 'Email required'
        } else if (formInfo.email.includes(!'@')) {
        errors.email = 'Incorrect email'
        }
        if (!formInfo.textarea.trim()) {
        errors.textarea = 'info required'
        } else if (formInfo.textarea.length < 10) {
        errors.textarea = 'At least 10 characters'
        }

        if (Object.keys(errors).length > 0){
            setValidateError(errors)
            return
        }
        alert("Успешно")
        setFormInfo({
        name:'',
        email:'',
        textarea:''
        })
        setValidateError({})
                
            }

    return(
        <motion.div className="ContactContainer" id='contact'
        initial={{opacity:0}}
        whileInView={{opacity:1}}
        transition={{duration:0.6}}
        viewport={{once:true,amount:0.2}}>
              <motion.header className='ContactHeader'
                initial={{y:-30, opacity:0}}
                whileInView={{y:0,opacity:1}}
                transition={{duration:0.6}}
                viewport={{once:true,amount:0.2}}>Contact </motion.header>  
                <div className="panelContact">  
                    <header>Write me</header>
                    <form action="#" onSubmit={handleSubmit}>
                    <input type="text" name='name' placeholder="Name" onChange={handleChange} value={formInfo.name}/>
                     {validateError.name && <p className="error">{validateError.name}</p>}
                    <input type="email" name='email' placeholder="Email" onChange={handleChange} value={formInfo.email}/>
                     {validateError.email && <p className="error">{validateError.email}</p>}
                    <textarea placeholder="details" name='textarea' onChange={handleChange} value={formInfo.textarea}></textarea>
                     {validateError.textarea && <p className="error">{validateError.textarea}</p>}
                    <div className="PanelContactMe">
                        <a rel="noopener noreferrer" target="_blank" href="https://t.me/Msmink9191"><FaTelegram/></a>
                        <a rel="noopener noreferrer" target="_blank" href="https://www.instagram.com/msminkyyyy?igsh=MTQ2NGVreWNrdGlvdw=="><FaInstagram/></a>
                        <a rel="noopener noreferrer" target="_blank" href="https://www.tiktok.com/@12333bytterfly?_r=1&_t=ZS-93nuJEeJWRZ"><FaTiktok/></a>
                    </div>
                    <motion.button
                    type='submit'
                    whileHover={{ scale: 1.05 }}
                    whileTap={{ scale: 0.95 }} >to send</motion.button>
                    </form>
                </div>
                
        </motion.div>
    )
}