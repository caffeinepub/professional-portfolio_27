import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Toaster } from "@/components/ui/sonner";
import { Textarea } from "@/components/ui/textarea";
import { useActor } from "@/hooks/useActor";
import {
  Award,
  BarChart3,
  BookOpen,
  Brain,
  Calendar,
  ChevronDown,
  Code2,
  Cpu,
  Database,
  ExternalLink,
  FileText,
  Globe,
  GraduationCap,
  Loader2,
  Mail,
  MapPin,
  Menu,
  Phone,
  Satellite,
  Star,
  TrendingUp,
  Trophy,
  X,
} from "lucide-react";
import { useCallback, useEffect, useRef, useState } from "react";
import { toast } from "sonner";

// ── Types ──────────────────────────────────────────────────────────────────
interface Skill {
  name: string;
  level: number;
  color: string;
  icon: React.ReactNode;
}

interface Certificate {
  name: string;
  issuer: string;
  color: string;
  icon: React.ReactNode;
  pdfPath?: string;
}

interface Project {
  title: string;
  description: string;
  tags: string[];
  status: "In Progress" | "Completed";
  icon: React.ReactNode;
  featured?: boolean;
}

interface Education {
  degree: string;
  institution: string;
  year: string;
  detail: string;
  current?: boolean;
}

// ── useFadeIn hook ─────────────────────────────────────────────────────────
function useFadeIn() {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          el.classList.add("visible");
          observer.unobserve(el);
        }
      },
      { threshold: 0.1 },
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  return ref;
}

// ── Data ───────────────────────────────────────────────────────────────────
const skills: Skill[] = [
  { name: "Python", level: 90, color: "#4AA3FF", icon: <Code2 size={18} /> },
  {
    name: "Machine Learning",
    level: 85,
    color: "#A78BFA",
    icon: <Brain size={18} />,
  },
  {
    name: "Deep Learning / CNN / LSTM",
    level: 80,
    color: "#4ADE80",
    icon: <Cpu size={18} />,
  },
  {
    name: "Data Visualization",
    level: 85,
    color: "#FCD34D",
    icon: <BarChart3 size={18} />,
  },
  {
    name: "Tableau",
    level: 75,
    color: "#FB923C",
    icon: <TrendingUp size={18} />,
  },
  {
    name: "Power BI",
    level: 75,
    color: "#4AA3FF",
    icon: <BarChart3 size={18} />,
  },
  { name: "IoT", level: 70, color: "#A78BFA", icon: <Globe size={18} /> },
  {
    name: "Data Modeling",
    level: 75,
    color: "#4ADE80",
    icon: <Database size={18} />,
  },
  {
    name: "Microsoft Excel",
    level: 80,
    color: "#FCD34D",
    icon: <FileText size={18} />,
  },
  {
    name: "Generative AI",
    level: 70,
    color: "#FB923C",
    icon: <Brain size={18} />,
  },
  {
    name: "Project Management",
    level: 65,
    color: "#4AA3FF",
    icon: <Trophy size={18} />,
  },
  {
    name: "Report Writing",
    level: 70,
    color: "#A78BFA",
    icon: <BookOpen size={18} />,
  },
];

const certificates: Certificate[] = [
  {
    name: "IoT",
    issuer: "Coursera",
    color: "#4AA3FF",
    icon: <Globe size={20} />,
    pdfPath:
      "/assets/coursera_iot_certificate-019d3e72-0231-76db-af14-b1b0ec896b23.pdf",
  },
  {
    name: "Data Visualization Fundamentals",
    issuer: "Online",
    color: "#FCD34D",
    icon: <BarChart3 size={20} />,
    pdfPath:
      "/assets/data_visualization_fundamentals-019d3e72-02d2-73bf-92c8-f68a785f229c.pdf",
  },
  {
    name: "Data Processing",
    issuer: "Coursera",
    color: "#4ADE80",
    icon: <Database size={20} />,
    pdfPath:
      "/assets/coursera_data_processing_certificate-019d3e72-03cc-76c9-a1d4-33786f0bbb51.pdf",
  },
  {
    name: "Data Modeling & Architecture",
    issuer: "Online",
    color: "#FB923C",
    icon: <Database size={20} />,
    pdfPath:
      "/assets/data_modeling_and_architeture-019d3e72-0699-754c-b3ab-dea459181fd1.pdf",
  },
  {
    name: "Machine Learning Specialization",
    issuer: "Coursera",
    color: "#A78BFA",
    icon: <Brain size={20} />,
    pdfPath:
      "/assets/coursera_certificate_ml_specilization-019d3e72-0817-72b2-a106-17a6232d8c1d.pdf",
  },
  {
    name: "Equity & Report Writing",
    issuer: "Online",
    color: "#4AA3FF",
    icon: <FileText size={20} />,
    pdfPath:
      "/assets/equity_and_report_writing-019d3e72-088b-703e-b844-c4cf53022936.pdf",
  },
  {
    name: "Regression & Classification",
    issuer: "Coursera",
    color: "#FCD34D",
    icon: <TrendingUp size={20} />,
    pdfPath:
      "/assets/coursera_regression_and_classification_certificate-019d3e72-0886-7099-87f9-1e599d14989e.pdf",
  },
  {
    name: "Algorithms",
    issuer: "Coursera",
    color: "#4ADE80",
    icon: <Code2 size={20} />,
    pdfPath:
      "/assets/coursera_certificate_algorithm-019d3e72-08fe-725d-a62f-fec395d1eae8.pdf",
  },
  {
    name: "Data Visualization using Tableau",
    issuer: "Online",
    color: "#FB923C",
    icon: <BarChart3 size={20} />,
    pdfPath:
      "/assets/data_visualization_using_tableau-019d3e72-0961-701a-ab23-e4bcadea3f2e.pdf",
  },
  {
    name: "English for Communication",
    issuer: "Coursera",
    color: "#A78BFA",
    icon: <Globe size={20} />,
    pdfPath:
      "/assets/coursera_english_for_common_intertion-019d3e72-09bd-766b-b33a-d5d6fb0519de.pdf",
  },
  {
    name: "Create a CV & Resume",
    issuer: "Online",
    color: "#4AA3FF",
    icon: <FileText size={20} />,
    pdfPath:
      "/assets/create_a_cv_and_resume-019d3e72-0b8e-770f-93e3-710caa53f888.pdf",
  },
  {
    name: "DSTP Certificate",
    issuer: "DSTP",
    color: "#FCD34D",
    icon: <Award size={20} />,
    pdfPath:
      "/assets/dstp_certificate_jr4ja6amk_1-019d3e72-0dc1-7129-bdbc-f22a8546b4c6.pdf",
  },
  {
    name: "Introduction to Generative AI",
    issuer: "Google",
    color: "#4ADE80",
    icon: <Brain size={20} />,
    pdfPath:
      "/assets/intro_to_generative-019d3e73-4ab7-76f6-993c-89ef41ba2780.pdf",
  },
  {
    name: "Foundation of Project Management",
    issuer: "Google",
    color: "#FB923C",
    icon: <Trophy size={20} />,
    pdfPath:
      "/assets/foundation_of_project_management-019d3e73-4b6c-74eb-aa8c-fe3dfbe1dcbe.pdf",
  },
  {
    name: "Data Management with Power BI",
    issuer: "Microsoft",
    color: "#A78BFA",
    icon: <BarChart3 size={20} />,
    pdfPath:
      "/assets/foundatio_and_preparing_data_mangement_with_power_bi-019d3e73-4e82-7731-8e41-4f779eac2442.pdf",
  },
  {
    name: "Introduction to AI (Part 2)",
    issuer: "IBM",
    color: "#4AA3FF",
    icon: <Cpu size={20} />,
    pdfPath: "/assets/intro_to_ai_2-019d3e73-51ba-732c-b9df-18c05fc6e591.pdf",
  },
  {
    name: "Python for AI & Data Science",
    issuer: "IBM",
    color: "#FCD34D",
    icon: <Code2 size={20} />,
    pdfPath:
      "/assets/python_for_ai_and_datascienc-019d3e73-5211-7698-87e8-f8fd18f2276e.pdf",
  },
  {
    name: "Introduction to AI",
    issuer: "IBM",
    color: "#4ADE80",
    icon: <Brain size={20} />,
    pdfPath: "/assets/intro_to_ai-019d3e73-53e8-72f1-9bf2-55d8cd01923d.pdf",
  },
  {
    name: "Introduction to Excel",
    issuer: "Microsoft",
    color: "#FB923C",
    icon: <FileText size={20} />,
    pdfPath:
      "/assets/introduction_to_excel-019d3e73-558c-74df-a752-20fc610df8e0.pdf",
  },
  {
    name: "Microsoft Data Visualization",
    issuer: "Microsoft",
    color: "#A78BFA",
    icon: <BarChart3 size={20} />,
    pdfPath:
      "/assets/microsoft_data_visualization-019d3e73-5623-718d-968d-990195d1ff2d.pdf",
  },
];

const projects: Project[] = [
  {
    title: "Climate Change Prediction using CNN + LSTM",
    description:
      "A deep learning system using Convolutional Neural Networks (CNN) combined with Long Short-Term Memory (LSTM) networks to analyze satellite imagery and predict climate change patterns. This project applies advanced AI to environmental science for actionable insights.",
    tags: [
      "Python",
      "CNN",
      "LSTM",
      "Deep Learning",
      "Satellite Imagery",
      "Climate Science",
    ],
    status: "In Progress",
    icon: <Satellite size={28} />,
    featured: true,
  },
  {
    title: "Data Analysis Dashboard",
    description:
      "An interactive data analytics dashboard built with Python and Power BI for visualizing complex datasets. Features real-time filtering, trend analysis, and exportable reports for business intelligence.",
    tags: ["Python", "Power BI", "Data Analysis", "Tableau"],
    status: "Completed",
    icon: <BarChart3 size={28} />,
  },
  {
    title: "IoT Sensor Network",
    description:
      "A smart IoT sensor network project that collects environmental data from multiple sensors, processes readings in real time, and displays analytics on a web dashboard for environmental monitoring.",
    tags: ["IoT", "Python", "Data Processing", "Sensors"],
    status: "Completed",
    icon: <Globe size={28} />,
  },
];

const education: Education[] = [
  {
    degree: "BSc Computer Science",
    institution: "Bacha Khan University Charsadda",
    year: "2022 – Present",
    detail: "GPA: 3.2 / 4.0 · Specializing in AI & Machine Learning",
    current: true,
  },
  {
    degree: "HSSC — Pre-Medical (Grade B)",
    institution: "Govt. Higher Secondary School Malakand, BISE Malakand",
    year: "2022",
    detail: "Marks: 755/1100 · Subjects: Physics, Chemistry, Biology",
  },
  {
    degree: "SSC — Science (Grade A)",
    institution: "Malakand Model School, BISE Malakand",
    year: "2020",
    detail: "Marks: 844/1100 · Top performer in Science group",
  },
];

const NAV_LINKS = [
  { label: "Home", href: "#home" },
  { label: "About", href: "#about" },
  { label: "Skills", href: "#skills" },
  { label: "Projects", href: "#projects" },
  { label: "Certificates", href: "#certificates" },
  { label: "Education", href: "#education" },
  { label: "Contact", href: "#contact" },
];

// ── SkillBar ──────────────────────────────────────────────────────────────
function SkillBar({ skill, index }: { skill: Skill; index: number }) {
  const ref = useRef<HTMLDivElement>(null);
  const barRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = ref.current;
    const bar = barRef.current;
    if (!el || !bar) return;
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setTimeout(() => {
            bar.style.width = `${skill.level}%`;
          }, index * 80);
          observer.unobserve(el);
        }
      },
      { threshold: 0.3 },
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, [skill.level, index]);

  return (
    <div ref={ref} className="space-y-2">
      <div className="flex justify-between items-center">
        <div className="flex items-center gap-2" style={{ color: skill.color }}>
          {skill.icon}
          <span className="text-sm font-medium" style={{ color: "#E2E8F0" }}>
            {skill.name}
          </span>
        </div>
        <span className="text-xs font-mono" style={{ color: skill.color }}>
          {skill.level}%
        </span>
      </div>
      <div className="h-2 rounded-full" style={{ backgroundColor: "#2A2D33" }}>
        <div
          ref={barRef}
          className="h-2 rounded-full skill-bar"
          style={{
            backgroundColor: skill.color,
            boxShadow: `0 0 8px ${skill.color}60`,
          }}
        />
      </div>
    </div>
  );
}

// ── CertificateCard ───────────────────────────────────────────────────────
function CertificateCard({
  cert,
  index,
}: { cert: Certificate; index: number }) {
  return (
    <button
      type="button"
      data-ocid={`certificates.item.${index + 1}`}
      className="rounded-xl p-4 border transition-all duration-300 hover:-translate-y-1 hover:shadow-lg group cursor-pointer text-left w-full"
      style={{
        backgroundColor: "#FAFAF7",
        borderColor: "#E5E2D8",
        borderLeftWidth: "4px",
        borderLeftColor: cert.color,
      }}
      onClick={() => cert.pdfPath && window.open(cert.pdfPath, "_blank")}
    >
      <div className="flex items-start gap-3">
        <div
          className="p-2 rounded-lg flex-shrink-0"
          style={{ backgroundColor: `${cert.color}18`, color: cert.color }}
        >
          {cert.icon}
        </div>
        <div className="min-w-0">
          <p
            className="font-semibold text-sm leading-tight mb-1"
            style={{ color: "#0F1114" }}
          >
            {cert.name}
          </p>
          <div className="flex items-center gap-1">
            <Badge
              variant="secondary"
              className="text-xs px-2 py-0"
              style={{
                backgroundColor: `${cert.color}18`,
                color: cert.color,
                border: "none",
              }}
            >
              {cert.issuer}
            </Badge>
            {cert.pdfPath && (
              <ExternalLink
                size={12}
                className="text-gray-400 group-hover:text-blue-500 transition-colors"
              />
            )}
          </div>
        </div>
      </div>
    </button>
  );
}

// ── ContactForm ───────────────────────────────────────────────────────────
function ContactForm() {
  const { actor } = useActor();
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [message, setMessage] = useState("");
  const [isPending, setIsPending] = useState(false);

  const handleSubmit = useCallback(
    async (e: React.FormEvent) => {
      e.preventDefault();
      if (!name || !email || !message) {
        toast.error("Please fill in all fields.");
        return;
      }
      setIsPending(true);
      try {
        if (actor) {
          await (actor as any).submitContact(name, email, message);
        }
        toast.success("Message sent successfully! I'll get back to you soon.");
        setName("");
        setEmail("");
        setMessage("");
      } catch {
        toast.error("Failed to send message. Please try again.");
      } finally {
        setIsPending(false);
      }
    },
    [actor, name, email, message],
  );

  return (
    <form
      onSubmit={handleSubmit}
      className="space-y-4"
      data-ocid="contact.panel"
    >
      <div>
        <label
          htmlFor="contact-name"
          className="block text-sm font-medium mb-1"
          style={{ color: "#0F1114" }}
        >
          Name
        </label>
        <Input
          id="contact-name"
          data-ocid="contact.input"
          value={name}
          onChange={(e) => setName(e.target.value)}
          placeholder="Your full name"
          required
          className="border-gray-300 focus:border-blue-500"
        />
      </div>
      <div>
        <label
          htmlFor="contact-email"
          className="block text-sm font-medium mb-1"
          style={{ color: "#0F1114" }}
        >
          Email
        </label>
        <Input
          id="contact-email"
          data-ocid="contact.input"
          type="email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          placeholder="your@email.com"
          required
          className="border-gray-300 focus:border-blue-500"
        />
      </div>
      <div>
        <label
          htmlFor="contact-message"
          className="block text-sm font-medium mb-1"
          style={{ color: "#0F1114" }}
        >
          Message
        </label>
        <Textarea
          id="contact-message"
          data-ocid="contact.textarea"
          value={message}
          onChange={(e) => setMessage(e.target.value)}
          placeholder="Tell me about your project or just say hi!"
          rows={5}
          required
          className="border-gray-300 focus:border-blue-500"
        />
      </div>
      <Button
        data-ocid="contact.submit_button"
        type="submit"
        disabled={isPending}
        className="w-full font-semibold py-3"
        style={{ backgroundColor: "#4AA3FF", color: "#fff" }}
      >
        {isPending ? (
          <>
            <Loader2 className="mr-2 h-4 w-4 animate-spin" /> Sending...
          </>
        ) : (
          "Send Message"
        )}
      </Button>
    </form>
  );
}

// ── App ───────────────────────────────────────────────────────────────────
export default function App() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  const aboutRef = useFadeIn();
  const skillsRef = useFadeIn();
  const projectsRef = useFadeIn();
  const certsRef = useFadeIn();
  const eduRef = useFadeIn();
  const contactRef = useFadeIn();

  useEffect(() => {
    const handler = () => setScrolled(window.scrollY > 50);
    window.addEventListener("scroll", handler, { passive: true });
    return () => window.removeEventListener("scroll", handler);
  }, []);

  const closeMenu = () => setMenuOpen(false);

  const year = new Date().getFullYear();

  return (
    <div className="font-body" style={{ backgroundColor: "#0F1114" }}>
      <Toaster />

      {/* ── NAVBAR ─────────────────────────────────────────────── */}
      <header
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 nav-glass ${
          scrolled ? "border-b" : ""
        }`}
        style={{
          backgroundColor: scrolled ? "rgba(15,17,20,0.92)" : "transparent",
          borderColor: "#2A2D33",
        }}
      >
        <div className="max-w-6xl mx-auto px-6 py-4 flex items-center justify-between">
          {/* Logo */}
          <a
            href="#home"
            data-ocid="nav.link"
            className="flex items-center gap-2 font-display font-bold text-xl tracking-wide"
            style={{ color: "#F2F0E8" }}
          >
            <span
              className="w-9 h-9 rounded-lg flex items-center justify-center text-sm font-bold"
              style={{ backgroundColor: "#4AA3FF", color: "#fff" }}
            >
              MM
            </span>
            <span className="hidden sm:block">Maaz Muhammad</span>
          </a>

          {/* Desktop nav */}
          <nav className="hidden md:flex items-center gap-6">
            {NAV_LINKS.map((link) => (
              <a
                key={link.label}
                href={link.href}
                data-ocid="nav.link"
                className="text-sm font-medium transition-colors hover:text-blue-400"
                style={{ color: "#A0A8B8" }}
              >
                {link.label}
              </a>
            ))}
          </nav>

          {/* Mobile hamburger */}
          <button
            type="button"
            data-ocid="nav.toggle"
            className="md:hidden p-2 rounded-lg"
            style={{ color: "#F2F0E8" }}
            onClick={() => setMenuOpen((o) => !o)}
            aria-label="Toggle menu"
          >
            {menuOpen ? <X size={22} /> : <Menu size={22} />}
          </button>
        </div>

        {/* Mobile menu */}
        {menuOpen && (
          <div
            className="md:hidden border-t"
            style={{ backgroundColor: "#0F1114", borderColor: "#2A2D33" }}
          >
            {NAV_LINKS.map((link) => (
              <a
                key={link.label}
                href={link.href}
                data-ocid="nav.link"
                className="block px-6 py-3 text-sm font-medium transition-colors hover:bg-white/5"
                style={{ color: "#E2E8F0" }}
                onClick={closeMenu}
              >
                {link.label}
              </a>
            ))}
          </div>
        )}
      </header>

      {/* ── HERO ───────────────────────────────────────────────── */}
      <section
        id="home"
        className="relative min-h-screen flex items-center justify-center section-dark overflow-hidden"
      >
        {/* Background image */}
        <div
          className="absolute inset-0 bg-cover bg-center opacity-20"
          style={{
            backgroundImage:
              "url('/assets/generated/hero-bg.dim_1200x700.jpg')",
          }}
        />
        {/* Grid overlay */}
        <div
          className="absolute inset-0 opacity-5"
          style={{
            backgroundImage:
              "linear-gradient(rgba(74,163,255,0.5) 1px, transparent 1px), linear-gradient(90deg, rgba(74,163,255,0.5) 1px, transparent 1px)",
            backgroundSize: "60px 60px",
          }}
        />
        <div className="relative z-10 max-w-5xl mx-auto px-6 text-center">
          <div
            className="inline-flex items-center gap-2 text-xs font-medium px-4 py-2 rounded-full mb-8"
            style={{
              backgroundColor: "rgba(74,163,255,0.12)",
              color: "#4AA3FF",
              border: "1px solid rgba(74,163,255,0.25)",
            }}
          >
            <Star size={12} />
            AI / ML Enthusiast · Computer Science Student
          </div>

          <h1
            className="font-display font-bold mb-4 leading-none tracking-tight"
            style={{ fontSize: "clamp(2.8rem, 8vw, 6rem)", color: "#F2F0E8" }}
          >
            MAAZ <span style={{ color: "#4AA3FF" }}>MUHAMMAD</span>
          </h1>

          <p
            className="text-lg md:text-xl mb-3 font-medium"
            style={{ color: "#A0A8B8" }}
          >
            AI/ML Enthusiast | Computer Science Student
          </p>
          <p
            className="text-base md:text-lg mb-10"
            style={{ color: "#6B7280" }}
          >
            Building intelligent systems for a better tomorrow
          </p>

          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <a href="#projects">
              <Button
                data-ocid="hero.primary_button"
                size="lg"
                className="px-8 font-semibold"
                style={{ backgroundColor: "#4AA3FF", color: "#fff" }}
              >
                View My Work
              </Button>
            </a>
            <a href="#contact">
              <Button
                data-ocid="hero.secondary_button"
                size="lg"
                variant="outline"
                className="px-8 font-semibold"
                style={{
                  borderColor: "rgba(242,240,232,0.3)",
                  color: "#F2F0E8",
                  backgroundColor: "transparent",
                }}
              >
                Contact Me
              </Button>
            </a>
          </div>

          <div className="mt-16 animate-bounce">
            <ChevronDown
              size={24}
              style={{ color: "#4AA3FF", margin: "0 auto" }}
            />
          </div>
        </div>
      </section>

      {/* ── ABOUT ──────────────────────────────────────────────── */}
      <section id="about" className="section-light py-24">
        <div ref={aboutRef} className="fade-in max-w-6xl mx-auto px-6">
          <div className="grid md:grid-cols-2 gap-16 items-center">
            <div>
              <div
                className="text-sm font-semibold tracking-widest mb-3 uppercase"
                style={{ color: "#4AA3FF" }}
              >
                About Me
              </div>
              <h2
                className="font-display text-3xl md:text-4xl font-bold mb-6"
                style={{ color: "#0F1114" }}
              >
                Passionate About AI &amp; Innovation
              </h2>
              <p
                className="text-base leading-relaxed mb-4"
                style={{ color: "#4A5568" }}
              >
                I'm Maaz Muhammad, a Computer Science student at Bacha Khan
                University Charsadda with a GPA of 3.2. I'm deeply passionate
                about Artificial Intelligence and Machine Learning, currently
                developing a cutting-edge deep learning system that combines CNN
                and LSTM networks to analyze satellite imagery for climate
                change prediction.
              </p>
              <p
                className="text-base leading-relaxed mb-6"
                style={{ color: "#4A5568" }}
              >
                Beyond academics, I'm an avid cricket player — widely regarded
                as the best all-rounder in my group. I thrive on working with
                dedication, exploring new technologies, and continuously pushing
                the boundaries of what's possible with AI.
              </p>
              <div className="space-y-3">
                {[
                  {
                    icon: <Calendar size={16} />,
                    label: "Date of Birth",
                    value: "16 December 2004",
                  },
                  {
                    icon: <MapPin size={16} />,
                    label: "Location",
                    value: "Malakand, Dir (L), KPK, Pakistan",
                  },
                  {
                    icon: <GraduationCap size={16} />,
                    label: "University",
                    value: "Bacha Khan University Charsadda",
                  },
                  {
                    icon: <Mail size={16} />,
                    label: "Email",
                    value: "mazzkhanpk622@gmail.com",
                  },
                  {
                    icon: <Phone size={16} />,
                    label: "Phone",
                    value: "03490504314",
                  },
                ].map(({ icon, label, value }) => (
                  <div key={label} className="flex items-center gap-3">
                    <span style={{ color: "#4AA3FF" }}>{icon}</span>
                    <span
                      className="text-sm font-medium w-28"
                      style={{ color: "#6B7280" }}
                    >
                      {label}:
                    </span>
                    <span className="text-sm" style={{ color: "#0F1114" }}>
                      {value}
                    </span>
                  </div>
                ))}
              </div>
            </div>

            {/* Stats */}
            <div className="space-y-6">
              <div
                className="rounded-2xl p-8"
                style={{ backgroundColor: "#0F1114", color: "#F2F0E8" }}
              >
                <h3
                  className="font-display text-xl font-bold mb-6"
                  style={{ color: "#4AA3FF" }}
                >
                  Quick Stats
                </h3>
                <div className="grid grid-cols-3 gap-4 mb-6">
                  {[
                    { value: "3.2", label: "GPA", color: "#4AA3FF" },
                    { value: "20+", label: "Certificates", color: "#A78BFA" },
                    { value: "1", label: "Major Project", color: "#4ADE80" },
                  ].map(({ value, label, color }) => (
                    <div
                      key={label}
                      className="text-center p-4 rounded-xl"
                      style={{ backgroundColor: "#171A1F" }}
                    >
                      <div
                        className="font-display text-2xl font-bold"
                        style={{ color }}
                      >
                        {value}
                      </div>
                      <div
                        className="text-xs mt-1"
                        style={{ color: "#6B7280" }}
                      >
                        {label}
                      </div>
                    </div>
                  ))}
                </div>
                <div
                  className="rounded-xl p-4"
                  style={{
                    backgroundColor: "rgba(74,163,255,0.08)",
                    border: "1px solid rgba(74,163,255,0.2)",
                  }}
                >
                  <div className="flex items-center gap-2 mb-2">
                    <Satellite size={16} style={{ color: "#4AA3FF" }} />
                    <span
                      className="text-sm font-semibold"
                      style={{ color: "#4AA3FF" }}
                    >
                      Current Project
                    </span>
                  </div>
                  <p className="text-sm" style={{ color: "#A0A8B8" }}>
                    CNN + LSTM Satellite Image Analysis for Climate Change
                    Prediction
                  </p>
                </div>
              </div>

              <div
                className="rounded-2xl p-6"
                style={{
                  backgroundColor: "#FAFAF7",
                  border: "1px solid #E5E2D8",
                }}
              >
                <div className="flex items-center gap-2 mb-2">
                  <Trophy size={16} style={{ color: "#FCD34D" }} />
                  <span
                    className="font-semibold text-sm"
                    style={{ color: "#0F1114" }}
                  >
                    Father's Name
                  </span>
                </div>
                <p style={{ color: "#4A5568" }}>Said Kareem Khan</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ── SKILLS ─────────────────────────────────────────────── */}
      <section id="skills" className="section-dark py-24">
        <div ref={skillsRef} className="fade-in max-w-6xl mx-auto px-6">
          <div className="text-center mb-14">
            <div
              className="text-sm font-semibold tracking-widest mb-3 uppercase"
              style={{ color: "#4AA3FF" }}
            >
              Technical Skills
            </div>
            <h2
              className="font-display text-3xl md:text-4xl font-bold"
              style={{ color: "#F2F0E8" }}
            >
              What I Work With
            </h2>
          </div>
          <div className="grid md:grid-cols-2 gap-x-12 gap-y-6">
            {skills.map((skill, i) => (
              <SkillBar key={skill.name} skill={skill} index={i} />
            ))}
          </div>
        </div>
      </section>

      {/* ── PROJECTS ───────────────────────────────────────────── */}
      <section id="projects" className="section-light py-24">
        <div ref={projectsRef} className="fade-in max-w-6xl mx-auto px-6">
          <div className="text-center mb-14">
            <div
              className="text-sm font-semibold tracking-widest mb-3 uppercase"
              style={{ color: "#4AA3FF" }}
            >
              My Work
            </div>
            <h2
              className="font-display text-3xl md:text-4xl font-bold"
              style={{ color: "#0F1114" }}
            >
              Featured Projects
            </h2>
          </div>

          <div className="space-y-6">
            {/* Featured large card */}
            {projects
              .filter((p) => p.featured)
              .map((p) => (
                <div
                  key={p.title}
                  data-ocid="projects.item.1"
                  className="rounded-2xl p-8 border-l-4"
                  style={{
                    backgroundColor: "#0F1114",
                    color: "#F2F0E8",
                    borderLeftColor: "#4AA3FF",
                  }}
                >
                  <div className="flex flex-col md:flex-row md:items-start gap-6">
                    <div
                      className="p-4 rounded-xl flex-shrink-0"
                      style={{
                        backgroundColor: "rgba(74,163,255,0.12)",
                        color: "#4AA3FF",
                      }}
                    >
                      {p.icon}
                    </div>
                    <div className="flex-1">
                      <div className="flex flex-wrap items-center gap-3 mb-2">
                        <h3
                          className="font-display text-xl font-bold"
                          style={{ color: "#F2F0E8" }}
                        >
                          {p.title}
                        </h3>
                        <Badge
                          className="text-xs"
                          style={{
                            backgroundColor: "rgba(74,222,128,0.15)",
                            color: "#4ADE80",
                            border: "1px solid rgba(74,222,128,0.3)",
                          }}
                        >
                          {p.status}
                        </Badge>
                        <Badge
                          className="text-xs"
                          style={{
                            backgroundColor: "rgba(74,163,255,0.15)",
                            color: "#4AA3FF",
                            border: "1px solid rgba(74,163,255,0.3)",
                          }}
                        >
                          Featured
                        </Badge>
                      </div>
                      <p
                        className="text-sm leading-relaxed mb-4"
                        style={{ color: "#A0A8B8" }}
                      >
                        {p.description}
                      </p>
                      <div className="flex flex-wrap gap-2">
                        {p.tags.map((tag) => (
                          <span
                            key={tag}
                            className="text-xs px-3 py-1 rounded-full font-medium"
                            style={{
                              backgroundColor: "#2A2D33",
                              color: "#A0A8B8",
                            }}
                          >
                            {tag}
                          </span>
                        ))}
                      </div>
                    </div>
                  </div>
                </div>
              ))}

            {/* Other projects grid */}
            <div className="grid md:grid-cols-2 gap-6">
              {projects
                .filter((p) => !p.featured)
                .map((p, i) => (
                  <div
                    key={p.title}
                    data-ocid={`projects.item.${i + 2}`}
                    className="rounded-2xl p-6 border transition-all duration-300 hover:-translate-y-1 hover:shadow-lg"
                    style={{
                      backgroundColor: "#FAFAF7",
                      borderColor: "#E5E2D8",
                    }}
                  >
                    <div className="flex items-start gap-4">
                      <div
                        className="p-3 rounded-xl flex-shrink-0"
                        style={{
                          backgroundColor: "rgba(74,163,255,0.1)",
                          color: "#4AA3FF",
                        }}
                      >
                        {p.icon}
                      </div>
                      <div>
                        <div className="flex items-center gap-2 mb-1">
                          <h3
                            className="font-semibold text-base"
                            style={{ color: "#0F1114" }}
                          >
                            {p.title}
                          </h3>
                        </div>
                        <Badge
                          className="text-xs mb-2"
                          style={{
                            backgroundColor: "rgba(74,222,128,0.1)",
                            color: "#16A34A",
                            border: "1px solid rgba(74,222,128,0.3)",
                          }}
                        >
                          {p.status}
                        </Badge>
                        <p
                          className="text-sm leading-relaxed mb-3"
                          style={{ color: "#4A5568" }}
                        >
                          {p.description}
                        </p>
                        <div className="flex flex-wrap gap-1">
                          {p.tags.map((tag) => (
                            <span
                              key={tag}
                              className="text-xs px-2 py-0.5 rounded-full"
                              style={{
                                backgroundColor: "#F0EDE4",
                                color: "#6B7280",
                              }}
                            >
                              {tag}
                            </span>
                          ))}
                        </div>
                      </div>
                    </div>
                  </div>
                ))}
            </div>
          </div>
        </div>
      </section>

      {/* ── CERTIFICATES ───────────────────────────────────────── */}
      <section id="certificates" className="section-cream py-24">
        <div ref={certsRef} className="fade-in max-w-6xl mx-auto px-6">
          <div className="text-center mb-14">
            <div
              className="text-sm font-semibold tracking-widest mb-3 uppercase"
              style={{ color: "#4AA3FF" }}
            >
              Achievements
            </div>
            <h2
              className="font-display text-3xl md:text-4xl font-bold"
              style={{ color: "#0F1114" }}
            >
              Certificates &amp; Credentials
            </h2>
            <p className="mt-3 text-base" style={{ color: "#6B7280" }}>
              {certificates.length} professional certificates from top platforms
              · Click any card to view
            </p>
          </div>
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4">
            {certificates.map((cert, i) => (
              <CertificateCard key={cert.name} cert={cert} index={i} />
            ))}
          </div>
        </div>
      </section>

      {/* ── EDUCATION & EXPERIENCE ─────────────────────────────── */}
      <section id="education" className="section-dark py-24">
        <div ref={eduRef} className="fade-in max-w-5xl mx-auto px-6">
          <div className="text-center mb-14">
            <div
              className="text-sm font-semibold tracking-widest mb-3 uppercase"
              style={{ color: "#4AA3FF" }}
            >
              Background
            </div>
            <h2
              className="font-display text-3xl md:text-4xl font-bold"
              style={{ color: "#F2F0E8" }}
            >
              Education &amp; Experience
            </h2>
          </div>

          <div className="grid md:grid-cols-2 gap-12">
            {/* Education timeline */}
            <div>
              <h3
                className="font-display text-xl font-bold mb-8 flex items-center gap-2"
                style={{ color: "#4AA3FF" }}
              >
                <GraduationCap size={22} /> Education
              </h3>
              <div className="relative">
                <div
                  className="absolute left-4 top-0 bottom-0 w-px"
                  style={{ backgroundColor: "#2A2D33" }}
                />
                <div className="space-y-8">
                  {education.map((edu, i) => (
                    <div
                      key={edu.degree}
                      data-ocid={`education.item.${i + 1}`}
                      className="flex gap-6"
                    >
                      <div
                        className="w-8 h-8 rounded-full flex-shrink-0 flex items-center justify-center z-10"
                        style={{
                          backgroundColor: edu.current ? "#4AA3FF" : "#2A2D33",
                          border: "2px solid",
                          borderColor: edu.current ? "#4AA3FF" : "#3A3D43",
                        }}
                      >
                        {edu.current ? (
                          <Star size={12} style={{ color: "#fff" }} />
                        ) : (
                          <GraduationCap
                            size={12}
                            style={{ color: "#6B7280" }}
                          />
                        )}
                      </div>
                      <div className="pb-2">
                        <div className="flex flex-wrap items-center gap-2 mb-1">
                          <h4
                            className="font-semibold text-base"
                            style={{ color: "#F2F0E8" }}
                          >
                            {edu.degree}
                          </h4>
                          {edu.current && (
                            <Badge
                              className="text-xs"
                              style={{
                                backgroundColor: "rgba(74,163,255,0.15)",
                                color: "#4AA3FF",
                                border: "1px solid rgba(74,163,255,0.3)",
                              }}
                            >
                              Current
                            </Badge>
                          )}
                        </div>
                        <p
                          className="text-sm mb-1"
                          style={{ color: "#A0A8B8" }}
                        >
                          {edu.institution}
                        </p>
                        <p
                          className="text-xs mb-1"
                          style={{ color: "#6B7280" }}
                        >
                          {edu.year}
                        </p>
                        <p className="text-xs" style={{ color: "#4ADE80" }}>
                          {edu.detail}
                        </p>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>

            {/* Experience */}
            <div>
              <h3
                className="font-display text-xl font-bold mb-8 flex items-center gap-2"
                style={{ color: "#A78BFA" }}
              >
                <Trophy size={22} /> Experience
              </h3>
              <div className="space-y-6">
                {[
                  {
                    title: "CNN + LSTM Climate Change System",
                    type: "Self Project",
                    period: "2024 – Present",
                    desc: "Developing a deep learning pipeline using satellite imagery to predict climate change trends. Applying CNN for spatial feature extraction and LSTM for temporal pattern analysis.",
                    color: "#4AA3FF",
                  },
                  {
                    title: "Data Analysis & Visualization Projects",
                    type: "Self Project",
                    period: "2023 – 2024",
                    desc: "Built multiple data analysis projects using Python, Power BI, and Tableau. Developed skills in data cleaning, statistical analysis, and creating actionable visual insights.",
                    color: "#A78BFA",
                  },
                  {
                    title: "Online Professional Certification Program",
                    type: "Self Learning",
                    period: "2022 – Present",
                    desc: "Completed 20+ certifications from Coursera, Google, IBM, and Microsoft covering Machine Learning, AI, Data Science, IoT, and Project Management.",
                    color: "#4ADE80",
                  },
                ].map((exp, i) => (
                  <div
                    key={exp.title}
                    data-ocid={`experience.item.${i + 1}`}
                    className="rounded-xl p-5 border-l-4"
                    style={{
                      backgroundColor: "#171A1F",
                      borderLeftColor: exp.color,
                    }}
                  >
                    <div className="flex flex-wrap justify-between items-start gap-2 mb-2">
                      <h4
                        className="font-semibold text-sm"
                        style={{ color: "#F2F0E8" }}
                      >
                        {exp.title}
                      </h4>
                      <Badge
                        className="text-xs"
                        style={{
                          backgroundColor: `${exp.color}18`,
                          color: exp.color,
                          border: `1px solid ${exp.color}40`,
                        }}
                      >
                        {exp.type}
                      </Badge>
                    </div>
                    <p className="text-xs mb-2" style={{ color: "#6B7280" }}>
                      {exp.period}
                    </p>
                    <p
                      className="text-sm leading-relaxed"
                      style={{ color: "#A0A8B8" }}
                    >
                      {exp.desc}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ── CONTACT ────────────────────────────────────────────── */}
      <section id="contact" className="section-light py-24">
        <div ref={contactRef} className="fade-in max-w-5xl mx-auto px-6">
          <div className="text-center mb-14">
            <div
              className="text-sm font-semibold tracking-widest mb-3 uppercase"
              style={{ color: "#4AA3FF" }}
            >
              Get In Touch
            </div>
            <h2
              className="font-display text-3xl md:text-4xl font-bold"
              style={{ color: "#0F1114" }}
            >
              Let's Work Together
            </h2>
            <p className="mt-3 text-base" style={{ color: "#6B7280" }}>
              Have a project in mind or just want to chat about AI? I'd love to
              hear from you.
            </p>
          </div>

          <div className="grid md:grid-cols-2 gap-12">
            {/* Info */}
            <div>
              <h3
                className="font-display text-xl font-bold mb-6"
                style={{ color: "#0F1114" }}
              >
                Contact Info
              </h3>
              <div className="space-y-4 mb-8">
                {[
                  {
                    icon: <Mail size={20} />,
                    label: "Email",
                    value: "mazzkhanpk622@gmail.com",
                    href: "mailto:mazzkhanpk622@gmail.com",
                  },
                  {
                    icon: <Phone size={20} />,
                    label: "Phone",
                    value: "03490504314",
                    href: "tel:03490504314",
                  },
                  {
                    icon: <MapPin size={20} />,
                    label: "Location",
                    value: "Malakand, Dir (L), KPK, Pakistan",
                    href: undefined,
                  },
                  {
                    icon: <GraduationCap size={20} />,
                    label: "University",
                    value: "Bacha Khan University Charsadda",
                    href: undefined,
                  },
                ].map(({ icon, label, value, href }) => (
                  <div key={label} className="flex items-start gap-4">
                    <div
                      className="p-3 rounded-xl flex-shrink-0"
                      style={{
                        backgroundColor: "rgba(74,163,255,0.1)",
                        color: "#4AA3FF",
                      }}
                    >
                      {icon}
                    </div>
                    <div>
                      <p
                        className="text-xs font-medium mb-0.5"
                        style={{ color: "#6B7280" }}
                      >
                        {label}
                      </p>
                      {href ? (
                        <a
                          href={href}
                          className="text-sm font-medium hover:underline"
                          style={{ color: "#0F1114" }}
                        >
                          {value}
                        </a>
                      ) : (
                        <p
                          className="text-sm font-medium"
                          style={{ color: "#0F1114" }}
                        >
                          {value}
                        </p>
                      )}
                    </div>
                  </div>
                ))}
              </div>

              <div
                className="rounded-2xl p-6"
                style={{ backgroundColor: "#0F1114", color: "#F2F0E8" }}
              >
                <p
                  className="text-sm leading-relaxed"
                  style={{ color: "#A0A8B8" }}
                >
                  I'm open to collaborations, internship opportunities, and
                  research projects in AI/ML. Don't hesitate to reach out!
                </p>
              </div>
            </div>

            {/* Form */}
            <div>
              <ContactForm />
            </div>
          </div>
        </div>
      </section>

      {/* ── FOOTER ─────────────────────────────────────────────── */}
      <footer
        className="section-dark py-12 border-t"
        style={{ borderColor: "#2A2D33" }}
      >
        <div className="max-w-6xl mx-auto px-6">
          <div className="flex flex-col md:flex-row items-center justify-between gap-6">
            <div className="flex items-center gap-3">
              <span
                className="w-9 h-9 rounded-lg flex items-center justify-center text-sm font-bold font-display"
                style={{ backgroundColor: "#4AA3FF", color: "#fff" }}
              >
                MM
              </span>
              <div>
                <p
                  className="font-display font-bold"
                  style={{ color: "#F2F0E8" }}
                >
                  Maaz Muhammad
                </p>
                <p className="text-xs" style={{ color: "#6B7280" }}>
                  AI/ML Enthusiast · CS Student
                </p>
              </div>
            </div>

            <nav className="flex flex-wrap justify-center gap-x-6 gap-y-2">
              {NAV_LINKS.map((link) => (
                <a
                  key={link.label}
                  href={link.href}
                  data-ocid="footer.link"
                  className="text-xs transition-colors hover:text-blue-400"
                  style={{ color: "#6B7280" }}
                >
                  {link.label}
                </a>
              ))}
            </nav>

            <div className="text-center">
              <p className="text-xs" style={{ color: "#6B7280" }}>
                © {year} Maaz Muhammad. All rights reserved.
              </p>
              <p className="text-xs mt-1" style={{ color: "#4A5568" }}>
                Built with ❤️ using{" "}
                <a
                  href={`https://caffeine.ai?utm_source=caffeine-footer&utm_medium=referral&utm_content=${encodeURIComponent(typeof window !== "undefined" ? window.location.hostname : "")}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hover:underline"
                  style={{ color: "#4AA3FF" }}
                >
                  caffeine.ai
                </a>
              </p>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}
