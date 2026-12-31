import { StrictMode, useEffect, useRef, useState } from 'react'
import { createRoot } from 'react-dom/client'
import { BrowserRouter, Link, Route, Routes, useLocation } from 'react-router-dom'
import * as XLSX from 'xlsx'
import logo from './assets/yn-property-development logo (1).png'
import heroImage from './assets/04_Construction/Construction_05_Completed_Modern_Home.png'
import designImage from './assets/01_Design/Design_01_Architectural_Plans.png'
import demolitionImage from './assets/02_Demolition/Demolition_01_House_Demolition.png'
import civilImage from './assets/03_Civil_Works/Civil_Works_01_Drainage_Installation.png'
import constructionImage from './assets/04_Construction/Construction_01_House_Under_Construction.png'
import salesImage from './assets/05_Property_Sales/Property_Sales_03_Property_Viewing.png'
import aboutImage from './assets/03_Civil_Works/Civil_Works_02_Site_Survey.png'
import aboutTeamImage from './assets/04_Construction/Construction_03_Modern_Home_Exterior.png'
import designReviewImage from './assets/01_Design/Design_02_Architect_Reviewing_Plans.png'
import designConsultImage from './assets/01_Design/Design_03_Design_Consultation.png'
import demolitionSafetyImage from './assets/02_Demolition/Demolition_02_Demolition_Site_Safety.png'
import demolitionStructureImage from './assets/02_Demolition/Demolition_04_Structural_Demolition.png'
import demolitionClearanceImage from './assets/02_Demolition/Demolition_06_Site_Clearance.png'
import civilSurveyImage from './assets/03_Civil_Works/Civil_Works_02_Site_Survey.png'
import civilInfrastructureImage from './assets/03_Civil_Works/Civil_Works_05_Infrastructure_Construction.png'
import civilHeavyImage from './assets/03_Civil_Works/Civil_Works_06_Heavy_Civil_Site_Work.png'
import constructionScaffoldImage from './assets/04_Construction/Construction_02_Residential_Scaffolding.png'
import constructionBuildImage from './assets/04_Construction/Construction_04_Contemporary_Home_Build.png'
import constructionFinishImage from './assets/04_Construction/Construction_06_Home_Exterior_Finish.png'
import salesHomeImage from './assets/05_Property_Sales/Property_Sales_01_Modern_Home.png'
import salesStrategyImage from './assets/05_Property_Sales/Property_Sales_06_Residential_Listing.png'
import salesDuskImage from './assets/05_Property_Sales/Property_Sales_04_Home_At_Dusk.png'
import project01 from './assets/YN-property-development (1).jpeg'
import project02 from './assets/YN-property-development (10).jpeg'
import project03 from './assets/YN-property-development (20).jpeg'
import project04 from './assets/YN-property-development (30).jpeg'
import project05 from './assets/YN-property-development (40).jpeg'
import project06 from './assets/YN-property-development (43).jpeg'
import './styles.css'

const services = [
  { number: '01', label: 'Design', path: '/services/design', description: 'Planning and designing property developments around the land, budget and project objectives.', image: designImage },
  { number: '02', label: 'Demolition', path: '/services/demolition', description: 'Preparing existing sites for new developments through demolition and site clearance.', image: demolitionImage },
  { number: '03', label: 'Civil Works', path: '/services/civil-works', description: 'Land preparation, excavation, drainage, retaining walls and development infrastructure.', image: civilImage },
  { number: '04', label: 'Construction', path: '/services/construction', description: 'Taking approved plans through building and construction to project handover.', image: constructionImage },
  { number: '05', label: 'Property Sales', path: '/services/property-sales', description: 'Marketing and selling finished homes or lots, including off-the-plan marketing where applicable.', image: salesImage },
]

const processStages = [
  { number: '01', label: 'Design', description: 'Initial land, budget, planning, design and engineering coordination.', path: '/services/design' },
  { number: '02', label: 'Demolition', description: 'Preparing the existing site for the new development.', path: '/services/demolition' },
  { number: '03', label: 'Civil Works', description: 'Earthworks, drainage, access and required infrastructure.', path: '/services/civil-works' },
  { number: '04', label: 'Construction', description: 'Building and coordinating the approved development through to handover.', path: '/services/construction' },
  { number: '05', label: 'Property Sales', description: 'Marketing and selling finished homes or lots, including off-the-plan marketing where applicable.', path: '/services/property-sales' },
]

function BrandMark() { return <img className="brand-logo" src={logo} alt="YN Property Development" /> }

function ArrowIcon() { return <svg className="nav-dropdown__arrow-icon" viewBox="0 0 24 24" aria-hidden="true"><path d="M5 19 19 5M8 5h11v11" /></svg> }

function Header() {
  const [menuOpen, setMenuOpen] = useState(false)
  const [servicesOpen, setServicesOpen] = useState(false)
  const dropdownRef = useRef(null)
  const location = useLocation()

  useEffect(() => {
    const handlePointerDown = (event) => { if (dropdownRef.current && !dropdownRef.current.contains(event.target)) setServicesOpen(false) }
    const handleKeyDown = (event) => { if (event.key === 'Escape') { setServicesOpen(false); setMenuOpen(false) } }
    document.addEventListener('pointerdown', handlePointerDown)
    document.addEventListener('keydown', handleKeyDown)
    return () => { document.removeEventListener('pointerdown', handlePointerDown); document.removeEventListener('keydown', handleKeyDown) }
  }, [])

  const closeMenu = () => { setMenuOpen(false); setServicesOpen(false) }
  const toggleMenu = () => { if (menuOpen) closeMenu(); else setMenuOpen(true) }

  return <header id="site-header" className="site-header"><div className="header-shell">
    <Link className="brand" to="/" onClick={closeMenu} aria-label="YN Property Development home"><BrandMark /></Link>
    <button className={`menu-toggle${menuOpen ? ' is-open' : ''}`} type="button" aria-label={menuOpen ? 'Close navigation menu' : 'Open navigation menu'} aria-expanded={menuOpen} onClick={toggleMenu}><span /><span /><span /></button>
    <nav className={`main-nav${menuOpen ? ' is-open' : ''}`} aria-label="Main navigation">
      <Link to="/" onClick={closeMenu}>Home</Link><Link to="/about" onClick={closeMenu}>About Us</Link>
      <div className="nav-dropdown" ref={dropdownRef}><button className="nav-dropdown__trigger" type="button" aria-expanded={servicesOpen} aria-controls="services-navigation" onClick={() => setServicesOpen((current) => !current)}>Services <span className="chevron" aria-hidden="true">⌄</span></button><div id="services-navigation" className={`nav-dropdown__menu${servicesOpen ? ' is-open' : ''}`} aria-hidden={!servicesOpen} hidden={!servicesOpen}><p className="nav-dropdown__eyebrow">Our services</p>{services.map((service) => <Link className={`nav-dropdown__item${location.pathname === service.path ? ' is-current' : ''}`} key={service.path} to={service.path} tabIndex={servicesOpen ? 0 : -1} aria-current={location.pathname === service.path ? 'page' : undefined} onClick={closeMenu}><span className="nav-dropdown__index">{service.number}</span><span className="nav-dropdown__label">{service.label}</span><span className="nav-dropdown__arrow"><ArrowIcon /></span></Link>)}</div></div>
      <Link to="/process" onClick={closeMenu}>Our Process</Link><Link to="/projects" onClick={closeMenu}>Projects</Link><Link to="/contact" onClick={closeMenu}>Contact Us</Link><Link className="header-cta" to="/project-enquiry" onClick={closeMenu}>Discuss Your Project <span aria-hidden="true">↗</span></Link>
    </nav>
  </div></header>
}

function HeroSection() { return <section className="hero" aria-labelledby="hero-title"><img className="hero__image" src={heroImage} alt="Modern residential property surrounded by landscaped greenery" /><div className="hero__overlay" /><div className="hero__content"><p className="eyebrow hero__eyebrow">PROPERTY DEVELOPMENT · SOUTH EAST QUEENSLAND</p><h1 id="hero-title">We design. We demolish. We do the civil works. We build. We sell. All in-house.</h1><p className="hero__description">YN Property Development is your one-stop shop for property development in South East Queensland. From your first idea for a block of land to the sale of the finished property, our team delivers every stage in-house. You have one point of contact throughout the project, and the people designing, preparing, building and selling your development work together from the start.</p><div className="hero__actions"><Link className="button button--primary" to="/project-enquiry">Discuss Your Project <span aria-hidden="true">↗</span></Link><Link className="button button--secondary" to="/services">Explore Our Services <span aria-hidden="true">↗</span></Link></div></div><div className="hero__scroll" aria-hidden="true"><span />Scroll to explore</div></section> }

function IntroSection() { return <section className="intro section" aria-labelledby="intro-title"><div className="section-shell intro__grid"><div><p className="section-kicker">THE YN APPROACH</p><h2 id="intro-title">Property development,<br /><em>all in-house.</em></h2></div><div className="intro__copy"><p>YN Property Development is your one-stop shop for property development in South East Queensland. From your first idea for a block of land to the sale of the finished property, our team delivers every stage in-house.</p><p>You have one point of contact throughout the project, and the people designing, preparing, building and selling your development work together from the start.</p><Link className="text-link" to="/about">More about YN Property Development <span aria-hidden="true">↗</span></Link></div></div></section> }

function ServicesSection() { return <section className="services-section section section--dark" aria-labelledby="services-title"><div className="section-shell"><div className="section-heading section-heading--light"><div><p className="section-kicker">WHAT WE DO</p><h2 id="services-title">Our five core<br /><em>services.</em></h2></div><p>One connected team, delivering every stage of your property development journey.</p></div><div className="service-grid">{services.map((service) => <Link className="service-card" to={service.path} key={service.path}><div className="service-card__image-wrap"><img src={service.image} alt={`${service.label} property development service`} /><span className="service-card__number">{service.number}</span></div><div className="service-card__body"><h3>{service.label}</h3><p>{service.description}</p><span className="service-card__link">Read more <span aria-hidden="true">↗</span></span></div></Link>)}</div></div></section> }

function ProcessSection() { return <section className="process section" aria-labelledby="process-title"><div className="section-shell"><div className="section-heading"><div><p className="section-kicker">THE COMPLETE JOURNEY</p><h2 id="process-title">From land<br /><em>to completion.</em></h2></div><p>Our five divisions work together from the first idea through to the sale of the finished property.</p></div><div className="process-track">{processStages.map((stage, index) => <Link className="process-step" to={stage.path} key={stage.path}><div className="process-step__top"><span>{stage.number}</span>{index < processStages.length - 1 && <i aria-hidden="true" />}</div><h3>{stage.label}</h3><p>{stage.description}</p><span className="process-step__arrow" aria-hidden="true">↗</span></Link>)}</div><Link className="text-link" to="/process">Explore our complete process <span aria-hidden="true">↗</span></Link></div></section> }

function WhySection() { const reasons = ['One point of contact throughout the project.', 'Five connected property development divisions.', 'Coordinated teams working together from the start.', 'A complete development journey from land to sale.', 'In-house property sales and marketing.']; return <section className="why section section--gold" aria-labelledby="why-title"><div className="section-shell why__grid"><div><p className="section-kicker section-kicker--dark">WHY YN PROPERTY DEVELOPMENT</p><h2 id="why-title">One team.<br /><em>Every stage.</em></h2></div><div className="reason-list">{reasons.map((reason, index) => <div className="reason" key={reason}><span>0{index + 1}</span><p>{reason}</p></div>)}</div></div></section> }

function FinalCta() { return <section className="final-cta" aria-labelledby="cta-title"><div className="final-cta__pattern" /><div className="section-shell final-cta__inner"><p className="section-kicker">START THE CONVERSATION</p><h2 id="cta-title">Let's discuss your next<br /><em>property development.</em></h2><p>Have a property development project in mind? Get in touch with YN Property Development to discuss your land, plans and project requirements.</p><Link className="button button--primary" to="/project-enquiry">Discuss Your Project <span aria-hidden="true">↗</span></Link></div></section> }

function Footer() {
  return <footer className="site-footer"><div className="section-shell">
    <div className="footer-top">
      <div className="footer-brand"><img src={logo} alt="YN Property Development" /><p className="footer-business-name">YN PROPERTY DEVELOPMENT</p><p>We design. We demolish. We do the civil works. We build. We sell. All in-house.</p></div>
      <div className="footer-contact"><p className="footer-label">GET IN TOUCH</p><a href="tel:0431270377">0431 270 377</a><a href="mailto:ynpropertydevelopment@gmail.com">ynpropertydevelopment@gmail.com</a><address>84 Browns Plains Rd,<br />Browns Plains, Brisbane QLD 4118,<br />Australia.</address></div>
      <div className="footer-links"><p className="footer-label">EXPLORE</p><div><Link to="/">Home</Link><Link to="/about">About Us</Link><Link to="/services">Services</Link><Link to="/process">Our Process</Link><Link to="/projects">Projects</Link><Link to="/contact">Contact Us</Link></div></div>
      <div className="footer-links footer-links--services"><p className="footer-label">OUR SERVICES</p><div><Link to="/services/design">Design</Link><Link to="/services/demolition">Demolition</Link><Link to="/services/civil-works">Civil Works</Link><Link to="/services/construction">Construction</Link><Link to="/services/property-sales">Property Sales</Link></div></div>
    </div>
    <div className="footer-bottom"><span>© {new Date().getFullYear()} YN Property Development</span><span className="footer-bottom__actions"><Link to="/privacy-policy">Privacy Policy</Link></span></div>
  </div></footer>
}

function HomePage() { return <><Header /><main><HeroSection /><IntroSection /><ServicesSection /><ProcessSection /><WhySection /><FinalCta /></main><Footer /></> }

function AboutPage() {
  return <>
    <Header />
    <main className="about-page">
      <section className="page-hero page-hero--about" aria-labelledby="about-title"><img src={aboutImage} alt="Property development site survey and planning work" /><div className="page-hero__overlay" /><div className="section-shell page-hero__content"><p className="eyebrow">WHO WE ARE</p><h1 id="about-title">About YN Property<br /><em>Development.</em></h1><p>One connected team for the complete property development journey in South East Queensland.</p></div></section>
      <section className="about-intro section" aria-labelledby="about-intro-title"><div className="section-shell about-intro__grid"><p className="section-kicker">OUR COMPANY</p><div><h2 id="about-intro-title">Property development,<br /><em>all in-house.</em></h2><p className="about-lead">YN Property Development is your one-stop shop for property development in South East Queensland. From your first idea for a block of land to the sale of the finished property, our team delivers every stage in-house. You have one point of contact throughout the project, and the people designing, preparing, building and selling your development work together from the start.</p></div></div></section>
      <section className="about-approach section section--soft" aria-labelledby="approach-title"><div className="section-shell about-approach__grid"><div><p className="section-kicker">OUR DEVELOPMENT APPROACH</p><h2 id="approach-title">From your land<br /><em>to the finished property.</em></h2></div><div className="about-copy"><p>Every development starts with the land, the budget and what you want to achieve. Our connected divisions work together across the development journey, giving you one point of contact while the right team takes care of each stage.</p><p>Because the people designing, preparing, building and selling the development work together from the start, each stage is connected to the next.</p></div></div></section>
      <section className="about-divisions section section--dark" aria-labelledby="divisions-title"><div className="section-shell"><div className="section-heading section-heading--light"><div><p className="section-kicker">OUR STRUCTURE</p><h2 id="divisions-title">Our five core<br /><em>divisions.</em></h2></div><p>Five connected parts of one complete property development journey.</p></div><div className="about-division-grid">{services.map((service) => <Link className="about-division" to={service.path} key={service.path}><span>{service.number}</span><div><h3>{service.label}</h3><p>{service.description}</p></div><b aria-hidden="true">↗</b></Link>)}</div></div></section>
      <section className="about-contact section" aria-labelledby="contact-approach-title"><div className="section-shell about-contact__grid"><div className="about-contact__image"><img src={aboutTeamImage} alt="Modern residential development prepared for its next stage" /></div><div><p className="section-kicker">ONE POINT OF CONTACT</p><h2 id="contact-approach-title">A connected team<br /><em>working together.</em></h2><p className="about-copy">You have one point of contact throughout the project. Our design, demolition, civil works, construction and property sales divisions work together from the start, so the development journey stays connected from the first idea through to the sale of the finished property.</p><Link className="text-link" to="/project-enquiry">Discuss your project <span aria-hidden="true">↗</span></Link></div></div></section>
      <FinalCta />
    </main>
    <Footer />
  </>
}

function ProcessPage() {
  return <>
    <Header />
    <main className="process-page">
      <section className="page-hero page-hero--process" aria-labelledby="process-page-title"><img src={constructionImage} alt="Residential construction development in progress" /><div className="page-hero__overlay" /><div className="section-shell page-hero__content"><p className="eyebrow">THE COMPLETE JOURNEY</p><h1 id="process-page-title">Our Property<br /><em>Development Process.</em></h1><p>Five connected divisions working together from your first idea for a block of land through to the sale of the finished property.</p></div></section>
      <section className="process-intro section" aria-labelledby="process-intro-title"><div className="section-shell process-intro__grid"><div><p className="section-kicker">HOW WE WORK</p><h2 id="process-intro-title">One connected<br /><em>development journey.</em></h2></div><div className="about-copy"><p>YN Property Development brings together five core divisions to manage the property development journey in-house: Design, Demolition, Civil Works, Construction and Property Sales.</p><p>You have one point of contact throughout the project, while the people designing, preparing, building and selling your development work together from the start.</p></div></div></section>
      <section className="process-journey section section--dark" aria-labelledby="journey-title"><div className="section-shell"><div className="section-heading section-heading--light"><div><p className="section-kicker">FROM LAND TO COMPLETION</p><h2 id="journey-title">Five stages.<br /><em>One team.</em></h2></div><p>Each stage connects to the next so your development can move forward with the right people involved from the start.</p></div><div className="process-page-timeline">{processStages.map((stage, index) => { const service = services[index]; return <article className="process-page-stage" key={stage.path}><div className="process-page-stage__media"><img src={service.image} alt={`${stage.label} stage of the property development process`} /><span>{stage.number}</span></div><div className="process-page-stage__content"><p className="process-page-stage__label">STAGE {stage.number}</p><h3>{stage.label}</h3><p>{stage.description}</p><Link className="text-link text-link--light" to={stage.path}>Explore {stage.label} <span aria-hidden="true">↗</span></Link></div>{index < processStages.length - 1 && <div className="process-page-stage__connector" aria-hidden="true"><span /></div>}</article> })}</div></div></section>
      <section className="process-contact section" aria-labelledby="process-contact-title"><div className="section-shell process-contact__grid"><div><p className="section-kicker">ONE POINT OF CONTACT</p><h2 id="process-contact-title">A development process<br /><em>that stays connected.</em></h2></div><div className="about-copy"><p>From the initial land and planning discussion through to the sale of the finished homes or lots, you have one point of contact throughout the project.</p><p>Our teams coordinate across each stage of the journey. The process is shaped around your land, plans and project requirements rather than a fixed promise about approvals or completion dates.</p></div></div></section>
      <FinalCta />
    </main>
    <Footer />
  </>
}

function DesignPage() {
  return <>
    <Header />
    <main className="service-detail-page">
      <section className="page-hero service-detail-hero" aria-labelledby="design-title"><img src={designImage} alt="Architectural plans prepared for a property development" /><div className="page-hero__overlay" /><div className="section-shell page-hero__content"><p className="eyebrow">01 · DESIGN</p><h1 id="design-title">Designing the<br /><em>right development.</em></h1><p>We start with your land, your budget and what you want to achieve.</p></div></section>
      <section className="service-detail-intro section" aria-labelledby="design-intro-title"><div className="section-shell service-detail-intro__grid"><div><p className="section-kicker">DESIGN</p><h2 id="design-intro-title">Start with the<br /><em>right foundation.</em></h2></div><div className="service-lead"><p>We start with your land, your budget and what you want to achieve. Our design team considers the slope, access, drainage and layout to work out how the site can accommodate a new home, a subdivision or a multi-dwelling development. We prepare the plans and coordinate the engineering and approval applications needed to move the project forward.</p></div></div></section>
      <section className="service-feature section section--soft" aria-labelledby="site-planning-title"><div className="section-shell service-feature__grid"><div className="service-feature__image"><img src={designReviewImage} alt="Architect reviewing plans for a property development" /></div><div><p className="section-kicker">SITE ASSESSMENT AND PLANNING</p><h2 id="site-planning-title">Understand the land<br /><em>before the plans begin.</em></h2><p className="service-copy">We consider the slope, access, drainage and layout of the site alongside your budget and project objectives. This helps establish how the land can accommodate a new home, a subdivision or a multi-dwelling development.</p></div></div></section>
      <section className="service-detail-points section" aria-labelledby="design-coordination-title"><div className="section-shell"><div className="section-heading"><div><p className="section-kicker">OUR DESIGN SERVICE</p><h2 id="design-coordination-title">From concept<br /><em>to coordination.</em></h2></div><p>Plans, engineering and approval applications are coordinated to move the project forward.</p></div><div className="service-point-grid"><article className="service-point"><span>01</span><h3>Development design</h3><p>We prepare designs around the land, budget and project objectives, including new homes, subdivisions and multi-dwelling developments.</p></article><article className="service-point"><span>02</span><h3>Engineering coordination</h3><p>We coordinate the engineering information needed to support the development plans and the next stage of the project.</p></article><article className="service-point"><span>03</span><h3>Approval coordination</h3><p>We coordinate the approval applications needed to move the project forward, without making guarantees about approval outcomes or timing.</p></article></div></div></section>
      <section className="service-feature service-feature--reverse section section--dark" aria-labelledby="design-consultation-title"><div className="section-shell service-feature__grid"><div className="service-feature__image"><img src={designConsultImage} alt="Design consultation for a residential property development" /></div><div><p className="section-kicker">A CONNECTED START</p><h2 id="design-consultation-title">Plans that connect<br /><em>to the next stage.</em></h2><p className="service-copy">Because our design team works with the civil and construction teams from the outset, the plans are prepared with the wider development journey in mind.</p><Link className="text-link text-link--light" to="/contact">Discuss your design project <span aria-hidden="true">↗</span></Link></div></div></section>
      <FinalCta />
    </main>
    <Footer />
  </>
}

function DemolitionPage() {
  return <>
    <Header />
    <main className="service-detail-page">
      <section className="page-hero service-detail-hero" aria-labelledby="demolition-title"><img src={demolitionImage} alt="Residential building demolition and site preparation" /><div className="page-hero__overlay" /><div className="section-shell page-hero__content"><p className="eyebrow">02 · DEMOLITION</p><h1 id="demolition-title">Prepare the site<br /><em>for what comes next.</em></h1><p>Safe, coordinated site preparation for the new development.</p></div></section>
      <section className="service-detail-intro section" aria-labelledby="demolition-intro-title"><div className="section-shell service-detail-intro__grid"><div><p className="section-kicker">DEMOLITION</p><h2 id="demolition-intro-title">A clear site for<br /><em>the next stage.</em></h2></div><div className="service-lead"><p>Our demolition team prepares the site for the new development. We manage service disconnections, remove existing buildings, slabs and footings, and clear designated trees and stumps. We also coordinate asbestos removal where required and organise waste disposal and site clean-up.</p></div></div></section>
      <section className="service-feature section section--soft" aria-labelledby="disconnections-title"><div className="section-shell service-feature__grid"><div className="service-feature__image"><img src={demolitionSafetyImage} alt="Demolition site safety and preparation work" /></div><div><p className="section-kicker">SERVICE DISCONNECTIONS</p><h2 id="disconnections-title">Plan the site<br /><em>before work begins.</em></h2><p className="service-copy">We coordinate the required service disconnections and prepare the site for the demolition work that follows.</p></div></div></section>
      <section className="service-detail-points section" aria-labelledby="demolition-work-title"><div className="section-shell"><div className="section-heading"><div><p className="section-kicker">SITE PREPARATION</p><h2 id="demolition-work-title">Remove what is<br /><em>in the way.</em></h2></div><p>Each part of the existing site is prepared for the approved development ahead.</p></div><div className="service-point-grid"><article className="service-point"><span>01</span><h3>Building and structural demolition</h3><p>We remove existing buildings and structures as part of the site preparation for the new development.</p></article><article className="service-point"><span>02</span><h3>Slab and footing removal</h3><p>Existing slabs and footings are removed so the site can be prepared for the next stage of work.</p></article><article className="service-point"><span>03</span><h3>Tree and stump clearance</h3><p>We clear designated trees and stumps where required as part of the approved site preparation.</p></article></div></div></section>
      <section className="service-feature service-feature--reverse section section--dark" aria-labelledby="clear-site-title"><div className="section-shell service-feature__grid"><div className="service-feature__image"><img src={demolitionClearanceImage} alt="Cleared residential demolition site" /></div><div><p className="section-kicker">CLEAR AND READY</p><h2 id="clear-site-title">Leave the site<br /><em>ready for civil works.</em></h2><p className="service-copy">Where required, we coordinate asbestos removal and organise waste disposal and site clean-up so the site is ready for the next stage of the development.</p><Link className="text-link text-link--light" to="/contact">Discuss your demolition project <span aria-hidden="true">↗</span></Link></div></div></section>
      <FinalCta />
    </main>
    <Footer />
  </>
}

function CivilWorksPage() {
  const civilPoints = [
    ['01', 'Excavation and earthworks', 'We shape and prepare the land through excavation and earthworks for the development ahead.'],
    ['02', 'Cut and fill', 'Cut and fill works help shape the site around the development requirements and approved plans.'],
    ['03', 'Compaction', 'We carry out compaction as part of preparing the land and infrastructure for the next stage.'],
    ['04', 'Retaining walls', 'Retaining walls are included where required to support the site and its development layout.'],
    ['05', 'Stormwater drainage', 'We install stormwater drainage to support the development infrastructure and site requirements.'],
    ['06', 'Driveways and access', 'We carry out driveway and access works so the site is prepared for the next stage.'],
    ['07', 'Water and sewer coordination', 'We coordinate water and sewer connections so each lot is ready for the next stage.'],
  ]

  return <>
    <Header />
    <main className="service-detail-page">
      <section className="page-hero service-detail-hero" aria-labelledby="civil-title"><img src={civilImage} alt="Civil works and drainage installation for property development" /><div className="page-hero__overlay" /><div className="section-shell page-hero__content"><p className="eyebrow">03 · CIVIL WORKS</p><h1 id="civil-title">Shape the land<br /><em>for what comes next.</em></h1><p>Preparing the land and infrastructure for the next stage of development.</p></div></section>
      <section className="service-detail-intro section" aria-labelledby="civil-intro-title"><div className="section-shell service-detail-intro__grid"><div><p className="section-kicker">CIVIL WORKS</p><h2 id="civil-intro-title">Prepare the site<br /><em>to move forward.</em></h2></div><div className="service-lead"><p>Our civil team shapes the land and installs the infrastructure the development needs. We carry out excavation, cut and fill, compaction, retaining walls, stormwater drainage, driveways and access works. We also coordinate water and sewer connections so each lot is ready for the next stage.</p></div></div></section>
      <section className="service-feature section section--soft" aria-labelledby="civil-preparation-title"><div className="section-shell service-feature__grid"><div className="service-feature__image"><img src={civilSurveyImage} alt="Site survey and civil works planning" /></div><div><p className="section-kicker">LAND PREPARATION</p><h2 id="civil-preparation-title">Shape the site<br /><em>around the development.</em></h2><p className="service-copy">Our civil team works with the site requirements and approved plans to prepare the land, install the required infrastructure and coordinate the connections needed for the next stage.</p></div></div></section>
      <section className="service-detail-points section" aria-labelledby="civil-services-title"><div className="section-shell"><div className="section-heading"><div><p className="section-kicker">OUR CIVIL WORKS SERVICE</p><h2 id="civil-services-title">Land, access<br /><em>and infrastructure.</em></h2></div><p>Connected civil works to prepare the development for construction.</p></div><div className="service-point-grid service-point-grid--seven">{civilPoints.map(([number, title, description]) => <article className="service-point" key={number}><span>{number}</span><h3>{title}</h3><p>{description}</p></article>)}</div></div></section>
      <section className="service-feature service-feature--reverse section section--dark" aria-labelledby="civil-connections-title"><div className="section-shell service-feature__grid"><div className="service-feature__image"><img src={civilInfrastructureImage} alt="Civil infrastructure construction work" /></div><div><p className="section-kicker">CONNECTED INFRASTRUCTURE</p><h2 id="civil-connections-title">Ready for the<br /><em>next stage.</em></h2><p className="service-copy">From earthworks and drainage through to access, water and sewer coordination, our civil team prepares the infrastructure the development needs.</p><Link className="text-link text-link--light" to="/contact">Discuss your civil works project <span aria-hidden="true">↗</span></Link></div></div></section>
      <FinalCta />
    </main>
    <Footer />
  </>
}

function ConstructionPage() {
  const constructionPoints = [
    ['01', 'Approved plans and project coordination', 'We take the approved plans forward and coordinate the build with the wider development team.'],
    ['02', 'Slab and foundations', 'We manage the slab and foundation stage as the build gets underway.'],
    ['03', 'Framing and roofing', 'The building frame and roof take shape as construction progresses.'],
    ['04', 'Building services', 'Building services are coordinated as part of the construction process.'],
    ['05', 'Internal finishes', 'We manage the internal finishes that bring the approved plans through to completion.'],
    ['06', 'Trades and inspections coordination', 'We coordinate the trades and inspections throughout the build.'],
    ['07', 'Project handover', 'We oversee the build through to handover of the completed development.'],
  ]

  return <>
    <Header />
    <main className="service-detail-page">
      <section className="page-hero service-detail-hero" aria-labelledby="construction-title"><img src={constructionImage} alt="Residential construction project in progress" /><div className="page-hero__overlay" /><div className="section-shell page-hero__content"><p className="eyebrow">04 · CONSTRUCTION</p><h1 id="construction-title">Build the approved<br /><em>plans through to completion.</em></h1><p>Coordinated building and construction from the slab through to handover.</p></div></section>
      <section className="service-detail-intro section" aria-labelledby="construction-intro-title"><div className="section-shell service-detail-intro__grid"><div><p className="section-kicker">CONSTRUCTION</p><h2 id="construction-intro-title">From approved plans<br /><em>to handover.</em></h2></div><div className="service-lead"><p>Our building team takes the approved plans through to completion. We manage the slab, framing, roofing, services and internal finishes, coordinate the trades and inspections, and oversee the build through to handover. Because our builders work with our design and civil teams from the outset, they already know the site and the details behind the plans.</p></div></div></section>
      <section className="service-feature section section--soft" aria-labelledby="construction-coordination-title"><div className="section-shell service-feature__grid"><div className="service-feature__image"><img src={constructionScaffoldImage} alt="Residential construction scaffolding and building progress" /></div><div><p className="section-kicker">PROJECT COORDINATION</p><h2 id="construction-coordination-title">A build that starts<br /><em>with the full picture.</em></h2><p className="service-copy">Because our builders work with our design and civil teams from the outset, they already know the site and the details behind the approved plans.</p></div></div></section>
      <section className="service-detail-points section" aria-labelledby="construction-stages-title"><div className="section-shell"><div className="section-heading"><div><p className="section-kicker">OUR CONSTRUCTION SERVICE</p><h2 id="construction-stages-title">Build, coordinate<br /><em>and hand over.</em></h2></div><p>Construction managed across each stage, from foundations to the completed development.</p></div><div className="service-point-grid service-point-grid--seven">{constructionPoints.map(([number, title, description]) => <article className="service-point" key={number}><span>{number}</span><h3>{title}</h3><p>{description}</p></article>)}</div></div></section>
      <section className="service-feature service-feature--reverse section section--dark" aria-labelledby="construction-finish-title"><div className="section-shell service-feature__grid"><div className="service-feature__image"><img src={constructionFinishImage} alt="Finished residential home exterior" /></div><div><p className="section-kicker">THROUGH TO HANDOVER</p><h2 id="construction-finish-title">The detail behind<br /><em>the finished home.</em></h2><p className="service-copy">From the slab, framing and roofing through to services, internal finishes and inspections, we oversee the build through to handover.</p><Link className="text-link text-link--light" to="/contact">Discuss your construction project <span aria-hidden="true">↗</span></Link></div></div></section>
      <FinalCta />
    </main>
    <Footer />
  </>
}

function PropertySalesPage() {
  const salesPoints = [
    ['01', 'Property marketing', 'We bring finished homes or lots to market with a considered marketing approach.'],
    ['02', 'Pricing and marketing strategy', 'We develop a pricing and marketing strategy around the property and the project requirements.'],
    ['03', 'Property listings', 'We prepare the listing information so buyers can understand what has been designed, built and included.'],
    ['04', 'Buyer enquiries', 'We handle buyer enquiries and provide information about the finished homes or lots.'],
    ['05', 'Property inspections', 'We coordinate property inspections as part of bringing the development to market.'],
    ['06', 'Sales negotiations', 'We negotiate offers as part of the property sales process.'],
    ['07', 'Off-the-Plan Marketing', 'Where applicable, off-the-plan marketing is included within our Property Sales division.'],
  ]

  return <>
    <Header />
    <main className="service-detail-page">
      <section className="page-hero service-detail-hero" aria-labelledby="sales-title"><img src={salesHomeImage} alt="Modern residential property prepared for sale" /><div className="page-hero__overlay" /><div className="section-shell page-hero__content"><p className="eyebrow">05 · PROPERTY SALES</p><h1 id="sales-title">Bring the finished<br /><em>development to market.</em></h1><p>In-house property sales and off-the-plan marketing where applicable.</p></div></section>
      <section className="service-detail-intro section" aria-labelledby="sales-intro-title"><div className="section-shell service-detail-intro__grid"><div><p className="section-kicker">PROPERTY SALES</p><h2 id="sales-intro-title">The team behind<br /><em>what was built.</em></h2></div><div className="service-lead"><p>Our in-house property sales team brings the finished homes or lots to market. We develop a pricing and marketing strategy, prepare the listing, handle buyer enquiries and inspections, and negotiate offers. Buyers can speak with a team that knows what was designed, what was built and what's included.</p></div></div></section>
      <section className="service-feature section section--soft" aria-labelledby="sales-strategy-title"><div className="section-shell service-feature__grid"><div className="service-feature__image"><img src={salesStrategyImage} alt="Residential property listing and marketing preparation" /></div><div><p className="section-kicker">IN-HOUSE PROPERTY SALES</p><h2 id="sales-strategy-title">A connected marketing<br /><em>and sales strategy.</em></h2><p className="service-copy">Our sales team works with the details behind the development, helping prepare the listing, respond to enquiries and coordinate inspections with an understanding of what was designed, built and included.</p></div></div></section>
      <section className="service-detail-points section" aria-labelledby="sales-services-title"><div className="section-shell"><div className="section-heading"><div><p className="section-kicker">PROPERTY SALES SERVICE</p><h2 id="sales-services-title">From listing<br /><em>to negotiation.</em></h2></div><p>Property sales and marketing activities connected to the completed development.</p></div><div className="service-point-grid service-point-grid--seven">{salesPoints.map(([number, title, description]) => <article className="service-point" key={number}><span>{number}</span><h3>{title}</h3><p>{description}</p></article>)}</div></div></section>
      <section className="service-feature service-feature--reverse section section--dark" aria-labelledby="off-plan-title"><div className="section-shell service-feature__grid"><div className="service-feature__image"><img src={salesDuskImage} alt="Modern home prepared for property marketing" /></div><div><p className="section-kicker">OFF-THE-PLAN MARKETING</p><h2 id="off-plan-title">Property Sales,<br /><em>from the start.</em></h2><p className="service-copy">Off-the-plan marketing belongs within our Property Sales division. Where applicable, we support the marketing of the development before completion, subject to the confirmed project and applicable arrangements.</p><Link className="text-link text-link--light" to="/contact">Discuss your property sales project <span aria-hidden="true">↗</span></Link></div></div></section>
      <FinalCta />
    </main>
    <Footer />
  </>
}

function ProjectsPage() {
  const demoProjects = [
    { image: project01, number: '01', title: 'Demo Residence One', location: 'Sample Location, Queensland', type: 'Residential Development', status: 'Demo status: Concept' },
    { image: project02, number: '02', title: 'Demo Residence Two', location: 'Sample Location, Brisbane', type: 'Multi-Dwelling Development', status: 'Demo status: In progress' },
    { image: project03, number: '03', title: 'Demo Homes Collection', location: 'Sample Location, South East Queensland', type: 'New Homes', status: 'Demo status: Completed' },
    { image: project04, number: '04', title: 'Demo Garden Residences', location: 'Sample Location, Queensland', type: 'Residential Development', status: 'Demo status: Concept' },
    { image: project05, number: '05', title: 'Demo Courtyard Homes', location: 'Sample Location, Brisbane', type: 'Multi-Dwelling Development', status: 'Demo status: In progress' },
    { image: project06, number: '06', title: 'Demo Modern Living', location: 'Sample Location, Queensland', type: 'Residential Development', status: 'Demo status: Concept' },
  ]

  return <>
    <Header />
    <main className="projects-page">
      <section className="page-hero page-hero--projects" aria-labelledby="projects-title"><div className="page-hero__solid" /><div className="section-shell page-hero__content"><p className="eyebrow">OUR WORK</p><h1 id="projects-title">Our<br /><em>Projects.</em></h1><p>Genuine property development projects will be showcased here once approved project content is available.</p></div></section>
      <section className="projects-demo-notice"><div className="section-shell"><strong>DEMO CONTENT ONLY — REPLACE BEFORE LAUNCH</strong><p>The project names, locations, descriptions, statuses and images below are sample content for layout testing. Do not publish these as YN Property Development projects until genuine details and image approval are confirmed.</p></div></section>
      <section className="projects-grid-section section" aria-labelledby="project-gallery-title"><div className="section-shell"><div className="section-heading"><div><p className="section-kicker">PROJECT PORTFOLIO DEMO</p><h2 id="project-gallery-title">Selected<br /><em>development work.</em></h2></div><p>Replace this demo content with approved project information before the website launch.</p></div><div className="projects-grid">{demoProjects.map((project) => <article className="project-card" key={project.number}><div className="project-card__image"><img src={project.image} alt={`${project.title} demo residential development visual`} /><span>{project.number}</span></div><div className="project-card__body"><p className="project-card__type">{project.type}</p><h3>{project.title}</h3><p className="project-card__location">{project.location}</p><p className="project-card__description">Demo project description — replace with the approved project overview before launch.</p><p className="project-card__status">{project.status}</p></div></article>)}</div></div></section>
      <FinalCta />
    </main>
    <Footer />
  </>
}

function ContactPage() {
  const [form, setForm] = useState({ fullName: '', phone: '', email: '', service: '', location: '', details: '' })
  const [errors, setErrors] = useState({})
  const [status, setStatus] = useState('')

  const updateField = (event) => {
    const { name, value } = event.target
    setForm((current) => ({ ...current, [name]: value }))
    setErrors((current) => ({ ...current, [name]: '' }))
    setStatus('')
  }

  const handleSubmit = (event) => {
    event.preventDefault()
    const nextErrors = {}
    if (!form.fullName.trim()) nextErrors.fullName = 'Please enter your full name.'
    if (!/^\+?[0-9 ()-]{8,}$/.test(form.phone.trim())) nextErrors.phone = 'Please enter a valid phone number.'
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email.trim())) nextErrors.email = 'Please enter a valid email address.'
    if (!form.service) nextErrors.service = 'Please select a service.'
    if (!form.location.trim()) nextErrors.location = 'Please enter the project location.'
    if (!form.details.trim()) nextErrors.details = 'Please tell us about your project.'
    setErrors(nextErrors)
    if (Object.keys(nextErrors).length === 0) setStatus('Your enquiry details are ready. Secure form delivery will be connected once the approved email service is configured.')
  }

  return <>
    <Header />
    <main className="contact-page">
      <section className="page-hero page-hero--contact" aria-labelledby="contact-page-title"><img src={salesImage} alt="Modern residential property development" /><div className="page-hero__overlay" /><div className="section-shell page-hero__content"><p className="eyebrow">START A CONVERSATION</p><h1 id="contact-page-title">Contact YN Property<br /><em>Development.</em></h1><p>Tell us about your land, plans and project requirements.</p></div></section>

      <section className="contact-details section" aria-labelledby="contact-details-title"><div className="section-shell contact-details__grid"><div><p className="section-kicker">GET IN TOUCH</p><h2 id="contact-details-title">Let's discuss<br /><em>your project.</em></h2><p className="contact-details__intro">Have a property development project in mind? Get in touch with YN Property Development to discuss your land, plans and project requirements.</p></div><div className="contact-info"><div className="contact-info__item"><span className="contact-info__icon" aria-hidden="true">☎</span><div><p className="contact-info__label">PHONE</p><a href="tel:0431270377">0431 270 377</a></div></div><div className="contact-info__item"><span className="contact-info__icon" aria-hidden="true">✉</span><div><p className="contact-info__label">EMAIL</p><a href="mailto:ynpropertydevelopment@gmail.com">ynpropertydevelopment@gmail.com</a></div></div><div className="contact-info__item"><span className="contact-info__icon" aria-hidden="true">⌖</span><div><p className="contact-info__label">ADDRESS</p><address>84 Browns Plains Rd,<br />Browns Plains, Brisbane QLD 4118,<br />Australia.</address><a className="contact-map-link" href="https://www.google.com/maps/search/?api=1&query=84+Browns+Plains+Rd+Browns+Plains+QLD+4118+Australia" target="_blank" rel="noreferrer">Open in Google Maps <span aria-hidden="true">↗</span></a></div></div></div></div></section>

      <section className="enquiry-section section section--dark" aria-labelledby="enquiry-title"><div className="section-shell enquiry-grid"><div className="enquiry-intro"><p className="section-kicker">PROJECT ENQUIRY</p><h2 id="enquiry-title">Tell us about<br /><em>your development.</em></h2><p>Complete the form and provide as much detail as you can about your land, plans and project requirements.</p><p className="enquiry-note">Your information will only be used to respond to your project enquiry. It will not be added to marketing communications without appropriate consent.</p></div><form className="enquiry-form" onSubmit={handleSubmit} noValidate><div className="form-row"><FormField label="Full Name" name="fullName" value={form.fullName} onChange={updateField} error={errors.fullName} /><FormField label="Phone Number" name="phone" type="tel" value={form.phone} onChange={updateField} error={errors.phone} /></div><div className="form-row"><FormField label="Email Address" name="email" type="email" value={form.email} onChange={updateField} error={errors.email} /><div className="form-field"><label htmlFor="service">Service Required <span>*</span></label><select id="service" name="service" value={form.service} onChange={updateField} aria-invalid={Boolean(errors.service)}><option value="">Select a service</option><option>Design</option><option>Demolition</option><option>Civil Works</option><option>Construction</option><option>Property Sales</option><option>Complete Property Development</option><option>Other</option></select>{errors.service && <small>{errors.service}</small>}</div></div><FormField label="Project Location" name="location" value={form.location} onChange={updateField} error={errors.location} /><div className="form-field"><label htmlFor="details">Project Details <span>*</span></label><textarea id="details" name="details" rows="6" value={form.details} onChange={updateField} aria-invalid={Boolean(errors.details)} placeholder="Tell us about your land, plans and project requirements." />{errors.details && <small>{errors.details}</small>}</div><div className="form-consent"><span aria-hidden="true">✓</span><p>By submitting this form, you acknowledge our <Link to="/privacy-policy">Privacy Policy</Link>.</p></div><button className="button button--primary form-submit" type="submit">Submit Project Enquiry <span aria-hidden="true">↗</span></button>{status && <p className="form-status" role="status">{status}</p>}</form></div></section>

      <FinalCta />
    </main>
    <Footer />
  </>
}

function FormField({ label, name, type = 'text', value, onChange, error }) { return <div className="form-field"><label htmlFor={name}>{label} <span>*</span></label><input id={name} name={name} type={type} value={value} onChange={onChange} aria-invalid={Boolean(error)} />{error && <small>{error}</small>}</div> }

function ServicesOverviewPage() {
  return <>
    <Header />
    <main className="services-overview-page">
      <section className="page-hero page-hero--services" aria-labelledby="services-page-title"><img src={civilImage} alt="Property development civil works and site preparation" /><div className="page-hero__overlay" /><div className="section-shell page-hero__content"><p className="eyebrow">WHAT WE DO</p><h1 id="services-page-title">Our Core<br /><em>Services.</em></h1><p>Five connected divisions working together across the complete property development journey.</p></div></section>
      <section className="services-overview-intro section" aria-labelledby="services-overview-intro-title"><div className="section-shell services-overview-intro__grid"><div><p className="section-kicker">PROPERTY DEVELOPMENT, ALL IN-HOUSE</p><h2 id="services-overview-intro-title">One team for<br /><em>every stage.</em></h2></div><div className="about-copy"><p>YN Property Development manages the property development journey from the first idea for a block of land through to the sale of the finished property.</p><p>Our five core divisions work together from the start, giving you one point of contact throughout the project and a connected team across every stage.</p></div></div></section>
      <ServicesSection />
      <ProcessSection />
      <section className="services-overview-contact section section--soft" aria-labelledby="services-contact-title"><div className="section-shell services-overview-contact__grid"><div><p className="section-kicker">READY TO START?</p><h2 id="services-contact-title">Discuss your<br /><em>development.</em></h2></div><div className="about-copy"><p>Whether you are at the first idea stage or already have plans in place, talk to YN Property Development about your land, project requirements and next steps.</p><Link className="button button--dark" to="/project-enquiry">Discuss Your Project <span aria-hidden="true">↗</span></Link></div></div></section>
    </main>
    <Footer />
  </>
}

const propertyApiRoot = import.meta.env.VITE_PROPERTY_API_BASE || 'https://yn-property-development-server.onrender.com/api/property-development'
const serviceQuestionOptions = {
  Design: ['New Residential Home Design', 'Duplex / Dual Occupancy Design', 'Multi-Dwelling Development Design', 'Subdivision / Land Development Design', 'Site Planning & Layout', 'Architectural Plans', 'Other'],
  Demolition: ['Residential House Demolition', 'Commercial Building Demolition', 'Partial Demolition', 'Garage / Shed Removal', 'Concrete Slab / Footing Removal', 'Site Clearing', 'Other'],
  'Civil Works': ['Subdivision & Land Development', 'Site Preparation & Earthworks', 'Land Clearing & Excavation', 'Cut & Fill', 'Retaining Walls', 'Stormwater Drainage', 'Driveways & Access Works', 'Water & Sewer Connections', 'Other'],
  Construction: ['New Residential Home Construction', 'Duplex / Dual Occupancy Construction', 'Multi-Residential Construction', 'Commercial Construction', 'Complete Construction', 'Construction Project Management', 'Construction Completion', 'Other'],
  'Property Sales': ['Residential Property Sales', 'New Development Sales', 'Off-the-Plan Marketing', 'Development / Land Sales', 'Subdivision Lot Sales', 'Property Marketing & Promotion', 'Other'],
}
const enquiryTimelineOptions = ['As soon as possible', 'Within 1 month', 'Within 1–3 months', 'Within 3–6 months', 'Within 6–12 months', 'More than 12 months', 'Just planning / Getting quotes', 'Not sure yet']
const enquiryFileTypes = '.pdf,.jpg,.jpeg,.png,.webp,.doc,.docx'
const maxEnquiryFileSize = 20 * 1024 * 1024

function PropertyEnquiryPage() {
  const [form, setForm] = useState({ fullName: '', email: '', phone: '', services: {}, location: '', timeline: '', additionalInformation: '', privacyConsent: false, website: '' })
  const [files, setFiles] = useState([])
  const [errors, setErrors] = useState({})
  const [message, setMessage] = useState('')
  const [submitting, setSubmitting] = useState(false)
  const [successOpen, setSuccessOpen] = useState(false)
  const submitLock = useRef(false)

  const update = (name, value) => setForm((current) => ({ ...current, [name]: value }))
  const selectedServices = Object.entries(form.services).filter(([, value]) => value?.selected).map(([name]) => name)
  const toggleService = (name) => setForm((current) => ({ ...current, services: { ...current.services, [name]: { ...(current.services[name] || {}), selected: !current.services[name]?.selected, selections: current.services[name]?.selections || [], otherDescription: current.services[name]?.otherDescription || '' } } }))
  const toggleOption = (service, option) => setForm((current) => { const currentService = current.services[service] || {}; const selections = currentService.selections || []; const next = selections.includes(option) ? selections.filter((item) => item !== option) : [...selections, option]; return { ...current, services: { ...current.services, [service]: { ...currentService, selected: true, selections: next } } } })
  const focusFirstValidationError = (validationErrors) => { const firstError = ['fullName', 'phone', 'email', 'services', 'location', 'privacyConsent'].find((field) => validationErrors[field]); if (!firstError) return; window.requestAnimationFrame(() => { const target = firstError === 'services' ? document.querySelector('#service-selector') : document.querySelector(`[name="${firstError}"]`); if (!target) return; target.scrollIntoView({ behavior: 'smooth', block: 'center' }); if (typeof target.focus === 'function') target.focus({ preventScroll: true }) }) }
  const submit = async (event) => {
    event.preventDefault()
    if (submitLock.current) return
    const next = {}
    if (!form.fullName.trim()) next.fullName = 'Full name is required.'
    if (!/^\+?[0-9 ()-]{8,}$/.test(form.phone.trim())) next.phone = 'Valid phone number is required.'
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email.trim())) next.email = 'Valid email is required.'
    if (!selectedServices.length) next.services = 'Select at least one service.'
    if (!form.location.trim()) next.location = 'Project suburb, location or address is required.'
    if (!form.privacyConsent) next.privacyConsent = 'Please accept the privacy notice to continue.'
    setErrors(next)
    if (Object.keys(next).length) { focusFirstValidationError(next); return }
    submitLock.current = true; setSubmitting(true); setMessage('')
    try {
      const payload = { customer: { fullName: form.fullName.trim(), email: form.email.trim(), phone: form.phone.trim() }, services: selectedServices.map((name) => ({ name, selections: form.services[name]?.selections || [], otherDescription: form.services[name]?.otherDescription || '' })), project: { location: form.location.trim(), timeline: form.timeline, additionalInformation: form.additionalInformation.trim() }, privacyConsent: true, website: form.website }
      const data = new FormData(); data.append('payload', JSON.stringify(payload)); files.forEach((file) => data.append('projectFiles', file))
      const response = await fetch(`${propertyApiRoot}/enquiries`, { method: 'POST', body: data }); const result = await response.json(); if (!response.ok) throw new Error(result.error || 'Submission failed.')
      setMessage(`Thank You for Your Enquiry! Thank you for contacting YN Property Development. Your enquiry has been successfully submitted. Our team will review your details and contact you. Reference: ${result.enquiryReference}`); setSuccessOpen(true); setForm({ fullName: '', email: '', phone: '', services: {}, location: '', timeline: '', additionalInformation: '', privacyConsent: false, website: '' }); setFiles([]); setErrors({})
    } catch (error) { setMessage(error.message); submitLock.current = false } finally { setSubmitting(false) }
  }
  const addFiles = (event) => { const chosen = Array.from(event.target.files || []); const invalid = chosen.find((file) => file.size > maxEnquiryFileSize); if (invalid) { setErrors((current) => ({ ...current, files: `${invalid.name} is larger than 20 MB.` })); event.target.value = ''; return } const next = [...files, ...chosen].slice(0, 10); setFiles(next); setErrors((current) => ({ ...current, files: '' })); event.target.value = '' }
  const removeFile = (index) => setFiles((current) => current.filter((_, fileIndex) => fileIndex !== index))

  return <><Header /><main className="enquiry-page"><section className="page-hero page-hero--enquiry"><div className="page-hero__solid" /><div className="section-shell page-hero__content"><p className="eyebrow">PROJECT ENQUIRY</p><h1>Tell us about<br /><em>your project.</em></h1><p>Share the essentials and we will be in touch to discuss your requirements.</p></div></section><section className="enquiry-wizard section"><div className="section-shell"><form className="wizard-form enquiry-form--final" onSubmit={submit} noValidate><p className="section-kicker">START A CONVERSATION</p><h2>Your project enquiry</h2><p className="wizard-help">Complete the short form below. Select one or more services to reveal only the relevant questions.</p><div className="form-row"><FormField label="Full Name" name="fullName" value={form.fullName} onChange={(event) => update('fullName', event.target.value)} error={errors.fullName} /><FormField label="Phone Number" name="phone" type="tel" value={form.phone} onChange={(event) => update('phone', event.target.value)} error={errors.phone} /></div><FormField label="Email Address" name="email" type="email" value={form.email} onChange={(event) => update('email', event.target.value)} error={errors.email} /><div className="form-field"><label>Select Your Service <span>*</span></label><div id="service-selector" className="service-selector service-selector--final" tabIndex="-1" aria-invalid={Boolean(errors.services)}>{services.map((service) => <button className={`service-selector__item${form.services[service.label]?.selected ? ' is-selected' : ''}`} type="button" key={service.label} onClick={() => toggleService(service.label)} aria-pressed={Boolean(form.services[service.label]?.selected)}><span>{form.services[service.label]?.selected ? '✓' : service.number}</span>{service.label}</button>)}</div>{errors.services && <small className="wizard-error">{errors.services}</small>}</div>{selectedServices.map((service) => <fieldset className="dynamic-service" key={service}><legend>{service}</legend><div className="option-grid">{serviceQuestionOptions[service].map((option) => <label className="option-check" key={option}><input type="checkbox" checked={form.services[service]?.selections?.includes(option) || false} onChange={() => toggleOption(service, option)} /><span>{option}</span></label>)}</div>{form.services[service]?.selections?.includes('Other') && <input className="dynamic-other" aria-label={`Other ${service} requirements`} placeholder={`Describe your ${service.toLowerCase()} requirements`} value={form.services[service]?.otherDescription || ''} onChange={(event) => setForm((current) => ({ ...current, services: { ...current.services, [service]: { ...current.services[service], otherDescription: event.target.value } } }))} />}</fieldset>)}<FormField label="Project Suburb / Location / Address" name="location" value={form.location} onChange={(event) => update('location', event.target.value)} error={errors.location} /><div className="form-field"><label htmlFor="timeline">When are you planning to start your project or require our service?</label><select id="timeline" value={form.timeline} onChange={(event) => update('timeline', event.target.value)}><option value="">Select an option (optional)</option>{enquiryTimelineOptions.map((option) => <option key={option}>{option}</option>)}</select></div><div className="form-field"><label htmlFor="additionalInformation">Additional Information</label><textarea id="additionalInformation" rows="5" value={form.additionalInformation} onChange={(event) => update('additionalInformation', event.target.value)} placeholder="Tell us anything else about your project requirements (optional)." /></div><div className="form-field"><label className="file-drop" htmlFor="projectFiles"><input id="projectFiles" type="file" multiple accept={enquiryFileTypes} onChange={addFiles} />Upload plans, drawings or site photos <small>Optional · Up to 10 files · 20 MB each · PDF, JPG, JPEG, PNG, WEBP, DOC or DOCX</small></label>{errors.files && <small className="wizard-error">{errors.files}</small>}</div>{files.length > 0 && <div className="file-list">{files.map((file, index) => <div key={`${file.name}-${index}`}><span>{file.name} · {(file.size / 1024 / 1024).toFixed(2)} MB</span><button type="button" onClick={() => removeFile(index)}>Remove</button></div>)}</div>}<label className="privacy-check"><input name="privacyConsent" type="checkbox" checked={form.privacyConsent} onChange={(event) => update('privacyConsent', event.target.checked)} /><span>Your information will be used only to respond to your enquiry and discuss the services you request, in accordance with our <Link to="/privacy-policy">Privacy Policy</Link>.</span></label>{errors.privacyConsent && <small className="wizard-error">{errors.privacyConsent}</small>}<input className="form-honeypot" tabIndex="-1" autoComplete="off" aria-hidden="true" value={form.website} onChange={(event) => update('website', event.target.value)} /><button className="button button--dark form-submit" type="submit" disabled={submitting}>{submitting ? 'Submitting…' : 'Submit Enquiry'} <span aria-hidden="true">↗</span></button>{message && <p className="form-status" role="status">{message}</p>}</form></div></section></main><Footer />{successOpen && <EnquirySuccessModal message={message} onClose={() => setSuccessOpen(false)} />}</>
}

function EnquirySuccessModal({ message, onClose }) {
  useEffect(() => {
    const handleKeyDown = (event) => { if (event.key === 'Escape') onClose() }
    document.addEventListener('keydown', handleKeyDown)
    return () => document.removeEventListener('keydown', handleKeyDown)
  }, [onClose])
  return <div className="success-modal" role="presentation" onMouseDown={(event) => { if (event.target === event.currentTarget) onClose() }}><div className="success-modal__dialog" role="dialog" aria-modal="true" aria-labelledby="enquiry-success-title"><button className="success-modal__close" type="button" onClick={onClose} aria-label="Close confirmation">×</button><span className="success-modal__mark" aria-hidden="true">✓</span><p className="section-kicker">ENQUIRY RECEIVED</p><h2 id="enquiry-success-title">Thank You for<br /><em>Your Enquiry!</em></h2><p>{message.replace('Thank You for Your Enquiry! ', '')}</p><div className="success-modal__actions"><button className="button button--outline-dark" type="button" onClick={onClose}>Close</button><Link className="button button--dark" to="/" onClick={onClose}>Return Home <span aria-hidden="true">↗</span></Link></div></div></div>
}

function AdminEnquiryDetails({ item, apiRoot, changeStatus }) {
  return <div className="admin-enquiry-details"><div className="admin-detail-grid"><div><p className="admin-detail-label">CUSTOMER DETAILS</p><p><strong>{item.customer?.fullName || '—'}</strong><br />{item.customer?.phone || '—'}<br /><a href={`mailto:${item.customer?.email || ''}`}>{item.customer?.email || '—'}</a></p></div><div><p className="admin-detail-label">PROJECT DETAILS</p><p><strong>Location:</strong> {item.project?.location || '—'}<br /><strong>Timeline:</strong> {item.project?.timeline || 'Not provided'}<br /><strong>Privacy consent:</strong> {item.privacyConsent ? 'Accepted' : 'Not accepted'}</p></div><div><p className="admin-detail-label">EMAIL NOTIFICATION</p><p><strong>Status:</strong> {item.emailNotificationStatus || 'pending'}<br />{item.emailNotificationSentAt ? <>Sent: {new Date(item.emailNotificationSentAt).toLocaleString()}</> : 'Not sent'}{item.emailNotificationError && <><br /><span className="admin-detail-error">Error: {item.emailNotificationError}</span></>}</p></div></div><div className="admin-detail-block"><p className="admin-detail-label">SELECTED SERVICES & REQUIREMENTS</p>{item.services?.length ? item.services.map((service) => <div className="admin-service-detail" key={service.name}><strong>{service.name}</strong>{service.selections?.length ? <ul>{service.selections.map((selection) => <li key={selection}>{selection}</li>)}</ul> : <span>Service selected without a specific option.</span>}{service.otherDescription && <p><strong>Other requirement:</strong> {service.otherDescription}</p>}</div>) : <p>—</p>}</div><div className="admin-detail-block"><p className="admin-detail-label">ADDITIONAL INFORMATION</p><p className="admin-detail-copy">{item.project?.additionalInformation || 'No additional information provided.'}</p></div><div className="admin-detail-block"><p className="admin-detail-label">UPLOADED FILES</p>{item.files?.length ? <div className="admin-detail-files">{item.files.map((file) => <a className="admin-file-link" key={String(file.fileId)} href={`${apiRoot}/enquiries/${item._id}/files/${file.fileId}`} target="_blank" rel="noreferrer">{file.filename} · {file.contentType || 'file'} · {file.size ? `${(file.size / 1024 / 1024).toFixed(2)} MB` : 'size unavailable'}</a>)}</div> : <p>No files uploaded.</p>}</div><div className="admin-detail-actions"><span>Update status</span><select value={item.status} onChange={(event) => changeStatus(item._id, event.target.value)}><option>New</option><option>In Progress</option><option>Contacted</option><option>Closed</option></select></div></div>
}

function AdminDashboardPage() {
  const [loggedIn, setLoggedIn] = useState(false)
  const [login, setLogin] = useState({ email: '', password: '' })
  const [enquiries, setEnquiries] = useState([])
  const [selected, setSelected] = useState(null)
  const [search, setSearch] = useState('')
  const [statusFilter, setStatusFilter] = useState('All')
  const [serviceFilter, setServiceFilter] = useState('All')
  const [error, setError] = useState('')
  const apiRoot = propertyApiRoot.replace('/api/property-development', '')
  const loadEnquiries = async () => { const response = await fetch(`${apiRoot}/api/property-development/enquiries`, { credentials: 'include' }); if (response.ok) { const result = await response.json(); setEnquiries(result.enquiries || []); setLoggedIn(true) } }
  useEffect(() => { loadEnquiries() }, [])
  const handleLogin = async (event) => { event.preventDefault(); setError(''); const response = await fetch(`${apiRoot}/api/admin/login`, { method: 'POST', headers: { 'Content-Type': 'application/json' }, credentials: 'include', body: JSON.stringify(login) }); if (!response.ok) { setError('Invalid admin credentials.'); return } loadEnquiries() }
  const changeStatus = async (id, status) => { await fetch(`${apiRoot}/api/property-development/enquiries/${id}/status`, { method: 'PATCH', headers: { 'Content-Type': 'application/json' }, credentials: 'include', body: JSON.stringify({ status }) }); await loadEnquiries(); setSelected((current) => current?._id === id ? { ...current, status } : current) }
  const filteredEnquiries = enquiries.filter((item) => { const query = search.trim().toLowerCase(); const matchesSearch = !query || [item.enquiryReference, item.customer?.fullName, item.customer?.email, item.customer?.phone, item.project?.location].some((value) => value?.toLowerCase().includes(query)); const matchesStatus = statusFilter === 'All' || item.status === statusFilter; const matchesService = serviceFilter === 'All' || item.services?.some((service) => service.name === serviceFilter); return matchesSearch && matchesStatus && matchesService }).sort((a, b) => new Date(b.createdAt) - new Date(a.createdAt))
  const exportToExcel = () => { const rows = filteredEnquiries.map((item) => ({ 'Enquiry Reference': item.enquiryReference || '', 'Full Name': item.customer?.fullName || '', Phone: item.customer?.phone || '', Email: item.customer?.email || '', Services: item.services?.map((service) => service.name).join(', ') || '', 'Service Requirements': item.services?.map((service) => `${service.name}: ${(service.selections || []).join('; ') || 'Selected'}${service.otherDescription ? `; Other: ${service.otherDescription}` : ''}`).join(' | ') || '', Location: item.project?.location || '', Timeline: item.project?.timeline || '', 'Additional Information': item.project?.additionalInformation || '', 'Privacy Consent': item.privacyConsent ? 'Accepted' : 'Not accepted', Files: item.files?.map((file) => `${file.filename} (${file.contentType || 'file'}, ${file.size ? `${(file.size / 1024 / 1024).toFixed(2)} MB` : 'size unavailable'})`).join(' | ') || '', 'Email Notification': item.emailNotificationStatus || 'pending', 'Email Error': item.emailNotificationError || '', Status: item.status || '', 'Submitted At': item.createdAt ? new Date(item.createdAt).toLocaleString() : '', 'Updated At': item.updatedAt ? new Date(item.updatedAt).toLocaleString() : '' })); if (!rows.length) return; const worksheet = XLSX.utils.json_to_sheet(rows); const workbook = XLSX.utils.book_new(); XLSX.utils.book_append_sheet(workbook, worksheet, 'Enquiries'); XLSX.writeFile(workbook, `yn-property-enquiries-${new Date().toISOString().slice(0, 10)}.xlsx`) }
  if (!loggedIn) return <><main className="admin-shell"><div className="admin-login"><p className="section-kicker">YN PROPERTY DEVELOPMENT</p><h1>Admin<br /><em>Dashboard.</em></h1><form onSubmit={handleLogin}><FormField label="Admin Email" name="adminEmail" type="email" value={login.email} onChange={(event) => setLogin({ ...login, email: event.target.value })} /><FormField label="Password" name="adminPassword" type="password" value={login.password} onChange={(event) => setLogin({ ...login, password: event.target.value })} /><button className="button button--dark" type="submit">Sign In <span aria-hidden="true">↗</span></button>{error && <p className="wizard-error">{error}</p>}</form></div></main></>
  return <><main className="admin-shell"><div className="admin-header"><div><p className="section-kicker">YN PROPERTY DEVELOPMENT</p><h1>Enquiry <em>Dashboard.</em></h1><p className="admin-header__meta">Manage customer enquiries, project requirements and notification delivery.</p></div><div className="admin-header__actions"><button className="button button--dark" type="button" onClick={exportToExcel} disabled={!filteredEnquiries.length}>Export Excel <span aria-hidden="true">↓</span></button><Link className="button button--outline-dark" to="/">View Website</Link></div></div><div className="admin-summary admin-summary--five"><div><strong>{enquiries.length}</strong><span>Total enquiries</span></div><div><strong>{enquiries.filter((item) => item.status === 'New').length}</strong><span>New</span></div><div><strong>{enquiries.filter((item) => item.status === 'In Progress').length}</strong><span>In progress</span></div><div><strong>{enquiries.filter((item) => item.status === 'Contacted').length}</strong><span>Contacted</span></div><div className="admin-summary__warning"><strong>{enquiries.filter((item) => item.emailNotificationStatus === 'failed').length}</strong><span>Email failed</span></div></div><div className="admin-toolbar"><label className="admin-search"><span className="sr-only">Search enquiries</span><input value={search} onChange={(event) => setSearch(event.target.value)} placeholder="Search name, email, phone or reference" /></label><select value={statusFilter} onChange={(event) => setStatusFilter(event.target.value)} aria-label="Filter by status"><option>All</option><option>New</option><option>In Progress</option><option>Contacted</option><option>Closed</option></select><select value={serviceFilter} onChange={(event) => setServiceFilter(event.target.value)} aria-label="Filter by service"><option>All</option>{services.map((service) => <option key={service.label}>{service.label}</option>)}</select><button className="button button--outline-dark admin-refresh" type="button" onClick={loadEnquiries}>Refresh</button></div><div className="admin-results-meta">Showing {filteredEnquiries.length} of {enquiries.length} enquiries</div><div className="admin-table-wrap"><table className="admin-table admin-table--standard"><thead><tr><th>Reference</th><th>Customer</th><th>Services</th><th>Location</th><th>Submitted</th><th>Email</th><th>Status</th><th>Action</th></tr></thead><tbody>{filteredEnquiries.map((item) => <tr key={item._id}><td><strong>{item.enquiryReference}</strong></td><td><strong>{item.customer?.fullName || '—'}</strong><small>{item.customer?.phone || '—'}</small><small>{item.customer?.email || '—'}</small></td><td>{item.services?.map((service) => service.name).join(', ') || '—'}</td><td>{item.project?.location || '—'}</td><td>{item.createdAt ? new Date(item.createdAt).toLocaleString() : '—'}</td><td><span className={`admin-status admin-status--${item.emailNotificationStatus || 'pending'}`}>{item.emailNotificationStatus || 'pending'}</span></td><td><span className={`admin-status admin-status--${item.status?.toLowerCase().replaceAll(' ', '-')}`}>{item.status}</span></td><td><button className="admin-view-button" type="button" onClick={() => setSelected(item)}>View details <span aria-hidden="true">↗</span></button></td></tr>)}</tbody></table>{!filteredEnquiries.length && <p className="admin-empty">No enquiries match the current filters.</p>}</div></main>{selected && <div className="admin-drawer-backdrop" role="presentation" onMouseDown={(event) => { if (event.target === event.currentTarget) setSelected(null) }}><aside className="admin-drawer" role="dialog" aria-modal="true" aria-labelledby="admin-drawer-title"><div className="admin-drawer__header"><div><p className="section-kicker">ENQUIRY DETAILS</p><h2 id="admin-drawer-title">{selected.enquiryReference}</h2></div><button className="admin-drawer__close" type="button" onClick={() => setSelected(null)} aria-label="Close enquiry details">×</button></div><AdminEnquiryDetails item={selected} apiRoot={propertyApiRoot} changeStatus={changeStatus} /></aside></div>}</>
}

function LegacyAdminDashboardPage() {
  const [loggedIn, setLoggedIn] = useState(false)
  const [login, setLogin] = useState({ email: '', password: '' })
  const [enquiries, setEnquiries] = useState([])
  const [error, setError] = useState('')
  const loadEnquiries = async () => { const response = await fetch(`${propertyApiRoot.replace('/api/property-development', '')}/api/property-development/enquiries`, { credentials: 'include' }); if (response.ok) { const result = await response.json(); setEnquiries(result.enquiries || []); setLoggedIn(true) } }
  useEffect(() => { loadEnquiries() }, [])
  const handleLogin = async (event) => { event.preventDefault(); setError(''); const response = await fetch(`${propertyApiRoot.replace('/api/property-development', '')}/api/admin/login`, { method: 'POST', headers: { 'Content-Type': 'application/json' }, credentials: 'include', body: JSON.stringify(login) }); if (!response.ok) { setError('Invalid admin credentials.'); return } loadEnquiries() }
  const changeStatus = async (id, status) => { await fetch(`${propertyApiRoot.replace('/api/property-development', '')}/api/property-development/enquiries/${id}/status`, { method: 'PATCH', headers: { 'Content-Type': 'application/json' }, credentials: 'include', body: JSON.stringify({ status }) }); loadEnquiries() }
  if (!loggedIn) return <><main className="admin-shell"><div className="admin-login"><p className="section-kicker">YN PROPERTY DEVELOPMENT</p><h1>Admin<br /><em>Dashboard.</em></h1><form onSubmit={handleLogin}><FormField label="Admin Email" name="adminEmail" type="email" value={login.email} onChange={(event) => setLogin({ ...login, email: event.target.value })} /><FormField label="Password" name="adminPassword" type="password" value={login.password} onChange={(event) => setLogin({ ...login, password: event.target.value })} /><button className="button button--dark" type="submit">Sign In <span aria-hidden="true">↗</span></button>{error && <p className="wizard-error">{error}</p>}</form></div></main></>
  return <><main className="admin-shell"><div className="admin-header"><div><p className="section-kicker">YN PROPERTY DEVELOPMENT</p><h1>Enquiry <em>Dashboard.</em></h1></div><Link className="button button--outline-dark" to="/">View Website</Link></div><div className="admin-summary"><div><strong>{enquiries.length}</strong><span>Total enquiries</span></div><div><strong>{enquiries.filter((item) => item.status === 'New').length}</strong><span>New enquiries</span></div><div><strong>{enquiries.filter((item) => item.status === 'In Progress').length}</strong><span>In progress</span></div></div><div className="admin-table-wrap"><table className="admin-table"><thead><tr><th>Reference</th><th>Customer</th><th>Services</th><th>Location</th><th>Files</th><th>Submitted</th><th>Status</th></tr></thead><tbody>{enquiries.map((item) => <tr key={item._id}><td>{item.enquiryReference}</td><td><strong>{item.customer?.fullName}</strong><small>{item.customer?.email}</small></td><td>{item.services?.map((service) => service.name).join(', ')}</td><td>{item.project?.location || `${item.project?.suburb || ''} ${item.project?.postcode || ''}`}</td><td>{item.files?.length ? item.files.map((file) => <a className="admin-file-link" key={String(file.fileId)} href={`${propertyApiRoot}/enquiries/${item._id}/files/${file.fileId}`} target="_blank" rel="noreferrer">{file.filename}</a>) : '—'}</td><td>{new Date(item.createdAt).toLocaleDateString()}</td><td><select value={item.status} onChange={(event) => changeStatus(item._id, event.target.value)}><option>New</option><option>In Progress</option><option>Contacted</option><option>Closed</option></select></td></tr>)}</tbody></table>{enquiries.map((item) => <AdminEnquiryDetails key={`details-${item._id}`} item={item} apiRoot={propertyApiRoot} changeStatus={changeStatus} />)}{!enquiries.length && <p className="admin-empty">No enquiries have been received yet.</p>}</div></main></>
}

function NotFoundPage() { return <><Header /><main className="not-found"><div className="section-shell"><p className="section-kicker">PAGE NOT FOUND</p><h1>Let's get you<br /><em>back on track.</em></h1><Link className="button button--dark" to="/">Go to Home <span aria-hidden="true">↗</span></Link></div></main><Footer /></> }

const privacyPolicySections = [
  { title: 'Personal Information We Collect', paragraphs: ['When you contact us or submit an enquiry through our website, we may collect:'], items: ['Full name', 'Phone number', 'Email address', 'Project suburb, location or address', 'Selected services and project requirements', 'Project timeline', 'Additional information you provide', 'Documents, architectural plans, drawings and photographs uploaded through our enquiry form'], after: 'We may also collect certain technical information when you visit our website, such as your IP address, browser type, device information and website usage data, where applicable.' },
  { title: 'How We Collect Your Information', paragraphs: ['We may collect personal information when you:'], items: ['Submit an enquiry through our website.', 'Contact us by phone or email.', 'Request information about our services.', 'Upload project documents or photographs.', 'Interact with our website or digital services.'], after: 'We generally collect information directly from you.' },
  { title: 'How We Use Your Information', paragraphs: ['We use your personal information to:'], items: ['Respond to your enquiries.', 'Understand your project requirements.', 'Provide information about our services.', 'Prepare quotes and discuss potential projects.', 'Contact you regarding your enquiry.', 'Coordinate relevant services, where required.', 'Improve our website and customer experience.', 'Meet applicable legal and regulatory obligations.'], after: 'We will use your information for the purpose for which it was collected or another permitted purpose.' },
  { title: 'Sharing Your Personal Information', paragraphs: ['We do not sell your personal information.', 'We may share relevant information with trusted service providers, contractors, consultants or professional advisers where reasonably necessary to respond to your enquiry, provide our services, operate our website or meet legal obligations.', 'We may also disclose information where required or authorised by law.'] },
  { title: 'Uploaded Documents and Files', paragraphs: ['If you upload project documents, architectural plans, drawings or site photographs through our website, we will use them to understand and assess your project requirements.', 'We will take reasonable steps to protect uploaded files from unauthorised access, use or disclosure.', 'Please do not upload sensitive personal information unless it is necessary for your enquiry.'] },
  { title: 'Data Storage and Security', paragraphs: ['We take reasonable steps to protect personal information against loss, misuse, interference, unauthorised access, modification and disclosure.', 'Information submitted through our website may be stored in our website database, email systems or secure third-party hosting and service provider systems.', 'No method of electronic transmission or storage is completely secure. While we take reasonable precautions, we cannot guarantee absolute security.'] },
  { title: 'Third-Party Services and External Links', paragraphs: ['Our website may use third-party services such as website hosting, analytics, security tools or other digital services.', 'These providers may process information in accordance with their own privacy policies.', 'Our website may also contain links to external websites. We are not responsible for the privacy practices or content of third-party websites.'] },
  { title: 'Cookies and Website Analytics', paragraphs: ['Our website may use cookies and similar technologies to improve website functionality, understand visitor behaviour and analyse website performance.', 'You can manage or disable cookies through your browser settings. However, some website features may not function properly if cookies are disabled.'] },
  { title: 'Overseas Disclosure', paragraphs: ['Some of our website hosting, email, analytics or other service providers may store or process information outside Australia.', 'Where this occurs, we will take reasonable steps to handle personal information in accordance with applicable privacy requirements.', 'The countries involved will depend on the providers and services actually used.'] },
  { title: 'Accessing and Correcting Your Information', paragraphs: ['You may request access to the personal information we hold about you or ask us to correct information that is inaccurate, incomplete or out of date.', 'To make a request, contact us using the details below. We may need to verify your identity before responding.'] },
  { title: 'Privacy Complaints', paragraphs: ['If you have a concern or complaint about how we have handled your personal information, please contact us.', 'We will review your complaint and take reasonable steps to respond.', 'If your complaint is not resolved, you may be able to contact the Office of the Australian Information Commissioner (OAIC), subject to its jurisdiction and applicable requirements.'], link: 'https://www.oaic.gov.au/' },
  { title: 'How Long We Keep Your Information', paragraphs: ['We retain personal information only for as long as reasonably necessary for the purposes for which it was collected, including responding to enquiries, providing services and meeting legal obligations.', 'When information is no longer required, we will take reasonable steps to securely destroy or de-identify it, where appropriate and legally permitted.'] },
  { title: 'Changes to This Privacy Policy', paragraphs: ['We may update this Privacy Policy from time to time to reflect changes in our business, website, services or legal requirements.', 'Any updates will be published on this page with a revised "Last Updated" date.'] },
  { title: 'Contact Us', paragraphs: ['If you have any questions, requests or complaints regarding this Privacy Policy or your personal information, please contact:'], contact: true },
]

function PrivacyPolicyPage() { return <><Header /><main className="privacy-policy-page"><div className="section-shell privacy-policy-shell"><div className="privacy-policy-intro"><p className="section-kicker">PRIVACY POLICY</p><h1>Your information,<br /><em>handled carefully.</em></h1><p>Last Updated: 24 December 2026</p></div><div className="privacy-policy-content">{privacyPolicySections.map((section, index) => <section className="privacy-policy-section" key={section.title}><p className="privacy-policy-number">{String(index + 1).padStart(2, '0')}</p><div><h2>{section.title}</h2>{section.paragraphs?.map((paragraph) => <p key={paragraph}>{paragraph}</p>)}{section.items && <ul>{section.items.map((item) => <li key={item}>{item}</li>)}</ul>}{section.after && <p>{section.after}</p>}{section.link && <p><a href={section.link} target="_blank" rel="noreferrer">Visit the OAIC website</a></p>}{section.contact && <address><strong>Business:</strong> YN Property Development<br /><strong>Email:</strong> <a href="mailto:ynpropertydevelopment@gmail.com">ynpropertydevelopment@gmail.com</a></address>}</div></section>)}</div></div></main><Footer /></> }

function ScrollToTop() {
  const { pathname } = useLocation()

  useEffect(() => {
    window.scrollTo({ top: 0, left: 0, behavior: 'auto' })
  }, [pathname])

  return null
}

function BackToTop() {
  const [visible, setVisible] = useState(false)

  useEffect(() => {
    const handleScroll = () => setVisible(window.scrollY > 360)
    window.addEventListener('scroll', handleScroll, { passive: true })
    handleScroll()
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  const scrollToHeader = () => window.scrollTo({ top: 0, behavior: 'smooth' })

  return <button className={`back-to-top${visible ? ' is-visible' : ''}`} type="button" onClick={scrollToHeader} aria-label="Back to top"><span aria-hidden="true">↑</span></button>
}

function App() { return <><ScrollToTop /><Routes><Route path="/" element={<HomePage />} /><Route path="/about" element={<AboutPage />} /><Route path="/services" element={<ServicesOverviewPage />} /><Route path="/services/design" element={<DesignPage />} /><Route path="/services/demolition" element={<DemolitionPage />} /><Route path="/services/civil-works" element={<CivilWorksPage />} /><Route path="/services/construction" element={<ConstructionPage />} /><Route path="/services/property-sales" element={<PropertySalesPage />} /><Route path="/process" element={<ProcessPage />} /><Route path="/projects" element={<ProjectsPage />} /><Route path="/project-enquiry" element={<PropertyEnquiryPage />} /><Route path="/admin" element={<AdminDashboardPage />} /><Route path="/contact" element={<ContactPage />} /><Route path="/privacy-policy" element={<PrivacyPolicyPage />} /><Route path="*" element={<NotFoundPage />} /></Routes><BackToTop /></> }

createRoot(document.getElementById('root')).render(<StrictMode><BrowserRouter><App /></BrowserRouter></StrictMode>)
