import { motion } from 'framer-motion'
import { useInView } from 'react-intersection-observer'
import { HiOutlineLightningBolt, HiOutlineAcademicCap, HiOutlineTerminal } from 'react-icons/hi'
import { 
  SiReact, SiJavascript, SiTypescript, SiHtml5, SiCss, SiSpringboot, SiTailwindcss,
  SiHibernate, SiMongodb, SiPostgresql, SiMysql, SiH2Database, SiSpringsecurity,
  SiJsonwebtokens, SiJunit5, SiJest, SiDocker, SiGit, SiGithub, SiPostman, SiSwagger,
  SiLinux, SiKalilinux, SiSplunk
} from 'react-icons/si'
import { VscVscode } from 'react-icons/vsc'
import { 
  FaJava, FaShieldAlt, FaProjectDiagram, FaServer, FaCogs, FaDatabase,
  FaNetworkWired, FaLock, FaCube, FaLaptop, FaTerminal, FaCode, FaAws,
  FaCodeBranch, FaCloud, FaWindows, FaLightbulb, FaComments, FaUsers, FaClock
} from 'react-icons/fa'

const coreStrengths = [
  { 
    name: 'Frontend Development', 
    icon: <SiReact className="text-3xl text-neon-blue group-hover:scale-110 transition-transform" />, 
    desc: 'Building responsive, accessible, and high-performance UI using React, Tailwind CSS, and Framer Motion.', 
    context: 'Showcased in FitTrack & WealthBridge' 
  },
  { 
    name: 'Cybersecurity Tools', 
    icon: <FaShieldAlt className="text-3xl text-neon-purple group-hover:scale-110 transition-transform" />, 
    desc: 'Network analysis, packet inspecting, and implementing secure communication protocols.', 
    context: 'Simulated in CyberSuite Ultimate' 
  },
  { 
    name: 'Problem Solving (DSA)', 
    icon: <FaProjectDiagram className="text-3xl text-emerald-400 group-hover:scale-110 transition-transform" />, 
    desc: 'Designing optimized algorithms and robust data structures for scalable backend processes.', 
    context: 'Applied across all core projects' 
  },
]

const technicalSkills = [
  { category: 'Programming Languages', name: 'Java', icon: FaJava, iconColor: 'text-red-500', level: 'Advanced' },
  { category: 'Programming Languages', name: 'JavaScript', icon: SiJavascript, iconColor: 'text-yellow-400', level: 'Intermediate' },
  { category: 'Programming Languages', name: 'TypeScript', icon: SiTypescript, iconColor: 'text-blue-500', level: 'Intermediate' },

  { category: 'Frontend Development', name: 'HTML5', icon: SiHtml5, iconColor: 'text-orange-500', level: 'Advanced' },
  { category: 'Frontend Development', name: 'CSS3', icon: SiCss, iconColor: 'text-blue-500', level: 'Advanced' },
  { category: 'Frontend Development', name: 'React.js', icon: SiReact, iconColor: 'text-blue-400', level: 'Advanced' },
  { category: 'Frontend Development', name: 'Tailwind CSS', icon: SiTailwindcss, iconColor: 'text-cyan-400', level: 'Advanced' },
  { category: 'Frontend Development', name: 'API Integration', icon: FaCodeBranch, iconColor: 'text-slate-300', level: 'Advanced' },

  { category: 'Backend Development', name: 'Spring Boot', icon: SiSpringboot, iconColor: 'text-green-500', level: 'Advanced' },
  { category: 'Backend Development', name: 'REST APIs', icon: FaServer, iconColor: 'text-slate-400', level: 'Advanced' },
  { category: 'Backend Development', name: 'Hibernate/JPA', icon: SiHibernate, iconColor: 'text-amber-600', level: 'Intermediate' },
  { category: 'Backend Development', name: 'Spring Security', icon: SiSpringsecurity, iconColor: 'text-green-500', level: 'Intermediate' },
  { category: 'Backend Development', name: 'JWT Authentication', icon: SiJsonwebtokens, iconColor: 'text-pink-500', level: 'Intermediate' },

  { category: 'Databases', name: 'MySQL', icon: SiMysql, iconColor: 'text-blue-500', level: 'Intermediate' },
  { category: 'Databases', name: 'MongoDB', icon: SiMongodb, iconColor: 'text-green-400', level: 'Intermediate' },
  { category: 'Databases', name: 'PostgreSQL', icon: SiPostgresql, iconColor: 'text-blue-400', level: 'Intermediate' },
  { category: 'Databases', name: 'H2 Database', icon: SiH2Database, iconColor: 'text-blue-400', level: 'Intermediate' },

  { category: 'Software Testing', name: 'JUnit 5', icon: SiJunit5, iconColor: 'text-green-500', level: 'Intermediate' },
  { category: 'Software Testing', name: 'Mockito', icon: FaCode, iconColor: 'text-emerald-400', level: 'Beginner' },
  { category: 'Software Testing', name: 'Jest', icon: SiJest, iconColor: 'text-rose-500', level: 'Beginner' },
  { category: 'Software Testing', name: 'Spring Boot Test', icon: SiSpringboot, iconColor: 'text-green-500', level: 'Intermediate' },

  { category: 'Cloud & DevOps', name: 'Docker', icon: SiDocker, iconColor: 'text-blue-400', level: 'Intermediate' },
  { category: 'Cloud & DevOps', name: 'AWS EC2', icon: FaAws, iconColor: 'text-orange-400', level: 'Beginner' },
  { category: 'Cloud & DevOps', name: 'AWS S3', icon: FaAws, iconColor: 'text-orange-400', level: 'Beginner' },

  { category: 'Developer Tools & Platforms', name: 'Git', icon: SiGit, iconColor: 'text-orange-600', level: 'Advanced' },
  { category: 'Developer Tools & Platforms', name: 'GitHub', icon: SiGithub, iconColor: 'text-slate-200', level: 'Advanced' },
  { category: 'Developer Tools & Platforms', name: 'VS Code', icon: VscVscode, iconColor: 'text-blue-400', level: 'Advanced' },
  { category: 'Developer Tools & Platforms', name: 'Postman', icon: SiPostman, iconColor: 'text-orange-500', level: 'Advanced' },
  { category: 'Developer Tools & Platforms', name: 'Swagger/OpenAPI', icon: SiSwagger, iconColor: 'text-green-500', level: 'Intermediate' },

  { category: 'Computer Science Fundamentals', name: 'Data Structures & Algorithms', icon: FaProjectDiagram, iconColor: 'text-emerald-400', level: 'Intermediate' },
  { category: 'Computer Science Fundamentals', name: 'Object-Oriented Programming', icon: FaCube, iconColor: 'text-indigo-400', level: 'Advanced' },
  { category: 'Computer Science Fundamentals', name: 'Database Management Systems', icon: FaDatabase, iconColor: 'text-blue-400', level: 'Intermediate' },
  { category: 'Computer Science Fundamentals', name: 'Operating Systems', icon: FaLaptop, iconColor: 'text-slate-300', level: 'Intermediate' },
  { category: 'Computer Science Fundamentals', name: 'Computer Networks', icon: FaNetworkWired, iconColor: 'text-cyan-400', level: 'Intermediate' },
  { category: 'Computer Science Fundamentals', name: 'System Design', icon: FaCogs, iconColor: 'text-purple-400', level: 'Intermediate' },

  { category: 'Systems & Environments', name: 'Windows', icon: FaWindows, iconColor: 'text-blue-400', level: 'Advanced' },
  { category: 'Systems & Environments', name: 'Linux', icon: SiLinux, iconColor: 'text-slate-300', level: 'Intermediate' },
  { category: 'Systems & Environments', name: 'Kali Linux', icon: SiKalilinux, iconColor: 'text-blue-400', level: 'Intermediate' },
  { category: 'Systems & Environments', name: 'Command Line Interface', icon: FaTerminal, iconColor: 'text-slate-300', level: 'Intermediate' },

  { category: 'Professional Skills', name: 'Problem Solving', icon: FaLightbulb, iconColor: 'text-yellow-400', level: 'Advanced' },
  { category: 'Professional Skills', name: 'Communication', icon: FaComments, iconColor: 'text-sky-400', level: 'Intermediate' },
  { category: 'Professional Skills', name: 'Teamwork', icon: FaUsers, iconColor: 'text-emerald-400', level: 'Advanced' },
  { category: 'Professional Skills', name: 'Time Management', icon: FaClock, iconColor: 'text-purple-400', level: 'Intermediate' },
  { category: 'Professional Skills', name: 'Adaptability', icon: FaCloud, iconColor: 'text-cyan-400', level: 'Advanced' },
]

const technicalSkillCategories = technicalSkills.reduce((categories, skill) => {
  const category = categories.find((item) => item.name === skill.category)

  if (category) {
    category.skills.push(skill)
  } else {
    categories.push({ name: skill.category, skills: [skill] })
  }

  return categories
}, [])

function SkillCard({ skill, index, inView }) {
  const Icon = skill.icon

  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.9 }}
      animate={inView ? { opacity: 1, scale: 1 } : {}}
      transition={{ duration: 0.4, delay: 0.1 + (index % 4) * 0.05 }}
      className="h-full"
    >
      <div data-depth className="depth-card skill-depth relative group p-5 min-h-[96px] h-full flex items-center gap-4 cursor-default">
      <div className={`depth-icon text-3xl flex-none group-hover:scale-110 transition-transform duration-300 drop-shadow-lg ${skill.iconColor}`}>
        <Icon />
      </div>
      <div className="min-w-0">
        <h4 className="text-white font-medium text-sm sm:text-base leading-snug break-words">{skill.name}</h4>
        <p className="text-xs text-slate-400 font-mono mt-0.5">{skill.level}</p>
      </div>

      <div className="absolute -top-12 left-1/2 -translate-x-1/2 w-max max-w-[200px] text-center px-3 py-2 bg-dark-600 text-slate-200 text-xs rounded-lg opacity-0 group-hover:opacity-100 transition-opacity pointer-events-none z-50 shadow-xl border border-white/10 hidden sm:block">
        {skill.category}
        <div className="absolute -bottom-1 left-1/2 -translate-x-1/2 w-2 h-2 bg-dark-600 rotate-45 border-r border-b border-white/10" />
      </div>
      </div>
    </motion.div>
  )
}

const currentlyLearning = [
  { name: 'Advanced React & Next.js', icon: <SiReact className="text-blue-400" />, desc: 'Context API, performance optimization & scalable frontend architecture' },
  { name: 'Ethical Hacking & Pentesting', icon: <FaShieldAlt className="text-purple-400" />, desc: 'OWASP, Burp Suite, vulnerability assessment & security testing' },
  { name: 'Cloud & DevOps', icon: <FaCogs className="text-slate-300" />, desc: 'AWS, Docker, CI/CD pipelines & deployment fundamentals' },
  { name: 'Blue Team & SIEM', icon: <SiSplunk className="text-emerald-500" />, desc: 'Splunk, log analysis, threat hunting & incident response basics' },
  { name: 'Linux & Active Directory Security', icon: <SiLinux className="text-yellow-500" />, desc: 'Privilege escalation, authentication & system security concepts' },
]

export default function Skills() {
  const { ref, inView } = useInView({ triggerOnce: true, threshold: 0.05 })

  return (
    <section id="skills" className="relative py-24 md:py-32 z-10">
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute top-0 left-0 w-full h-px bg-gradient-to-r from-transparent via-neon-blue/20 to-transparent" />
        <div className="absolute bottom-0 left-0 w-full h-px bg-gradient-to-r from-transparent via-neon-purple/20 to-transparent" />
      </div>

      <div className="max-w-7xl mx-auto px-6 relative z-10" ref={ref}>
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.7 }}
          className="mb-16"
        >
          <h2 className="section-title">
            Technical <span className="gradient-text">Proficiency</span>
          </h2>
          <p className="section-subtitle">
            A comprehensive overview of my technical arsenal and functional expertise
          </p>
        </motion.div>

        {/* Core Strengths */}
        <div className="mb-20">
          <div className="flex items-center gap-3 mb-8">
            <HiOutlineLightningBolt className="text-2xl text-neon-blue" />
            <h3 className="text-2xl font-display font-bold text-white">Core Strengths</h3>
          </div>
          <div className="grid md:grid-cols-3 gap-6">
            {coreStrengths.map((strength, index) => (
              <motion.div
                key={strength.name}
                initial={{ opacity: 0, y: 30 }}
                animate={inView ? { opacity: 1, y: 0 } : {}}
                transition={{ duration: 0.5, delay: index * 0.15 }}
                className="glass-card p-8 group hover:border-neon-blue/30 transition-all flex flex-col h-full"
              >
                <div className="mb-6">{strength.icon}</div>
                <h4 className="text-xl font-bold text-white mb-3 group-hover:text-neon-blue transition-colors">{strength.name}</h4>
                <p className="text-slate-400 text-sm leading-relaxed mb-6 flex-1">{strength.desc}</p>
                <div className="text-xs font-semibold uppercase tracking-wider text-neon-purple mt-auto bg-neon-purple/5 px-3 py-2 rounded-lg border border-neon-purple/10 inline-block w-max">
                  {strength.context}
                </div>
              </motion.div>
            ))}
          </div>
        </div>

        {/* Technical Arsenal */}
        <div className="mb-20">
          <div className="flex items-center gap-3 mb-8">
            <HiOutlineTerminal className="text-2xl text-neon-purple" />
            <h3 className="text-2xl font-display font-bold text-white">Technical Skills</h3>
          </div>

          <div className="space-y-12">
            {technicalSkillCategories.map((category, categoryIndex) => (
              <div key={category.name}>
                <h4 className="text-lg font-semibold text-slate-300 mb-6 flex items-center gap-2">
                  <span className="w-1.5 h-1.5 rounded-full bg-neon-blue" />
                  {category.name}
                </h4>
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 auto-rows-fr">
                  {category.skills.map((skill, skillIndex) => (
                    <SkillCard
                      key={skill.name}
                      skill={skill}
                      index={categoryIndex * 4 + skillIndex}
                      inView={inView}
                    />
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Currently Learning */}
        <div>
          <div className="flex items-center gap-3 mb-8">
            <HiOutlineAcademicCap className="text-2xl text-emerald-400" />
            <h3 className="text-2xl font-display font-bold text-white">Currently Learning</h3>
          </div>
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {currentlyLearning.map((item, index) => (
              <motion.div
                key={item.name}
                initial={{ opacity: 0, x: -20 }}
                animate={inView ? { opacity: 1, x: 0 } : {}}
                transition={{ duration: 0.5, delay: 0.4 + index * 0.1 }}
                className="glass-card px-6 py-5 flex items-start gap-4 hover:border-emerald-400/30 transition-all border-dashed border-white/10 hover:bg-emerald-400/5 group"
              >
                <div className="text-2xl mt-1 opacity-70 group-hover:opacity-100 group-hover:scale-110 transition-all">{item.icon}</div>
                <div>
                  <h4 className="text-white font-medium text-base mb-1">{item.name}</h4>
                  <p className="text-slate-400 text-sm leading-relaxed">{item.desc}</p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>

      </div>
    </section>
  )
}
