import React, { useEffect, useState } from 'react'
import {
  Activity,
  ArrowDownRight,
  ArrowUpRight,
  Blocks,
  BriefcaseBusiness,
  Building2,
  CheckCircle2,
  Database,
  GraduationCap,
  Mail,
  Network,
  Phone,
  ShieldCheck,
  Sparkles,
  Target,
  Workflow,
} from 'lucide-react'

const directoryCards = [
  {
    id: 'advantages',
    no: '01',
    en: 'ADVANTAGE',
    title: '个人优势',
    intro: '从业务问题到 AI 产品落地的完整能力',
    accent: 'cyan',
    icon: Sparkles,
  },
  {
    id: 'experience',
    no: '02',
    en: 'EXPERIENCE',
    title: '工作经历',
    intro: '技术、产品、创业与团队管理的复合背景',
    accent: 'sand',
    icon: BriefcaseBusiness,
  },
  {
    id: 'projects',
    no: '03',
    en: 'PROJECTS',
    title: '项目经历',
    intro: '医疗 AI、RAG 与 Agent 的真实项目实践',
    accent: 'blue',
    icon: Blocks,
  },
  {
    id: 'education',
    no: '04',
    en: 'EDUCATION',
    title: '教育经历',
    intro: '工程背景塑造的结构化思考方式',
    accent: 'white',
    icon: GraduationCap,
  },
]

const strengths = [
  {
    no: '01',
    title: 'AI 产品 0 到 1',
    text: '5 年产品经验、2 年 AI 产品经验，主导 3 个医械 AI 产品从方案设计走向落地',
    icon: Target,
  },
  {
    no: '02',
    title: '垂直场景理解',
    text: '熟悉医院调研、器械知识、招采查询、销售跟进、合规风控与慢病血糖管理',
    icon: Building2,
  },
  {
    no: '03',
    title: 'LLM / RAG / Agent',
    text: '具备模型路由、混合检索、引用溯源、置信度校验与 Agent 工作流设计能力',
    icon: Network,
  },
  {
    no: '04',
    title: 'AI 安全治理',
    text: '将医学安全红线转化为拦截、降级、拒答、人工复核与审计记录等产品机制',
    icon: ShieldCheck,
  },
  {
    no: '05',
    title: '跨部门交付',
    text: '管理 3-5 人产品团队，协调研发、算法、UI、运营与 BD 推进评审和版本交付',
    icon: Workflow,
  },
  {
    no: '06',
    title: 'Vibe Coding',
    text: '熟练使用 Codex、Claude、OpenClaw 等工具，通过自然语言快速完成 Demo 与原型验证',
    icon: Activity,
  },
]

const workExperience = [
  {
    time: '2024.04 - 2026.04',
    company: '宜春云杰医疗器械有限公司',
    role: 'AI 产品负责人',
    text: '主导医械问答助手、销售跟进 Agent、AI 动态血糖仪 APP 三个产品从 0 到 1，覆盖 B 端企业销售与 C 端慢病管理',
    tag: 'MEDTECH AI',
  },
  {
    time: '2021.10 - 2024.03',
    company: '宜春麦酷科技有限公司',
    role: '创始人',
    text: '负责少儿编程业务从 0 到 1 搭建，覆盖课程产品、招生转化、教学交付、用户运营与日常经营',
    tag: 'ENTREPRENEURSHIP',
  },
  {
    time: '2018.10 - 2021.09',
    company: '深圳筑巢科技有限公司',
    role: '产品经理',
    text: '负责 108 万注册用户社交电商平台的 APP、小程序与后台产品迭代，推动增长与核心链路优化',
    tag: 'CONSUMER PRODUCT',
  },
  {
    time: '2017.09 - 2018.09',
    company: '深圳静界科技有限公司',
    role: 'Unity 开发工程师',
    text: '负责 Unity 功能开发与产品实现，建立对交互逻辑、技术可行性和研发协作的底层理解',
    tag: 'ENGINEERING',
  },
]

const projectExperience = [
  {
    no: '01',
    time: '2025.11 - 2026.04',
    title: '云杰动态血糖仪 APP',
    en: 'CGM + LLM + EDGE / CLOUD',
    summary: '把连续血糖数据转化为用户能理解、能行动、可追溯的风险提醒和健康建议',
    tags: ['CGM', '模型路由', '端云协同', '医疗风控'],
    results: [
      ['功能设计', '完成睡眠预警、饮食分析、运动安全、就医报告、特殊时期管理 5 大场景'],
      ['验收指标', '医学事实准确率 92%+、幻觉率 <5%、云端回复 <3s、端侧回复 <800ms'],
    ],
  },
  {
    no: '02',
    time: '2024.10 - 2025.10',
    title: '医械销售跟进 Agent',
    en: 'AGENT WORKFLOW + CRM',
    summary: '将拜访录音、会议纪要和销售沟通编排为可审核、可回写的 Agent 工作流',
    tags: ['Agent', 'Workflow', 'CRM', '人工复核'],
    results: [
      ['实际结果', '纪要整理从 30-60 分钟缩短至 5-15 分钟'],
      ['实际结果', 'CRM 跟进记录完整率从 55%-65% 提升至 90%+'],
    ],
  },
  {
    no: '03',
    time: '2024.04 - 2024.10',
    title: '医械问答助手',
    en: 'LLM + HYBRID RAG',
    summary: '让医院情报、采购记录、器械资料和政策法规成为有引用来源的企业知识答案',
    tags: ['LLM', 'Hybrid RAG', 'Rerank', 'Citation'],
    results: [
      ['内部测试', 'RAG 召回率 92.6%，答案准确率 94%'],
      ['实际结果', '医院资料调研从约 2 小时/家缩短至约 20 分钟/家'],
    ],
  },
  {
    no: '04',
    time: '2018.10 - 2021.09',
    title: '智蜂 C 端营销平台',
    en: 'SOCIAL COMMERCE PLATFORM',
    summary: '面向 108 万注册用户的社交电商平台，覆盖 APP、小程序和运营后台',
    tags: ['C 端产品', '用户增长', '电商', '小程序'],
    results: [
      ['实际结果', '新用户次日留存提升 56%，日均 UV 提升 2K'],
      ['实际结果', '任务申请率提升 100%，开团率提升 32%'],
    ],
  },
]

const handleGlowPointerMove = (event) => {
  const rect = event.currentTarget.getBoundingClientRect()
  event.currentTarget.style.setProperty('--glow-x', `${event.clientX - rect.left}px`)
  event.currentTarget.style.setProperty('--glow-y', `${event.clientY - rect.top}px`)
}

const handleGlowPointerLeave = (event) => {
  event.currentTarget.style.removeProperty('--glow-x')
  event.currentTarget.style.removeProperty('--glow-y')
}

const handleGlowFocus = (event) => {
  event.currentTarget.style.setProperty('--glow-x', '50%')
  event.currentTarget.style.setProperty('--glow-y', '50%')
}

const glowHandlers = {
  onPointerMove: handleGlowPointerMove,
  onPointerLeave: handleGlowPointerLeave,
  onFocus: handleGlowFocus,
  onBlur: handleGlowPointerLeave,
}

const publicAsset = (fileName) => `${import.meta.env.BASE_URL}${fileName}`

const getIsCompactViewport = () => {
  if (typeof window === 'undefined' || typeof window.matchMedia !== 'function') {
    return false
  }

  return window.matchMedia('(max-width: 767px)').matches
}

function useCompactViewport() {
  const [isCompactViewport, setIsCompactViewport] = useState(getIsCompactViewport)

  useEffect(() => {
    if (typeof window === 'undefined' || typeof window.matchMedia !== 'function') {
      return undefined
    }

    const mediaQuery = window.matchMedia('(max-width: 767px)')
    const syncViewport = () => setIsCompactViewport(mediaQuery.matches)

    syncViewport()
    mediaQuery.addEventListener?.('change', syncViewport)
    mediaQuery.addListener?.(syncViewport)

    return () => {
      mediaQuery.removeEventListener?.('change', syncViewport)
      mediaQuery.removeListener?.(syncViewport)
    }
  }, [])

  return isCompactViewport
}

const prepareBackgroundVideo = (video) => {
  video.muted = true
  video.defaultMuted = true
  video.playsInline = true
  video.setAttribute('muted', '')
  video.setAttribute('playsinline', 'true')
  video.setAttribute('webkit-playsinline', 'true')
  video.setAttribute('x5-playsinline', 'true')
  video.setAttribute('x5-video-player-type', 'h5')
  video.setAttribute('x5-video-player-fullscreen', 'false')
}

const playBackgroundVideos = () => {
  if (typeof document === 'undefined') return

  const videos = document.querySelectorAll('.home-background-video, .detail-background-video')
  videos.forEach((video) => {
    prepareBackgroundVideo(video)
    const playTask = video.play?.()
    if (playTask && typeof playTask.catch === 'function') {
      playTask.catch(() => {})
    }
  })
}

function useWechatVideoUnlock(activeSection) {
  useEffect(() => {
    if (typeof window === 'undefined' || typeof document === 'undefined') {
      return undefined
    }

    const run = () => playBackgroundVideos()
    const handleVisibility = () => {
      if (!document.hidden) run()
    }

    const frameId = window.requestAnimationFrame(run)
    const retryTimers = [
      window.setTimeout(run, 320),
      window.setTimeout(run, 1200),
    ]

    document.addEventListener('WeixinJSBridgeReady', run)
    document.addEventListener('visibilitychange', handleVisibility)
    window.addEventListener('pageshow', run)
    document.addEventListener('touchstart', run, { once: true, passive: true })
    document.addEventListener('click', run, { once: true })

    return () => {
      window.cancelAnimationFrame(frameId)
      retryTimers.forEach((timer) => window.clearTimeout(timer))
      document.removeEventListener('WeixinJSBridgeReady', run)
      document.removeEventListener('visibilitychange', handleVisibility)
      window.removeEventListener('pageshow', run)
      document.removeEventListener('touchstart', run)
      document.removeEventListener('click', run)
    }
  }, [activeSection])
}

function CardArtwork({ type }) {
  if (type === 'advantages') {
    return (
      <div className="card-art advantage-art" aria-hidden="true">
        <div className="node n1" />
        <div className="node n2" />
        <div className="node n3" />
        <div className="core"><Sparkles size={28} /></div>
        <span className="art-word">AI</span>
      </div>
    )
  }

  if (type === 'experience') {
    return (
      <div className="card-art experience-art" aria-hidden="true">
        <div className="experience-window">
          <span /><span /><span />
          <b>2017</b><i /><b>2026</b>
        </div>
        <BriefcaseBusiness size={38} />
      </div>
    )
  }

  if (type === 'projects') {
    return (
      <div className="card-art project-art" aria-hidden="true">
        <div className="project-screen">
          <span>AI FLOW</span>
          <i /><i /><i />
          <div><Database size={20} /><Network size={20} /><CheckCircle2 size={20} /></div>
        </div>
        <b>03</b>
      </div>
    )
  }

  return (
    <div className="card-art education-art" aria-hidden="true">
      <div className="education-orbit"><GraduationCap size={40} /></div>
      <span>2017</span>
    </div>
  )
}

function IdentityPanel({ activeSection, onNavigate }) {
  return (
    <aside className="identity-panel">
      <div className="identity-main">
        <p className="identity-label">AI PRODUCT MANAGER</p>
        <h1>汪思恒</h1>
        <p className="identity-role">5 年产品经验 + 2 年 AI 产品经验</p>

        <dl className="identity-info">
          <div><dt>求职意向</dt><dd>AI 产品经理</dd></div>
          <div><dt>电话</dt><dd><span>187 9781 3282</span></dd></div>
          <div><dt>邮箱</dt><dd><span>1989033268@qq.com</span></dd></div>
        </dl>
      </div>

      <nav className="side-index" aria-label="页面目录">
        {directoryCards.map((item) => (
          <a className={activeSection === item.id ? 'active' : ''} href={`#${item.id}`} key={item.id} onClick={(event) => { event.preventDefault(); onNavigate(item.id) }}>
            <span>{item.no}</span>{item.title}
          </a>
        ))}
      </nav>

      <div className="availability">
        <i /><span>AVAILABLE FOR OPPORTUNITIES</span>
      </div>
    </aside>
  )
}

function Directory({ onNavigate }) {
  return (
    <section className="directory" id="top">
      <div className="directory-heading">
        <h2>选择一个章节，快速了解我</h2>
      </div>

      <div className="directory-grid">
        {directoryCards.map(({ id, no, en, title, intro, accent, icon: Icon }) => (
          <a
            className={`directory-card ${accent}`}
            href={`#${id}`}
            key={id}
            {...glowHandlers}
            onClick={(event) => { event.preventDefault(); onNavigate(id) }}
          >
            <div className="directory-card-top"><span>{no}</span><Icon size={20} /></div>
            <CardArtwork type={id} />
            <div className="directory-card-copy">
              <span>{en}</span>
              <h3>{title}</h3>
              <p>{intro}</p>
            </div>
            <ArrowDownRight className="directory-arrow" size={22} />
          </a>
        ))}
      </div>
    </section>
  )
}

function SectionHeader({ no, en, title, intro, onHome }) {
  return (
    <header className="section-header">
      <div className="section-kicker">
        <span>{no}</span>{en}
        <button className="glass-button glass-glow" type="button" {...glowHandlers} onClick={onHome}>返回首页 <ArrowUpRight size={16} /></button>
      </div>
      <div className="section-title-row">
        <h2>{title}</h2>
        {intro ? <p>{intro}</p> : null}
      </div>
    </header>
  )
}

function ContactFooter({ message = '期待与您一起，把想法做成产品', actionLabel = '返回首页', onAction }) {
  return (
    <footer className="contact-footer">
      <div className="footer-message"><span>LET'S WORK TOGETHER</span><h3>{message}</h3></div>
      <button className="footer-home-button glass-button glass-glow" type="button" {...glowHandlers} onClick={onAction}>{actionLabel}<ArrowUpRight size={14} /></button>
      <div className="footer-actions">
        <div className="glass-button glass-glow contact-display" {...glowHandlers}><Phone size={17} />187 9781 3282</div>
        <div className="glass-button glass-glow contact-display" {...glowHandlers}><Mail size={17} />1989033268@qq.com</div>
      </div>
    </footer>
  )
}

function Advantages({ onHome, onNext }) {
  return (
    <section className="content-section advantages-section" id="advantages">
      <SectionHeader
        no="01"
        en="PERSONAL ADVANTAGE"
        title="把复杂场景，做成可落地的 AI 产品"
        intro=""
        onHome={onHome}
      />
      <div className="strength-grid">
        {strengths.map(({ no, title, text, icon: Icon }) => (
          <article className="strength-card reveal glass-glow" key={title} {...glowHandlers}>
            <div className="strength-card-top"><span>{no}</span><Icon size={23} /></div>
            <h3>{title}</h3>
            <p>{text}</p>
            <ArrowUpRight size={18} />
          </article>
        ))}
      </div>
      <ContactFooter message="既理解模型能力边界，也尊重医疗场景的严谨，既能定义方向，也能推进交付" actionLabel="工作经历" onAction={onNext} />
    </section>
  )
}

function Experience({ onHome, onNext }) {
  return (
    <section className="content-section experience-section" id="experience">
      <SectionHeader
        no="02"
        en="WORK EXPERIENCE"
        title="从工程实现，到 AI 产品负责人"
        intro=""
        onHome={onHome}
      />
      <div className="experience-list">
        {workExperience.map((item, index) => (
          <article className="experience-row reveal glass-glow" key={item.company} {...glowHandlers}>
            <div className="experience-no">0{index + 1}</div>
            <time>{item.time}</time>
            <div className="experience-copy">
              <span>{item.tag}</span>
              <h3>{item.company}</h3>
              <p>{item.text}</p>
            </div>
            <strong>{item.role}</strong>
          </article>
        ))}
      </div>
      <ContactFooter message="技术开发、C 端平台、创业实践与医疗 AI，构成了我的产品判断力" actionLabel="项目经历" onAction={onNext} />
    </section>
  )
}

function Projects({ onHome, onNext }) {
  return (
    <section className="content-section projects-section" id="projects">
      <SectionHeader
        no="03"
        en="SELECTED PROJECTS"
        title="用真实结果，验证产品判断"
        intro=""
        onHome={onHome}
      />
      <div className="project-grid">
        {projectExperience.map((project) => (
          <article className="project-card reveal glass-glow" key={project.title} {...glowHandlers}>
            <div className="project-card-head"><span>{project.no}</span><time>{project.time}</time></div>
            <p className="project-en">{project.en}</p>
            <h3>{project.title}</h3>
            <p className="project-summary">{project.summary}</p>
            <div className="project-results">
              {project.results.map(([label, result]) => (
                <div key={result}><span>{label}</span><p>{result}</p></div>
              ))}
            </div>
            <div className="project-tags">{project.tags.map((tag) => <span key={tag}>{tag}</span>)}</div>
          </article>
        ))}
      </div>
      <ContactFooter message="严格定义项目指标，持续跟踪过程与结果，用可验证数据证明产品判断与交付能力" actionLabel="教育经历" onAction={onNext} />
    </section>
  )
}

function Education({ onHome, onNext }) {
  return (
    <section className="content-section education-section" id="education">
      <SectionHeader
        no="04"
        en="EDUCATION"
        title="工程背景，塑造结构化的产品思维"
        intro=""
        onHome={onHome}
      />
      <article className="education-card reveal glass-glow" {...glowHandlers}>
        <div className="education-year"><span>2013</span><i /><span>2017</span></div>
        <div className="education-school">
          <span>FULL-TIME BACHELOR</span>
          <h3>南昌理工学院</h3>
          <p>土木工程 · 全日制 · 本科</p>
        </div>
        <div className="education-badge"><GraduationCap size={42} /><span>ENGINEERING<br />BACKGROUND</span></div>
      </article>
      <div className="learning-grid">
        <div className="reveal glass-glow" {...glowHandlers}><span>01</span><h3>结构化拆解</h3><p>把复杂问题拆成目标、约束、路径与验收标准</p></div>
        <div className="reveal glass-glow" {...glowHandlers}><span>02</span><h3>技术可行性</h3><p>从研发实现视角评估方案边界与交付成本</p></div>
        <div className="reveal glass-glow" {...glowHandlers}><span>03</span><h3>持续学习</h3><p>围绕 LLM、RAG、Agent 与医疗 AI 建立知识体系</p></div>
      </div>
      <ContactFooter actionLabel="返回首页" onAction={onNext} />
    </section>
  )
}

export default function App() {
  const knownPages = ['top', ...directoryCards.map((item) => item.id)]
  const getPageFromHash = () => {
    const page = window.location.hash.replace('#', '')
    return knownPages.includes(page) ? page : 'top'
  }
  const [activeSection, setActiveSection] = useState(getPageFromHash)
  const isCompactViewport = useCompactViewport()
  useWechatVideoUnlock(activeSection)

  useEffect(() => {
    const syncPage = () => setActiveSection(getPageFromHash())
    window.addEventListener('hashchange', syncPage)
    window.addEventListener('popstate', syncPage)
    return () => {
      window.removeEventListener('hashchange', syncPage)
      window.removeEventListener('popstate', syncPage)
    }
  }, [])

  const navigate = (page) => {
    setActiveSection(page)
    window.history.pushState(null, '', `#${page}`)
  }

  const detailPages = {
    advantages: <Advantages onHome={() => navigate('top')} onNext={() => navigate('experience')} />,
    experience: <Experience onHome={() => navigate('top')} onNext={() => navigate('projects')} />,
    projects: <Projects onHome={() => navigate('top')} onNext={() => navigate('education')} />,
    education: <Education onHome={() => navigate('top')} onNext={() => navigate('top')} />,
  }

  const backgroundVideo = (name) => publicAsset(isCompactViewport ? `${name}-mobile.mp4` : `${name}.mp4`)
  const homeBackgroundVideo = backgroundVideo('home-background')
  const fallbackDetailBackgroundVideo = backgroundVideo('detail-background')
  const detailBackgroundVideos = {
    advantages: backgroundVideo('advantages-background'),
    experience: backgroundVideo('experience-background'),
    projects: backgroundVideo('projects-background'),
    education: backgroundVideo('education-background'),
  }
  const backgroundPosters = {
    top: publicAsset('home-background-poster.jpg'),
    advantages: publicAsset('advantages-background-poster.jpg'),
    experience: publicAsset('experience-background-poster.jpg'),
    projects: publicAsset('projects-background-poster.jpg'),
    education: publicAsset('education-background-poster.jpg'),
  }
  const activePoster = backgroundPosters[activeSection] || publicAsset('detail-background-poster.jpg')

  return (
    <div className={`portfolio-shell ${activeSection === 'top' ? 'directory-mode' : 'detail-mode'}`}>
      <div
        className={`mobile-static-backdrop ${activeSection === 'top' ? 'mobile-static-backdrop-home' : `mobile-static-backdrop-${activeSection}`}`}
        style={{ '--mobile-backdrop-image': `url(${activePoster})` }}
        aria-hidden="true"
      />
      {activeSection === 'top' && (
        <video
          key={`top-${isCompactViewport ? 'mobile' : 'desktop'}`}
          className="home-background-video"
          src={homeBackgroundVideo}
          poster={activePoster}
          autoPlay
          loop
          muted
          defaultMuted
          playsInline
          webkit-playsinline="true"
          x5-playsinline="true"
          x5-video-player-type="h5"
          x5-video-player-fullscreen="false"
          preload="auto"
          onLoadedData={(event) => {
            prepareBackgroundVideo(event.currentTarget)
            event.currentTarget.play?.().catch?.(() => {})
          }}
          onCanPlay={(event) => {
            prepareBackgroundVideo(event.currentTarget)
            event.currentTarget.play?.().catch?.(() => {})
          }}
          aria-hidden="true"
        />
      )}
      {activeSection !== 'top' && (
        <video
          key={`${activeSection}-${isCompactViewport ? 'mobile' : 'desktop'}`}
          className="detail-background-video"
          src={detailBackgroundVideos[activeSection] || fallbackDetailBackgroundVideo}
          poster={activePoster}
          autoPlay
          loop
          muted
          defaultMuted
          playsInline
          webkit-playsinline="true"
          x5-playsinline="true"
          x5-video-player-type="h5"
          x5-video-player-fullscreen="false"
          preload="auto"
          onLoadedData={(event) => {
            prepareBackgroundVideo(event.currentTarget)
            event.currentTarget.play?.().catch?.(() => {})
          }}
          onCanPlay={(event) => {
            prepareBackgroundVideo(event.currentTarget)
            event.currentTarget.play?.().catch?.(() => {})
          }}
          aria-hidden="true"
        />
      )}
      <IdentityPanel activeSection={activeSection} onNavigate={navigate} />
      <main>
        {activeSection === 'top' ? <Directory onNavigate={navigate} /> : detailPages[activeSection]}
      </main>
    </div>
  )
}
