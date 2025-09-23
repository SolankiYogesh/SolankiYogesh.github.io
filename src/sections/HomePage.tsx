import {motion} from 'framer-motion'
import {ArrowRight, ChevronDown} from 'lucide-react'
import {lazy, Suspense, useEffect, useState} from 'react'

import {Button} from '../components'
import getExperience from '../helpers/getExperience'
import isMinimal from '../helpers/isMinimal'

const ThreeDModel = isMinimal
  ? () => null
  : lazy(() => import('../components/ThreeDModel').then((mod) => ({default: mod.default})))

type HomeProps = {
  onConnectClick: (e: React.MouseEvent<HTMLAnchorElement, MouseEvent>) => void
}

const Data = {
  greeting: "Hi, I'm",
  name: 'Yogesh Solanki',
  typingTexts: ['Crafting seamless mobile and web experiences'],
  description: `With over ${getExperience()}+ years of hands-on experience in React, React Native, and TypeScript, I specialize in building user-focused applications that feel fast, intuitive, and engaging. I'm constantly exploring modern front-end and mobile technologies, driven by a deep curiosity and love for clean, scalable design`,
  scrollIndicatorText: 'Scroll to explore'
}

const HomePage = ({onConnectClick}: HomeProps) => {
  const [text, setText] = useState('')
  const [index, setIndex] = useState(0)
  const [currentPhrase, setCurrentPhrase] = useState(0)

  useEffect(() => {
    if (isMinimal) {
      return
    }

    if (index < Data.typingTexts[currentPhrase].length) {
      const timeout = setTimeout(() => {
        setText((prev) => prev + Data.typingTexts[currentPhrase][index])
        setIndex(index + 1)
      }, 100)
      return () => clearTimeout(timeout)
    } else {
      const timeout = setTimeout(() => {
        setIndex(0)
        setText('')
        setCurrentPhrase((prev) => (prev + 1) % Data.typingTexts.length)
      }, 2000)
      return () => clearTimeout(timeout)
    }
  }, [index, currentPhrase])

  const containerVariants = {
    hidden: {opacity: 0},
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.15
      }
    }
  }

  const itemVariants = {
    hidden: {opacity: 0, y: 20},
    visible: {
      opacity: 1,
      y: 0,
      transition: {duration: 0.7, ease: [0.22, 1, 0.36, 1]}
    }
  }

  return (
    <section
      id="home"
      className="min-h-screen w-full flex items-center relative pt-24 md:pt-24 lg:pt-16 pb-16 md:pb-12 overflow-hidden"
    >
      <div className="absolute inset-0 overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-b from-slate-900 via-slate-900 to-slate-800" />

        <div
          className="absolute inset-0 opacity-20"
          style={{
            backgroundImage: `radial-gradient(circle at center, rgba(59, 130, 246, 0.1) 0%, transparent 8%)`,
            backgroundSize: '40px 40px'
          }}
        />

        <motion.div
          className="absolute top-1/3 left-0 w-64 h-64 bg-blue-500/10 rounded-full blur-3xl opacity-40"
          animate={{
            x: [0, 10, 0],
            y: [0, -15, 0]
          }}
          transition={{
            duration: 20,
            repeat: Infinity,
            ease: 'easeInOut'
          }}
        />

        <motion.div
          className="absolute bottom-1/4 right-0 w-64 h-64 bg-purple-500/10 rounded-full blur-3xl opacity-40"
          animate={{
            x: [0, -10, 0],
            y: [0, 15, 0]
          }}
          transition={{
            duration: 15,
            repeat: Infinity,
            ease: 'easeInOut'
          }}
        />
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full z-10 flex items-center h-full">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-4 items-center w-full">
          <motion.div
            className="lg:col-span-7 text-center lg:text-left"
            variants={containerVariants}
            initial="hidden"
            animate="visible"
          >
            <motion.h1
              className="text-5xl md:text-6xl lg:text-7xl font-bold tracking-tight mb-4 leading-tight"
              variants={itemVariants}
            >
              <span className="text-white">{Data.greeting} </span>
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-400 to-purple-500">
                {Data.name}
              </span>
            </motion.h1>

            <motion.div variants={itemVariants} className="h-12 mb-8 overflow-hidden">
              <div className="relative h-full flex items-center justify-center lg:justify-start">
                {isMinimal ? (
                  <span className="text-xl sm:text-2xl text-slate-300 flex justify-center flex-wrap">
                    <span className="mr-2">I'm passionate about</span>
                    <span className="text-transparent bg-clip-text  bg-gradient-to-r from-blue-400 to-purple-500">
                      {Data.typingTexts[0]}
                    </span>
                  </span>
                ) : (
                  <span className="text-xl text-[19px] text-slate-300 flex flex-wrap">
                    <span className="mr-2">I'm passionate about</span>
                    <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-400 to-purple-500">
                      {text}
                    </span>
                    <span className="animate-blink ml-1 h-6 w-0.5 bg-blue-400 self-center"></span>
                  </span>
                )}
              </div>
            </motion.div>

            <motion.p
              variants={itemVariants}
              className="text-lg text-slate-300 max-w-2xl mx-auto lg:mx-0 mb-8"
            >
              {Data.description}
            </motion.p>

            <motion.div
              variants={itemVariants}
              className="flex flex-col sm:flex-row gap-4 justify-center lg:justify-start mb-6"
            >
              <Button
                href="https://github.com/SolankiYogesh/SolankiYogesh/raw/main/resume.pdf"
                label="Download Resume"
                icon={
                  <svg
                    xmlns="http://www.w3.org/2000/svg"
                    className="h-5 w-5"
                    fill="none"
                    viewBox="0 0 24 24"
                    stroke="currentColor"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={2}
                      d="M7 16a4 4 0 01-.88-7.903A5 5 0 1115.9 6L16 6a5 5 0 011 9.9M9 19l3 3m0 0l3-3m-3 3V10"
                    />
                  </svg>
                }
                variant="primary"
                iconType="default"
              />

              <Button
                href="#connect"
                label="Connect With Me"
                icon={<ArrowRight size={18} />}
                variant="outline"
                onClick={onConnectClick}
                iconType="arrow"
              />
            </motion.div>
          </motion.div>

          {!isMinimal && (
            <motion.div
              className="lg:col-span-5 h-[280px] sm:h-[320px] md:h-[340px] lg:h-[350px] relative mt-2 sm:mt-0 mb-16 sm:mb-16"
              initial={{opacity: 0}}
              animate={{opacity: 1}}
              transition={{duration: 0.7, delay: 0.3}}
            >
              <Suspense fallback={null}>
                <ThreeDModel />
              </Suspense>

              <div className="absolute -bottom-12 left-1/2 transform -translate-x-1/2 w-48 h-12 bg-gradient-to-t from-slate-900 to-transparent blur-lg"></div>
            </motion.div>
          )}
        </div>
      </div>

      <motion.div
        className="absolute bottom-4 md:bottom-8 left-1/2 transform -translate-x-1/2 flex flex-col items-center z-20"
        initial={{opacity: 0}}
        animate={{opacity: 1}}
        transition={{delay: 1.5}}
      >
        <span className="text-slate-400 text-sm mb-2">{Data.scrollIndicatorText}</span>
        <motion.div
          animate={{y: [0, 8, 0]}}
          transition={{duration: 1.5, repeat: Infinity}}
          className="relative"
        >
          <div className="absolute inset-0 bg-gradient-to-r from-blue-400 to-purple-500 rounded-full blur-sm opacity-50"></div>
          <ChevronDown className="text-blue-400 relative z-10" size={24} />
        </motion.div>
      </motion.div>
    </section>
  )
}

export default HomePage
