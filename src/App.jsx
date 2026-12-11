
import { useMemo, useEffect, useRef, useState } from 'react'
import * as THREE from 'three'
import { Canvas } from '@react-three/fiber'
import { OrbitControls, Float, useGLTF } from '@react-three/drei'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import './App.css'

gsap.registerPlugin(ScrollTrigger)

// ==========================================
// 1. 3D TOOTH MODEL
// ==========================================

function Tooth() {
  const { scene } = useGLTF('/models/tooth.glb')

  const model = useMemo(() => {
    const cloned = scene.clone(true)

    const box = new THREE.Box3().setFromObject(cloned)
    const center = box.getCenter(new THREE.Vector3())
    const size = box.getSize(new THREE.Vector3())

    const maxDimension = Math.max(size.x, size.y, size.z)
    const scale = maxDimension > 0 ? 4.5 / maxDimension : 1

    cloned.position.set(-center.x, -center.y, -center.z)

    return { cloned, scale }
  }, [scene])

  return (
    <Float
      speed={1.2}
      rotationIntensity={0.08}
      floatIntensity={0.15}
    >
      <group scale={model.scale}>
        <primitive object={model.cloned} />
      </group>
    </Float>
  )
}

// ==========================================
// 2. THREE.JS SCENE
// ==========================================

function ToothScene() {
  return (
    <Canvas camera={{ position: [0, 0, 5], fov: 40 }}>
      <ambientLight intensity={1.5} />

      <directionalLight
        position={[4, 5, 5]}
        intensity={2}
      />

      <directionalLight
        position={[-4, -2, -3]}
        intensity={1}
      />

      <Tooth />

      <OrbitControls
        enableZoom
        enablePan={false}
        minDistance={2}
        maxDistance={9}
        autoRotate
        autoRotateSpeed={0.5}
      />
    </Canvas>
  )
}

useGLTF.preload('/models/tooth.glb')

// ==========================================
// 3. CHAPTER CONTENT
// ==========================================

const chapters = [
  {
    number: '01',
    title: 'THE OBJECT',
    chinese: '一颗牙齿',
    subtitle: 'A remarkable organ',
    description:
      '牙齿是人体中高度特化的器官。它不仅承担食物切割与研磨，也参与发音、面部形态维持以及口腔健康。',
    facts: [
      ['FUNCTION', '咀嚼、发音与维持面部形态'],
      ['LOCATION', '排列于上颌与下颌牙弓'],
      ['ANATOMY', '牙冠、牙颈与牙根'],
    ],
  },
  {
    number: '02',
    title: 'THE STRUCTURE',
    chinese: '精密的建筑结构',
    subtitle: 'Layers of living architecture',
    description:
      '牙齿由牙釉质、牙本质、牙骨质和牙髓等组织构成。不同组织在硬度、成分和功能上各不相同，共同维持牙体的完整性。',
    facts: [
      ['ENAMEL', '牙釉质：覆盖牙冠，是人体最坚硬的组织'],
      ['DENTIN', '牙本质：构成牙体主体，含有牙本质小管'],
      ['CEMENTUM', '牙骨质：覆盖牙根表面，为牙周膜纤维附着提供基础'],
    ],
  },
  {
    number: '03',
    title: 'THE PULP',
    chinese: '生命的核心',
    subtitle: 'The vital center',
    description:
      '牙髓位于牙髓腔内，由疏松结缔组织构成，包含血管、神经、成纤维细胞及其他细胞成分，参与牙齿营养、感觉和防御。',
    facts: [
      ['PULP CHAMBER', '髓室：位于牙冠内部'],
      ['ROOT CANAL', '根管：从髓室向牙根方向延伸'],
      ['APICAL FORAMEN', '根尖孔：神经血管进出牙髓的重要通道'],
    ],
  },
  {
    number: '04',
    title: 'THE MICROSCOPIC WORLD',
    chinese: '微观世界',
    subtitle: 'Beyond the visible',
    description:
      '当观察尺度不断缩小，牙齿呈现出更加精细的组织结构。釉柱、牙本质小管和成牙本质细胞共同构成复杂的微观世界。',
    facts: [
      ['ENAMEL RODS', '釉柱：牙釉质的基本结构单位'],
      ['DENTINAL TUBULES', '牙本质小管：贯穿牙本质的微细管道'],
      ['ODONTOBLASTS', '成牙本质细胞：参与牙本质形成'],
    ],
  },
  {
    number: '05',
    title: 'THE BREAKDOWN',
    chinese: '结构的改变',
    subtitle: 'When balance is disrupted',
    description:
      '龋病是以细菌为主的多种因素作用下，牙体硬组织发生的慢性进行性破坏性疾病。理解牙体组织，是理解龋病发生和发展的基础。',
    facts: [
      ['BIOFILM', '牙菌斑生物膜：微生物在牙面形成的群落'],
      ['DEMINERALIZATION', '脱矿：牙体硬组织矿物质净丢失'],
      ['REMINERALIZATION', '再矿化：矿物质重新沉积于早期病损'],
    ],
  },
  {
    number: '06',
    title: 'THE RECONSTRUCTION',
    chinese: '重建微笑',
    subtitle: 'Restoring form and function',
    description:
      '口腔医学不仅研究牙齿的结构和疾病，也致力于保护、恢复和重建牙齿的形态、功能与美学。',
    facts: [
      ['DIAGNOSIS', '精准诊断与风险评估'],
      ['TREATMENT', '根据病因与组织状态制定治疗方案'],
      ['RECONSTRUCTION', '恢复牙齿形态、功能与美观'],
    ],
  },
]

// ==========================================
// 4. ANATOMY EXPLORER DATA
// ==========================================

const anatomyParts = [
  {
    id: 'enamel',
    name: 'Enamel',
    chinese: '牙釉质',
    label: '01 / OUTER LAYER',
    color: '#e2c995',
    description:
      '牙釉质覆盖牙冠表面，是人体最坚硬的组织。其主要成分为高度矿化的羟基磷灰石晶体。成熟牙釉质不含细胞，因此没有真正的再生能力。',
    function: '保护牙冠，抵抗咀嚼过程中的机械磨损。',
  },
  {
    id: 'dentin',
    name: 'Dentin',
    chinese: '牙本质',
    label: '02 / MAIN BODY',
    color: '#d99c65',
    description:
      '牙本质构成牙体的大部分。其内部存在大量牙本质小管，含有组织液及成牙本质细胞突起，与牙髓在结构和功能上密切相关。',
    function: '构成牙体主体，支持牙釉质并传递外界刺激。',
  },
  {
    id: 'pulp',
    name: 'Dental Pulp',
    chinese: '牙髓',
    label: '03 / VITAL CORE',
    color: '#bd7065',
    description:
      '牙髓是位于牙髓腔内的疏松结缔组织，含有血管、神经、成纤维细胞和免疫相关细胞。',
    function: '参与营养、感觉、防御及牙本质形成。',
  },
  {
    id: 'cementum',
    name: 'Cementum',
    chinese: '牙骨质',
    label: '04 / ROOT COVERING',
    color: '#b8a18a',
    description:
      '牙骨质覆盖牙根表面，其结构与骨组织有一定相似性，但通常无血管。牙周膜的穿通纤维附着于牙骨质。',
    function: '为牙周膜纤维附着提供基础，参与牙根支持。',
  },
]

// ==========================================
// 5. ANATOMY ILLUSTRATION
// ==========================================

function AnatomyIllustration({ activePart }) {
  const activeColor =
    anatomyParts.find((part) => part.id === activePart)?.color

  return (
    <div className="anatomy-visual">
      <svg
        viewBox="0 0 440 500"
        role="img"
        aria-label="牙齿纵剖面结构示意图"
        width="100%"
        height="100%"
      >
        <defs>
          <linearGradient id="toothBase" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stopColor="#fffdf6" />
            <stop offset="100%" stopColor="#d9d0bd" />
          </linearGradient>

          <linearGradient id="dentinColor" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stopColor="#f2c48f" />
            <stop offset="100%" stopColor="#c88952" />
          </linearGradient>

          <linearGradient id="pulpColor" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#d9867b" />
            <stop offset="100%" stopColor="#a94f4d" />
          </linearGradient>

          <filter id="toothShadow" x="-30%" y="-20%" width="160%" height="160%">
            <feGaussianBlur stdDeviation="8" />
          </filter>
        </defs>

        {/* Background shadow */}
        <ellipse
          cx="220"
          cy="440"
          rx="100"
          ry="15"
          fill="#8e8067"
          opacity="0.15"
          filter="url(#toothShadow)"
        />

        {/* Simplified outer tooth silhouette */}
        <path
          d="M115 82
             C125 45 164 34 197 48
             C218 57 225 58 245 48
             C283 31 324 54 330 91
             C338 135 310 177 302 217
             C293 266 288 334 267 393
             C258 420 240 427 230 396
             L220 334
             C215 311 204 311 198 337
             L181 400
             C173 428 154 416 147 388
             C131 328 130 270 118 220
             C108 178 95 126 115 82Z"
          fill="url(#toothBase)"
          stroke="#a89b83"
          strokeWidth="3"
        />

        {/* Dentin */}
        <path
          d="M135 96
             C148 69 177 65 200 76
             C219 86 228 86 247 76
             C276 62 306 80 312 108
             C319 143 292 183 285 222
             C275 276 270 328 251 380
             C244 398 237 394 233 376
             L221 309
             C216 283 204 283 197 310
             L178 379
             C173 398 164 396 158 373
             C143 321 143 268 131 216
             C121 173 115 127 135 96Z"
          fill="url(#dentinColor)"
          stroke="#bd8a5d"
          strokeWidth="2"
          opacity={activePart === 'dentin' ? 1 : 0.9}
        />

        {/* Pulp chamber and root canals */}
        <path
          d="M177 119
             C192 101 207 104 220 116
             C235 103 252 101 266 119
             C277 135 266 161 256 181
             C246 205 245 240 237 272
             L224 333
             C220 351 215 352 211 333
             L196 272
             C188 240 188 207 178 181
             C169 157 163 135 177 119Z"
          fill="url(#pulpColor)"
          stroke="#994d49"
          strokeWidth="2"
          opacity={activePart === 'pulp' ? 1 : 0.9}
        />

        {/* Root canal details */}
        <path
          d="M205 190 C204 230 212 260 215 321"
          stroke="#f3c5ad"
          strokeWidth="3"
          fill="none"
          strokeLinecap="round"
        />

        <path
          d="M245 187 C239 228 229 268 220 321"
          stroke="#f3c5ad"
          strokeWidth="3"
          fill="none"
          strokeLinecap="round"
        />

        {/* Enamel highlight */}
        <path
          d="M115 82
             C125 45 164 34 197 48
             C218 57 225 58 245 48
             C283 31 324 54 330 91
             C335 111 326 140 316 157
             C306 129 292 104 270 97
             C247 88 231 105 220 105
             C207 105 190 88 169 97
             C145 106 133 130 125 158
             C113 131 107 105 115 82Z"
          fill={activePart === 'enamel' ? '#f2d9a6' : '#e2c995'}
          stroke="#b89e6d"
          strokeWidth="2"
        />

        {/* Cementum on root surfaces */}
        <path
          d="M132 218
             C142 275 143 330 158 373
             C164 396 173 398 178 379
             L181 367
             C173 400 160 420 149 393
             C130 335 130 270 118 220Z"
          fill={activePart === 'cementum' ? '#a78b70' : '#c4ad91'}
          opacity="0.95"
        />

        <path
          d="M285 220
             C275 276 270 328 251 380
             C244 398 237 394 233 376
             L230 365
             C239 401 252 422 267 393
             C288 334 293 266 302 217Z"
          fill={activePart === 'cementum' ? '#a78b70' : '#c4ad91'}
          opacity="0.95"
        />

        {/* Pulp chamber highlight */}
        <path
          d="M184 130 C197 114 208 121 217 133"
          fill="none"
          stroke="#f5c5b3"
          strokeWidth="3"
          strokeLinecap="round"
        />

        {/* Structure labels */}
        <g
          fontFamily="DM Sans, sans-serif"
          fontSize="11"
          fill="#655e50"
        >
          <text x="20" y="95">ENAMEL</text>
          <path d="M80 91 L120 91" stroke="#a89b83" strokeWidth="1" />

          <text x="20" y="190">DENTIN</text>
          <path d="M72 186 L155 186" stroke="#a89b83" strokeWidth="1" />

          <text x="290" y="190">PULP</text>
          <path d="M272 186 L286 186" stroke="#a89b83" strokeWidth="1" />

          <text x="285" y="340">CEMENTUM</text>
          <path d="M265 335 L282 335" stroke="#a89b83" strokeWidth="1" />
        </g>

        {/* Active structure indicator */}
        <circle
          cx={
            activePart === 'enamel' ? 220 :
            activePart === 'dentin' ? 158 :
            activePart === 'pulp' ? 220 : 155
          }
          cy={
            activePart === 'enamel' ? 80 :
            activePart === 'dentin' ? 190 :
            activePart === 'pulp' ? 210 : 340
          }
          r="7"
          fill={activeColor}
          stroke="#fffdf6"
          strokeWidth="2"
        />
      </svg>

      <div className="illustration-caption">
        FIG 02 — LONGITUDINAL SECTION OF A HUMAN TOOTH
        <br />
        SCHEMATIC EDUCATIONAL ILLUSTRATION
      </div>
    </div>
  )
}

// ==========================================
// 6. ANATOMY EXPLORER
// ==========================================

function AnatomyExplorer() {
  const [activePart, setActivePart] = useState('enamel')

  const selectedPart = anatomyParts.find(
    (part) => part.id === activePart
  )

  return (
    <section className="anatomy-section" id="anatomy-explorer">
      <div className="anatomy-heading">
        <p className="eyebrow">INTERACTIVE ANATOMY / 02</p>

        <h2>
          Inside the
          <br />
          architecture.
        </h2>

        <p>
          从牙冠到牙根，从坚硬的外层到充满生命活动的内部，
          探索牙齿的组织构成。
        </p>
      </div>

      <div className="anatomy-layout">
        <AnatomyIllustration activePart={activePart} />

        <div className="anatomy-info">
          <p className="eyebrow">SELECT A STRUCTURE</p>

          <div className="anatomy-controls">
            {anatomyParts.map((part) => (
              <button
                key={part.id}
                type="button"
                className={`anatomy-part ${
                  activePart === part.id ? 'active' : ''
                }`}
                aria-pressed={activePart === part.id}
                onClick={() => setActivePart(part.id)}
              >
                {part.chinese}
              </button>
            ))}
          </div>

          <div className="anatomy-detail" aria-live="polite">
            <span className="detail-label">
              {selectedPart.label}
            </span>

            <h3>{selectedPart.name}</h3>

            <p>{selectedPart.description}</p>

            <div style={{ marginTop: '24px' }}>
              <span className="detail-label">PRIMARY FUNCTION</span>
              <p>{selectedPart.function}</p>
            </div>
          </div>

          <p style={{ fontSize: '10px', color: '#8d8069' }}>
            STRUCTURAL EXPLORATION · HUMAN DENTAL ANATOMY
          </p>
        </div>
      </div>
    </section>
  )
}

// ==========================================
// 7. CHAPTER COMPONENT
// ==========================================

function Chapter({ chapter, index, active }) {
  return (
    <section
      className={`chapter chapter-${index + 1} ${
        active ? 'is-active' : ''
      }`}
      id={`chapter-${chapter.number}`}
      data-chapter={chapter.number}
    >
      <div className="chapter-number">
        {chapter.number} / 06
      </div>

      <div className="chapter-content">
        <p className="eyebrow">{chapter.title}</p>

        <h2>{chapter.chinese}</h2>

        <p
          style={{
            color: '#b5a98f',
            fontFamily: 'Playfair Display, serif',
            fontStyle: 'italic',
            fontSize: '17px',
            marginBottom: '22px',
          }}
        >
          {chapter.subtitle}
        </p>

        <p className="chapter-description">
          {chapter.description}
        </p>

        <div className="fact-list">
          {chapter.facts.map((fact) => (
            <div className="fact" key={fact[0]}>
              <span>{fact[0]}</span>
              <p>{fact[1]}</p>
            </div>
          ))}
        </div>
      </div>

      <div className="chapter-index">
        {chapter.number}
      </div>
    </section>
  )
}

// ==========================================
// 8. MAIN APPLICATION
// ==========================================

function App() {
  const mainRef = useRef(null)
  const [activeChapter, setActiveChapter] = useState('01')

  // ========================================
  // GSAP SCROLL ANIMATIONS
  // ========================================

  useEffect(() => {
    const ctx = gsap.context(() => {
      const reduceMotion = window.matchMedia(
        '(prefers-reduced-motion: reduce)'
      ).matches

      if (reduceMotion) return

      // Hero entrance
      const heroTimeline = gsap.timeline({
        defaults: {
          ease: 'power3.out',
        },
      })

      heroTimeline
        .from('.hero .eyebrow', {
          y: 18,
          opacity: 0,
          duration: 0.7,
        })
        .from(
          '.hero-title .title-line',
          {
            y: 85,
            opacity: 0,
            duration: 1.1,
            stagger: 0.18,
          },
          '-=0.25'
        )
        .from(
          '.hero .subtitle, .hero .hint',
          {
            y: 25,
            opacity: 0,
            duration: 0.8,
            stagger: 0.15,
          },
          '-=0.45'
        )
        .from(
          '.hero .explore-link',
          {
            y: 15,
            opacity: 0,
            duration: 0.7,
          },
          '-=0.4'
        )
        .from(
          '.model-caption, .model-index',
          {
            opacity: 0,
            duration: 1,
            stagger: 0.2,
          },
          '-=0.8'
        )
        .from(
          '.scroll-indicator',
          {
            opacity: 0,
            y: 15,
            duration: 0.8,
          },
          '-=0.5'
        )

      // Global scroll progress
      gsap.to('.scroll-progress-bar', {
        scaleX: 1,
        ease: 'none',
        scrollTrigger: {
          trigger: document.documentElement,
          start: 'top top',
          end: 'bottom bottom',
          scrub: 0.25,
        },
      })

      // Tooth parallax
      gsap.to('.tooth-viewer', {
        y: 100,
        scale: 0.88,
        ease: 'none',
        scrollTrigger: {
          trigger: '.hero',
          start: 'top top',
          end: 'bottom top',
          scrub: 1,
        },
      })

      // Introduction reveal
      gsap.from('.intro-section h2', {
        y: 90,
        opacity: 0,
        duration: 1.2,
        ease: 'power3.out',
        scrollTrigger: {
          trigger: '.intro-section',
          start: 'top 75%',
          toggleActions: 'play none none reverse',
        },
      })

      gsap.from('.intro-text', {
        y: 35,
        opacity: 0,
        duration: 1,
        scrollTrigger: {
          trigger: '.intro-section',
          start: 'top 65%',
          toggleActions: 'play none none reverse',
        },
      })

      // Chapter index reveal
      gsap.from('.index-list a', {
        x: -40,
        opacity: 0,
        duration: 0.7,
        stagger: 0.12,
        ease: 'power2.out',
        scrollTrigger: {
          trigger: '.chapter-index-section',
          start: 'top 70%',
          toggleActions: 'play none none reverse',
        },
      })

      // Anatomy explorer reveal
      gsap.from('.anatomy-heading > *', {
        y: 45,
        opacity: 0,
        duration: 0.8,
        stagger: 0.12,
        ease: 'power3.out',
        scrollTrigger: {
          trigger: '.anatomy-section',
          start: 'top 75%',
          toggleActions: 'play none none reverse',
        },
      })

      gsap.from('.anatomy-visual', {
        x: -50,
        opacity: 0,
        duration: 1,
        ease: 'power3.out',
        scrollTrigger: {
          trigger: '.anatomy-layout',
          start: 'top 75%',
          toggleActions: 'play none none reverse',
        },
      })

      gsap.from('.anatomy-info', {
        x: 50,
        opacity: 0,
        duration: 1,
        ease: 'power3.out',
        scrollTrigger: {
          trigger: '.anatomy-layout',
          start: 'top 75%',
          toggleActions: 'play none none reverse',
        },
      })

      // Individual chapter animations and active chapter state
      gsap.utils.toArray('.chapter').forEach((chapter) => {
        const content = chapter.querySelector('.chapter-content')
        const facts = chapter.querySelectorAll('.fact')
        const number = chapter.querySelector('.chapter-index')
        const chapterNumber = chapter.dataset.chapter

        gsap.from(content, {
          x: -60,
          opacity: 0,
          duration: 1,
          ease: 'power3.out',
          scrollTrigger: {
            trigger: chapter,
            start: 'top 70%',
            toggleActions: 'play none none reverse',
          },
        })

        gsap.from(facts, {
          y: 25,
          opacity: 0,
          duration: 0.7,
          stagger: 0.12,
          ease: 'power2.out',
          scrollTrigger: {
            trigger: chapter,
            start: 'top 60%',
            toggleActions: 'play none none reverse',
          },
        })

        gsap.from(number, {
          scale: 0.7,
          opacity: 0,
          duration: 1.2,
          ease: 'power2.out',
          scrollTrigger: {
            trigger: chapter,
            start: 'top 65%',
            toggleActions: 'play none none reverse',
          },
        })

        ScrollTrigger.create({
          trigger: chapter,
          start: 'top 55%',
          end: 'bottom 55%',
          onEnter: () => setActiveChapter(chapterNumber),
          onEnterBack: () => setActiveChapter(chapterNumber),
        })
      })

      // Footer reveal
      gsap.from('.site-footer h2', {
        y: 80,
        opacity: 0,
        duration: 1.2,
        ease: 'power3.out',
        scrollTrigger: {
          trigger: '.site-footer',
          start: 'top 75%',
          toggleActions: 'play none none reverse',
        },
      })

      ScrollTrigger.refresh()
    }, mainRef)

    return () => ctx.revert()
  }, [])

  // ========================================
  // CUSTOM CURSOR
  // ========================================

  useEffect(() => {
    const cursor = document.querySelector('.custom-cursor')

    if (!cursor) return

    const isTouchDevice = window.matchMedia(
      '(hover: none)'
    ).matches

    if (isTouchDevice) return

    const moveCursor = (event) => {
      cursor.style.left = `${event.clientX}px`
      cursor.style.top = `${event.clientY}px`
      cursor.classList.add('is-visible')
    }

    const handlePointerOver = (event) => {
      if (event.target.closest('a, button, canvas')) {
        cursor.classList.add('is-hovering')
      } else {
        cursor.classList.remove('is-hovering')
      }
    }

    const hideCursor = () => {
      cursor.classList.remove('is-visible')
    }

    window.addEventListener('pointermove', moveCursor)
    document.addEventListener('pointerover', handlePointerOver)
    document.addEventListener('pointerleave', hideCursor)

    return () => {
      window.removeEventListener('pointermove', moveCursor)
      document.removeEventListener('pointerover', handlePointerOver)
      document.removeEventListener('pointerleave', hideCursor)
    }
  }, [])

  // ========================================
  // WEBSITE LAYOUT
  // ========================================

  return (
    <main ref={mainRef}>

      {/* Scroll progress */}
      <div className="scroll-progress">
        <div className="scroll-progress-bar" />
      </div>

      {/* Custom cursor */}
      <div className="custom-cursor" />

      {/* Navigation */}
      <nav className="site-nav">
        <a href="#" className="brand" aria-label="Back to top">
          A / S
        </a>

        <div className="nav-links">
          <a href="#chapter-index">CHAPTERS</a>
          <a href="#anatomy-explorer">ANATOMY</a>
          <a href="#chapter-06">DISCOVER</a>
        </div>
      </nav>

      {/* Hero */}
      <section className="hero">

        <div className="hero-copy">
          <p className="eyebrow">
            ANATOMY · FORM · FUNCTION
          </p>

          <h1 className="hero-title">
            <span className="title-line">
              ARCHITECTURE
            </span>

            <span className="title-line title-line-second">
              OF A <em>SMILE.</em>
            </span>
          </h1>

          <p className="subtitle">
            一颗牙齿，如何构成微观世界的精密建筑？
          </p>

          <p className="hint">
            拖动模型以探索牙齿 · DRAG TO EXPLORE
          </p>

          <a className="explore-link" href="#chapter-01">
            DISCOVER THE ANATOMY <span>↓</span>
          </a>
        </div>

        <div className="tooth-viewer">
          <div className="stage-glow" />

          <ToothScene />

          <div className="model-caption">
            <span className="caption-line" />
            <span>FIG 01 — HUMAN TOOTH</span>
          </div>

          <div className="model-index">
            01 <span>/ 06</span>
          </div>
        </div>

        <div className="scroll-indicator">
          <div className="scroll-circle">
            <span>↓</span>
          </div>
          <span>SCROLL TO EXPLORE</span>
        </div>

        <div className="hero-footer">
          <span>AN INTERACTIVE DIGITAL EXHIBITION</span>
          <span>01 — 06</span>
        </div>
      </section>

      {/* Introduction */}
      <section className="intro-section">
        <p className="eyebrow">
          BEYOND WHAT WE SEE
        </p>

        <h2>
          SMALL IN SIZE.
          <br />
          <span>EXTRAORDINARY</span> IN DESIGN.
        </h2>

        <p className="intro-text">
          一颗牙齿，不只是一个咀嚼器官。
          它是一座由不同组织构成的精密建筑，
          从宏观形态到微观结构，隐藏着复杂而优雅的生命秩序。
        </p>
      </section>

      {/* Chapter Index */}
      <section
        className="chapter-index-section"
        id="chapter-index"
      >
        <div className="index-heading">
          <p className="eyebrow">
            THE JOURNEY
          </p>

          <h2>Explore the anatomy.</h2>
        </div>

        <div className="index-list">
          {chapters.map((chapter) => (
            <a
              href={`#chapter-${chapter.number}`}
              key={chapter.number}
              className={
                activeChapter === chapter.number ? 'active' : ''
              }
            >
              <span>{chapter.number}</span>

              <strong>{chapter.chinese}</strong>

              <small>{chapter.title}</small>

              <span className="index-arrow">↗</span>
            </a>
          ))}
        </div>
      </section>

      {/* Anatomy Explorer */}
      <AnatomyExplorer />

      {/* Six Chapters */}
      {chapters.map((chapter, index) => (
        <Chapter
          chapter={chapter}
          index={index}
          active={activeChapter === chapter.number}
          key={chapter.number}
        />
      ))}

      {/* Footer */}
      <footer className="site-footer">
        <p className="eyebrow">
          ARCHITECTURE OF A SMILE
        </p>

        <h2>
          EVERY DETAIL
          <br />
          MATTERS.
        </h2>

        <p>
          A DIGITAL EXPLORATION OF DENTAL ANATOMY
        </p>

        <a href="#" onClick={() => window.scrollTo({
          top: 0,
          behavior: 'smooth',
        })}>
          BACK TO TOP ↑
        </a>
      </footer>

    </main>
  )
}

export default App
