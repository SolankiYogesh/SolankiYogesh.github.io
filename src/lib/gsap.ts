/**
 * Central GSAP registration file.
 * Import this ONCE (in main.tsx) before any component uses GSAP.
 */
import {useGSAP} from '@gsap/react'
import gsap from 'gsap'
import {ScrollTrigger} from 'gsap/ScrollTrigger'
import {TextPlugin} from 'gsap/TextPlugin'

gsap.registerPlugin(ScrollTrigger, TextPlugin, useGSAP)

export {gsap, ScrollTrigger, TextPlugin}
export default gsap
