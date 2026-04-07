import { motion } from 'framer-motion'
import { revealSoft } from './motion.js'

export default function Reveal({ as: Tag = motion.div, className = '', children, delay = 0 }) {
  const variant = {
    hidden: revealSoft.hidden,
    show: { ...revealSoft.show, transition: { ...revealSoft.show.transition, delay } },
  }

  return (
    <Tag
      className={className}
      variants={variant}
      initial="hidden"
      whileInView="show"
      viewport={{ once: true, amount: 0.22, margin: '0px 0px -10% 0px' }}
    >
      {children}
    </Tag>
  )
}

