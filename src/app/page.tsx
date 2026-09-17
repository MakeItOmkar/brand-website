import Link from "next/link";
import {
  ArrowRight,
  ArrowUpRight,
  Blocks,
  Check,
  CircleGauge,
  Compass,
  Layers3,
  Menu,
  Network,
  Rocket,
  ShieldCheck,
  Sparkles,
  X,
  Home,
} from "lucide-react";

import { Logo } from "@/components/brand";
import { Card, Container, Heading, Icon } from "@/components/ui";
import { services } from "@/content/services";

import styles from "./page.module.css";

const navigation = ["Home", "Services", "Work", "About", "Process", "Contact"];

const advantages = [
  { icon: Network, title: "One coordinated team", copy: "Strategy, craft, engineering, and growth move together from day one." },
  { icon: Layers3, title: "End-to-end delivery", copy: "One accountable partner from the first brief through launch and iteration." },
  { icon: Blocks, title: "Flexible expertise", copy: "The right specialist joins at the right moment without slowing momentum." },
  { icon: Sparkles, title: "Modern technology", copy: "Pragmatic tools, AI capabilities, and platforms selected around real value." },
  { icon: ShieldCheck, title: "Quality by design", copy: "Testing, accessibility, and reliability are built into the delivery process." },
  { icon: CircleGauge, title: "Long-term support", copy: "We stay close after launch to improve, protect, and grow what we make." },
];

const process = ["Discover", "Design", "Build", "Test", "Launch", "Grow"];

const projects = [
  { category: "Fintech platform", title: "A clearer path to investment confidence.", outcome: "+42% qualified product enquiries", tags: ["Strategy", "Product", "Cloud"], visual: "orbit" },
  { category: "Health technology", title: "Care coordination made more human.", outcome: "2.4x faster patient onboarding", tags: ["UX", "Development", "QA"], visual: "signal" },
  { category: "B2B growth", title: "A digital engine for a specialist team.", outcome: "+68% organic lead growth", tags: ["Brand", "Web", "Marketing"], visual: "grid" },
] as const;

const technologies = ["Next.js", "React", "TypeScript", "Node.js", "Python", "AWS", "Azure", "Google Cloud", "Figma", "HubSpot", "OpenAI", "Vercel"];

function Eyebrow({ children }: Readonly<{ children: React.ReactNode }>) {
  return <p className={styles.eyebrow}>{children}</p>;
}

export default function HomePage() {
  return (
    <main className={styles.page}>
      <header className={styles.header}>
        <Container size="wide" className={styles.headerInner}>
          <Logo />
          <nav className={styles.desktopNav} aria-label="Primary navigation">
            {navigation.map((item) => (
              <Link key={item} href={`#${item.toLowerCase()}`} className={styles.navLink}>
                {item}
              </Link>
            ))}
          </nav>
          <Link href="#contact" className={styles.headerCta}>Start a project <Icon icon={ArrowUpRight} size="sm" /></Link>
          <details className={styles.mobileMenu}>
            <summary aria-label="Open navigation"><Icon icon={Menu} size="md" /><Icon icon={X} size="md" /></summary>
            <nav aria-label="Mobile navigation" className={styles.mobileNav}>
              {navigation.map((item) => <Link key={item} href={`#${item.toLowerCase()}`}>{item}</Link>)}
              <Link href="#contact" className={styles.mobileCta}>Start a project</Link>
            </nav>
          </details>
        </Container>
      </header>

      <section className={styles.hero}>
        <div className={styles.heroGrid} aria-hidden="true" />
        <div className={styles.heroGlow} aria-hidden="true" />
        <Container size="wide" className={styles.heroInner}>
          <div className={styles.heroCopy}>
            <Eyebrow><span className={styles.pulse} /> Digital delivery, fully connected</Eyebrow>
            <Heading as="h1" size="display" className={styles.heroTitle}>
              You imagine.<br /> <span>We make.</span>
            </Heading>
            <p className={styles.heroLead}>
              One multidisciplinary team to shape, build, test, launch, grow, and support the digital products that move your business forward.
            </p>
            <div className={styles.heroActions}>
              <Link href="#contact" className={styles.primaryCta}>Start a project <Icon icon={ArrowRight} size="sm" /></Link>
              <Link href="#work" className={styles.secondaryCta}>Explore our work <ArrowUpRight aria-hidden="true" size={18} /></Link>
            </div>
          </div>
          <div className={styles.heroSystem} aria-label="MakeIT4u delivery system">
            <div className={styles.systemCore}><span>MAKE</span><strong>IT</strong><span>REAL</span></div>
            {services.slice(0, 6).map((service, index) => (
              <div className={`${styles.systemNode} ${styles[`node${index + 1}`]}`} key={service.id}>
                <Icon icon={service.icon} size="sm" /> <span>{service.title.replace(" & ", " + ")}</span>
              </div>
            ))}
            <div className={styles.systemRing} aria-hidden="true" />
            <div className={styles.systemRingInner} aria-hidden="true" />
          </div>
        </Container>
      </section>

      <section className={styles.intro}>
        <Container size="wide" className={styles.introGrid}>
          <Eyebrow>One team. Every capability.</Eyebrow>
          <Heading as="h2" size="h2" className={styles.introStatement}>Stop coordinating a collection of freelancers. Start moving with one team built to deliver.</Heading>
          <div className={styles.stats}>
            <div><strong>08</strong><span>Integrated capabilities</span></div>
            <div><strong>01</strong><span>Accountable delivery partner</span></div>
            <div><strong>∞</strong><span>Ways to move work forward</span></div>
          </div>
        </Container>
      </section>

      <section id="services" className={styles.section}>
        <Container size="wide">
          <div className={styles.sectionHead}>
            <div><Eyebrow>Capabilities</Eyebrow><Heading as="h2" size="h2">Everything your digital product needs.</Heading></div>
            <p>From the first strategic conversation to the work that happens after launch, our specialists work as one connected delivery team.</p>
          </div>
          <div className={styles.serviceGrid}>
            {services.map((service, index) => (
              <Link href={"cta" in service ? service.cta.href : "#contact"} key={service.id} className={`${styles.serviceCard} ${service.featured ? styles.featuredService : ""}`}>
                <span className={styles.serviceIndex}>0{index + 1}</span>
                <Icon icon={service.icon} size="lg" className={styles.serviceIcon} />
                <h3>{service.title}</h3><p>{service.shortDescription}</p>
                <span className={styles.serviceArrow}><Icon icon={ArrowUpRight} size="sm" /></span>
              </Link>
            ))}
          </div>
        </Container>
      </section>

      <section id="about" className={`${styles.section} ${styles.whySection}`}>
        <Container size="wide">
          <div className={styles.sectionHead}><div><Eyebrow>Why MakeIT4u</Eyebrow><Heading as="h2" size="h2">A better way to make digital progress.</Heading></div><p>Complex work becomes more effective when the people solving it share context, standards, and a real commitment to the outcome.</p></div>
          <div className={styles.advantageGrid}>
            {advantages.map((advantage) => (
              <Card key={advantage.title} className={styles.advantageCard}>
                <Icon icon={advantage.icon} size="md" className={styles.advantageIcon} />
                <h3>{advantage.title}</h3><p>{advantage.copy}</p>
              </Card>
            ))}
          </div>
        </Container>
      </section>

      <section id="process" className={`${styles.section} ${styles.processSection}`}>
        <Container size="wide">
          <div className={styles.processIntro}><Eyebrow>How we work</Eyebrow><Heading as="h2" size="h2">Built to keep momentum visible.</Heading><p>Every engagement is shaped around your goals, then carried through a clear, collaborative delivery rhythm.</p></div>
          <ol className={styles.processLine}>
            {process.map((step, index) => <li key={step}><span>{String(index + 1).padStart(2, "0")}</span><strong>{step}</strong><Icon icon={index === process.length - 1 ? Rocket : ArrowRight} size="sm" /></li>)}
          </ol>
        </Container>
      </section>

      <section id="work" className={styles.section}>
        <Container size="wide">
          <div className={styles.sectionHead}><div><Eyebrow>Selected work</Eyebrow><Heading as="h2" size="h2">Proof, not just promises.</Heading></div><Link href="#contact" className={styles.textCta}>See what we could make together <Icon icon={ArrowRight} size="sm" /></Link></div>
          <div className={styles.workGrid}>
            {projects.map((project) => (
              <article key={project.title} className={styles.workCard}>
                <div className={`${styles.workVisual} ${styles[project.visual]}`}><span>MAKEIT4U / {project.category}</span><div className={styles.visualShape} /></div>
                <div className={styles.workBody}><p>{project.category}</p><h3>{project.title}</h3><strong>{project.outcome}</strong><div>{project.tags.map((tag) => <span key={tag}>{tag}</span>)}</div></div>
              </article>
            ))}
          </div>
        </Container>
      </section>

      <section className={`${styles.section} ${styles.techSection}`}>
        <Container size="wide"><Eyebrow>Technology + expertise</Eyebrow><Heading as="h2" size="h2" className={styles.techTitle}>Tools are only useful when they make the work better.</Heading><div className={styles.techList}>{technologies.map((technology) => <span key={technology}>{technology}</span>)}</div></Container>
      </section>

      <section id="contact" className={styles.finalCta}>
        <Container size="wide" className={styles.finalCtaInner}>
          <div><Eyebrow>Start something meaningful</Eyebrow><Heading as="h2" size="h1">Have an idea?<br /><span>Let&apos;s make it real.</span></Heading></div>
          <div><p>Bring us the challenge, the ambition, or the half-formed idea. We&apos;ll bring the people and momentum to move it forward.</p><div className={styles.heroActions}><Link href="mailto:hello@makeit4u.com" className={styles.primaryCta}>Start a project <Icon icon={ArrowRight} size="sm" /></Link><Link href="mailto:hello@makeit4u.com" className={styles.secondaryCta}>Contact us</Link></div></div>
        </Container>
      </section>

      <footer className={styles.footer}>
        <Container size="wide" className={styles.footerGrid}>
          <div><Logo size="sm" /><p>One team for every digital capability.</p></div>
          <div><span>Navigate</span>{["Services", "Work", "About", "Process", "Contact"].map((link) => <Link key={link} href={`#${link.toLowerCase()}`}>{link}</Link>)}</div>
          <div><span>Capabilities</span>{services.slice(0, 4).map((service) => <Link key={service.id} href="#services">{service.title}</Link>)}</div>
          <div><span>Connect</span><a href="mailto:hello@makeit4u.com">hello@makeit4u.com</a><a href="#">LinkedIn</a><a href="#">Instagram</a></div>
          <small>© {new Date().getFullYear()} MakeIT4u. Made to move things forward.</small>
        </Container>
      </footer>
    </main>
  );
}
