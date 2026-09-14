/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useEffect, useState } from 'react';
import {
  X, Mail, Linkedin, Check, Download, FileText, ChevronDown
} from 'lucide-react';
import StlViewer from './components/StlViewer';

type Project = {
  id: string;
  title: string;
  tag: string;
  tagColor: string;
  tagBg: string;
  tagBorder: string;
  image: string;
  description: string;
  details: string;
  bullets: string[];
  visualType: string;
};

const projects: Project[] = [
  {
    id: 'quadruped',
    title: 'Quadruped Robot',
    tag: 'GLTF ENABLED',
    tagColor: 'text-blue-700',
    tagBg: 'bg-blue-50',
    tagBorder: 'border-blue-200',
    image: '/quadruped.png',
    description: 'Custom chassis design and structural analysis for a highly dynamic quadruped robot.',
    details: `In the pursuit of developing a robust legged locomotion platform, I designed a custom chassis for a quadruped robot with a strict focus on structural architecture. The primary objective was to engineer a frame capable of withstanding the complex, multi-directional dynamic forces generated during various gaits, such as trotting and bounding.`,
    bullets: [
      'Structural Architecture: Conceptualized and designed the core frame in SolidWorks, ensuring adequate housing for actuators while maintaining a low center of gravity.',
      'Optimization: Conducted extensive FEA (Finite Element Analysis) using ANSYS to optimize the strength-to-weight ratio.',
      'Dynamic Load Handling: Simulated peak impact loads on the chassis joints during dynamic locomotion to eliminate stress concentrations and prevent mechanical failure.'
    ],
    visualType: 'none',
  },
  {
    id: 'spiderbot',
    title: 'Spiderbot (Hexapod)',
    tag: 'CODE MODULE',
    tagColor: 'text-amber-700',
    tagBg: 'bg-amber-50',
    tagBorder: 'border-amber-200',
    image: '/spiderbot.jpg',
    description: 'Development of hexapod leg mechanisms focusing on dynamic forces and inverse kinematics.',
    details: `This project involved the mechanical design and kinematic modeling of a leg mechanism for a hexapod robot ("Spiderbot"). The core challenge lay in managing the dynamic forces exerted on the joints during multi-legged, alternating tripod gaits, ensuring smooth and efficient locomotion.`,
    bullets: [
      'Mechanism Design: Developed a multi-DOF (Degree of Freedom) leg assembly optimized for maximum workspace and minimal torque requirements at the servo joints.',
      'Dynamic Analysis: Analyzed the dynamic forces and payload distribution across the legs during various phases of the walking cycle.',
      'Mathematical Modeling: Implemented inverse kinematics equations to translate desired foot-tip coordinates into precise joint angles.'
    ],
    visualType: 'code',
  },
  {
    id: 'gigawatt',
    title: 'Formula Electric Car',
    tag: 'PLOTLY INTERACTIVE',
    tagColor: 'text-green-700',
    tagBg: 'bg-green-50',
    tagBorder: 'border-green-200',
    image: '/formula.jpg',
    description: 'Vehicle Dynamics Head for Formula Bharat 25. Designed brake assemblies and steering geometry.',
    details: `As the Vehicle Dynamics Head for Team Gigawatt, I led the dynamic design and suspension architecture for our Formula Electric vehicle competing in Formula Bharat 25. My role required a rigorous balance of mechanical design, kinematic analysis, and project management to deliver a highly competitive racing platform.`,
    bullets: [
      'Steering Geometry & Kinematics: Designed the complete steering geometry, optimizing Ackermann angles, caster, and camber curves to maximize tire contact patch during high-G cornering.',
      'Brake Assemblies: Engineered lightweight, high-performance brake assemblies capable of dissipating thermal loads efficiently under extreme track conditions.',
      'Cross-Functional Leadership: Managed cross-functional integration between mechanical and electrical sub-teams, specifically coordinating the sourcing and packaging of motor controllers.',
      'Procurement & Supply Chain: Spearheaded component procurement, establishing technical requirements and liaising with suppliers such as Robu.in and Robokits India.'
    ],
    visualType: 'steering',
  },
  {
    id: '4dprinting',
    title: '4D Printing of Polymers',
    tag: 'CSV ANALYSIS',
    tagColor: 'text-purple-700',
    tagBg: 'bg-purple-50',
    tagBorder: 'border-purple-200',
    image: '/4dprinting.png',
    description: 'Research on cost-effective 4D printing of pseudo-electrically actuated multi-filament shape memory polymers.',
    details: `This project culminated in a comprehensive research paper exploring the intersection of additive manufacturing and advanced smart materials. I investigated the cost-effective 4D printing of pseudo-electrically actuated multi-filament shape memory polymers (SMPs), offering a novel approach to programmable material behaviors.`,
    bullets: [
      'Material Evaluation: Evaluated and benchmarked the thermal recovery rates of custom Polylactic Acid (PLA) and Thermoplastic Polyurethane (TPU) blends.',
      'Actuation Methodology: Designed a pseudo-electrical actuation method, applying controlled currents to achieve precise thermal triggering of the shape memory effect.',
      'Performance Metrics: Successfully achieved and documented a highly reliable actuation efficiency ranging between 80% and 90%.',
      'Cost-Effective Prototyping: Demonstrated that multi-filament FDM (Fused Deposition Modeling) can be utilized to create accessible, low-cost smart materials for robotic end-effectors and deployable structures.'
    ],
    visualType: 'pdf',
  }
];

const skills = [
  {
    image: '/solidworks.png',
    title: 'SolidWorks (CAD)',
    tag: 'Design',
    blurb: 'Design manufacturing-ready assemblies end-to-end, from a legged robot chassis to a custom planetary gearbox with PA6-GF gears, balancing part count, tolerances, and ease of machining.',
  },
  {
    image: '/ANSYS.png',
    title: 'ANSYS (FEA/Thermal)',
    tag: 'Simulation',
    blurb: 'Run structural and thermal FEA to catch failure points before they happen — optimizing strength-to-weight ratio and eliminating stress concentrations under dynamic gait and impact loads.',
  },
  {
    image: '/matlab.png',
    title: 'MATLAB',
    tag: 'Analysis',
    blurb: 'Model kinematics, dynamics, and control systems in MATLAB, turning theoretical mechanics into simulated, testable behavior before it ever reaches hardware.',
  },
  {
    image: '/python.png',
    title: 'Python',
    tag: 'Programming',
    blurb: 'Derive and implement solvers from scratch — including a full inverse kinematics pipeline for a hexapod leg — plus data-processing scripts for research and experimental analysis.',
  },
  {
    image: '/roboticsarch.png',
    title: 'Robotics Architecture',
    tag: 'Systems Design',
    blurb: 'Architect legged and multi-DOF robotic platforms end-to-end, balancing actuator selection, structural rigidity, and locomotion dynamics across quadruped and hexapod builds.',
  },
  {
    image: '/vehicleDynamics.png',
    title: 'Vehicle Dynamics',
    tag: 'Automotive',
    blurb: 'As Vehicle Dynamics Head for a Formula Electric team, engineered steering geometry, suspension kinematics, and braking systems built to hold up under high-G cornering.',
  },
  {
    image: '/4dprintpic.png',
    title: '4D Printing',
    tag: 'Materials Research',
    blurb: 'Published research on programmable shape-memory polymers, achieving 80-90% actuation efficiency with a low-cost, multi-filament FDM process for smart materials.',
  },
];

const timelineItems = [
  {
    period: 'Mar 2025 — Present',
    org: 'Sandbox Innovation Lab, BITS Goa',
    role: 'Committee Member',
    body: 'Maintain lab equipment — 3D printers, CNC machines, and hand tools — and manage timely procurement of components and materials for student innovation projects across the lab.',
  },
  {
    period: 'Apr 2025 — Present',
    org: 'Team Gigawatt',
    role: 'Vehicle Dynamics Lead',
    body: 'Mentor a core team of 12 members on the fundamentals of vehicle dynamics and CAD, and work closely with the broader team to carry the car from the design stage through to a finished, working vehicle.',
  },
  {
    period: 'Aug 2025 — Sept 2026',
    org: 'Mechanical Department, BITS Goa',
    role: 'Research Project',
    body: 'Analyzed the latest 4D-printing literature to bridge theoretical research and practical fabrication, culminating in a published paper on cost-effective 4D printing methods for electrically actuated multi-filament shape memory polymers achieving 80-90% efficiency.',
  },
  {
    period: 'Coming soon',
    org: 'Organization Name',
    role: 'Role / Title',
    body: 'A short description of this role and its key responsibilities will go here.',
    isPlaceholder: true,
  },
  {
    period: 'Coming soon',
    org: 'Organization Name',
    role: 'Role / Title',
    body: 'A short description of this role and its key responsibilities will go here.',
    isPlaceholder: true,
  },
];

export default function App() {
  const [activeProject, setActiveProject] = useState<Project | null>(null);
  const [copied, setCopied] = useState(false);

  const handleCopyEmail = () => {
    navigator.clipboard.writeText("ksha.champ2004@gmail.com");
    setCopied(true);
    setTimeout(() => setCopied(false), 1500);
  };

  const scrollToSection = (id: string) => {
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  const goHome = (id: string) => {
    setActiveProject(null);
    setTimeout(() => scrollToSection(id), 100);
  };

  useEffect(() => {
    if (!activeProject) return;
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setActiveProject(null);
    };
    window.addEventListener('keydown', onKeyDown);
    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [activeProject]);

  const renderVisualization = (type: string) => {
    switch (type) {
      case 'code':
        return (
          <div className="w-full p-4 bg-[#1E293B] rounded border border-slate-700 font-mono text-xs overflow-x-auto">
            <div className="text-amber-400 italic mb-3 text-[10px] border-b border-slate-600 pb-2"># Inverse Kinematics</div>
            <div className="text-slate-200 mt-2">def <span className="text-blue-400">calculate_angles</span>(pos):</div>
            <div className="text-slate-400 ml-4 mt-1"># L1, L2, L3 linkage lengths</div>
            <div className="text-slate-200 ml-4">L1, L2, L3 = 105, 150, 200</div>
            <div className="text-slate-200 ml-4 mt-1">x, y, z = pos</div>
            <div className="text-slate-200 ml-4">phi = math.atan2(y, x)</div>
            <div className="text-slate-200 ml-4">d = math.sqrt(x**2 + y**2)</div>
            <div className="text-slate-200 ml-4 mt-1">theta2 = math.acos(<br />&nbsp;&nbsp;(d**2 + h**2 - L1**2 - L2**2)<br />&nbsp;&nbsp;/ (-2*L1*L2)<br />)</div>
            <div className="text-slate-200 ml-4 mt-2 text-purple-400">return <span className="text-slate-200">(phi, theta2)</span></div>
          </div>
        );
      case 'steering':
        return (
          <div className="w-full h-64 bg-gray-100 rounded border border-gray-200 relative overflow-hidden flex flex-col items-center justify-center">
            <StlViewer folder="steering_cad" />
            <div className="absolute bottom-2 right-2 bg-white/90 px-2 py-1 text-[9px] text-gray-600 rounded font-mono border border-gray-200 pointer-events-none">Interactive 3D Viewer</div>
          </div>
        );
      case 'plot':
        return (
          <div className="w-full h-64 bg-white rounded border border-gray-200 flex flex-col p-4 shadow-sm">
            <div className="flex justify-between items-center mb-4">
              <span className="text-[10px] text-gray-500 font-mono uppercase">Lateral G-Force</span>
            </div>
            <div className="flex-1 flex items-end gap-1 px-1 pb-1 border-b border-gray-200 border-l">
              <div className="bg-blue-500/40 w-full h-[60%] hover:bg-blue-500/80 transition-all cursor-pointer rounded-t-sm"></div>
              <div className="bg-blue-500/60 w-full h-[40%] hover:bg-blue-500/80 transition-all cursor-pointer rounded-t-sm"></div>
              <div className="bg-blue-500/40 w-full h-[80%] hover:bg-blue-500/80 transition-all cursor-pointer rounded-t-sm"></div>
              <div className="bg-blue-500/50 w-full h-[55%] hover:bg-blue-500/80 transition-all cursor-pointer rounded-t-sm"></div>
              <div className="bg-blue-500/70 w-full h-[95%] hover:bg-blue-500/80 transition-all cursor-pointer rounded-t-sm"></div>
              <div className="bg-blue-500/40 w-full h-[65%] hover:bg-blue-500/80 transition-all cursor-pointer rounded-t-sm"></div>
              <div className="bg-blue-500/80 w-full h-[85%] hover:bg-blue-500/80 transition-all cursor-pointer rounded-t-sm"></div>
              <div className="bg-blue-500/50 w-full h-[45%] hover:bg-blue-500/80 transition-all cursor-pointer rounded-t-sm"></div>
            </div>
            <div className="flex justify-between text-[9px] text-gray-400 font-mono mt-2">
              <span>0.0s</span><span>5.0s</span><span>10.0s</span>
            </div>
          </div>
        );
      case 'pdf':
        return (
          <div className="w-full h-[500px] bg-white rounded border border-gray-200 flex flex-col overflow-hidden shadow-sm">
            <div className="flex justify-between items-center px-4 py-3 bg-gray-50 border-b border-gray-200">
              <span className="text-xs font-bold text-gray-500 tracking-widest uppercase">Research Paper</span>
              <a
                href="/4d_printing_research.pdf"
                download="4D_Printed_Polymers_Research.pdf"
                className="flex items-center gap-2 text-[10px] text-purple-700 hover:text-purple-900 transition-colors border border-purple-200 px-3 py-1 rounded bg-purple-50 hover:bg-purple-100"
              >
                <Download size={12} />
                DOWNLOAD PDF
              </a>
            </div>
            <iframe src="/4d_printing_research.pdf" className="w-full flex-1 border-none bg-white" title="Research Paper" />
          </div>
        );
      default:
        return null;
    }
  };

  return (
    <div className="bg-white text-gray-800 w-full min-h-screen flex flex-col font-sans">
      {/* Top Navigation Bar */}
      <nav className="h-14 border-b border-gray-200 flex items-center px-6 justify-between bg-white/95 backdrop-blur fixed w-full top-0 z-50">
        <div className="flex items-center gap-4">
          <span
            className="font-bold tracking-tight text-black text-lg cursor-pointer"
            onClick={() => goHome('dashboard')}
          >
            KSHAYIK CHAMPAWAT
          </span>
        </div>
        <div className="hidden md:flex gap-5 text-[11px] font-semibold uppercase tracking-widest text-black">
          <span className="cursor-pointer transition-colors hover:text-gray-600" onClick={() => goHome('about')}>About</span>
          <span className="cursor-pointer transition-colors hover:text-gray-600" onClick={() => goHome('skills')}>Skills</span>
          <span className="cursor-pointer transition-colors hover:text-gray-600" onClick={() => goHome('projects')}>Projects</span>
          <span className="cursor-pointer transition-colors hover:text-gray-600" onClick={() => goHome('papers')}>Papers</span>
          <span className="cursor-pointer transition-colors hover:text-gray-600" onClick={() => goHome('timeline')}>Timeline</span>
          <span className="cursor-pointer transition-colors hover:text-gray-600" onClick={() => goHome('resume')}>Resume</span>
          <span className="cursor-pointer transition-colors hover:text-gray-600" onClick={() => goHome('contact')}>Contact</span>
        </div>
      </nav>

      <div className="flex flex-1 flex-col pt-14">
        {activeProject && (
          <div
            className="fixed inset-0 z-[100]"
            role="dialog"
            aria-modal="true"
            aria-label={activeProject.title}
          >
            <div className="absolute inset-0 bg-slate-900/80 backdrop-blur-sm" onClick={() => setActiveProject(null)} />
            <div className="relative h-full overflow-y-auto flex items-start justify-center p-4 md:p-8 md:py-16">
              <div
                className="relative bg-white rounded-xl shadow-2xl w-full max-w-4xl my-8 md:my-0 p-6 md:p-10"
                onClick={(e) => e.stopPropagation()}
              >
                <button
                  onClick={() => setActiveProject(null)}
                  aria-label="Close"
                  className="absolute top-4 right-4 w-9 h-9 flex items-center justify-center rounded-full bg-gray-100 hover:bg-gray-200 text-gray-600 transition-colors z-10"
                >
                  <X size={18} />
                </button>

                {/* Detail Header & Image */}
                <div className="flex flex-col lg:flex-row gap-8 mb-12">
                  <div className="w-full lg:w-2/5 h-[240px] md:h-[320px] rounded-lg overflow-hidden border border-gray-200 shadow-lg bg-gray-100">
                    <img src={activeProject.image} alt={activeProject.title} className="w-full h-full object-cover" />
                  </div>

                  <div className="w-full lg:w-3/5 flex flex-col justify-center">
                    <div>
                      <span className={`inline-block text-[10px] font-bold tracking-widest uppercase px-2 py-1 rounded border mb-4 ${activeProject.tagColor} ${activeProject.tagBg} ${activeProject.tagBorder}`}>
                        {activeProject.tag}
                      </span>
                      <h1 className="text-2xl md:text-3xl font-bold text-gray-900 mb-4 tracking-tight">{activeProject.title}</h1>
                      <p className="text-gray-600 text-base leading-relaxed">{activeProject.description}</p>
                    </div>
                  </div>
                </div>

                <div className="grid grid-cols-1 lg:grid-cols-3 gap-10">
                  {/* Main Content */}
                  <div className={`${activeProject.visualType === 'none' || renderVisualization(activeProject.visualType) === null ? 'lg:col-span-3' : 'lg:col-span-2'} space-y-8`}>
                    <div>
                      <h3 className="text-[11px] font-bold uppercase tracking-widest text-gray-400 mb-4 border-b border-gray-200 pb-2">Project Overview</h3>
                      <p className="text-sm text-gray-700 leading-relaxed mb-4">
                        {activeProject.details}
                      </p>
                      {activeProject.id === 'quadruped' && (
                        <>
                          <p className="text-sm text-gray-700 leading-relaxed mb-6">
                            The previous knee mechanism relied on a ball screw and linear rail, which added significant weight to the robot; consequently, we developed a new mechanism to address this.
                          </p>
                          <div className="w-full h-[400px] bg-gray-100 rounded border border-gray-200 relative overflow-hidden flex flex-col items-center justify-center mb-4">
                            <StlViewer folder="knee_mechanism" cameraPosition={[102.7, -371.5, -4.5]} />
                            <div className="absolute bottom-2 right-2 bg-white/90 px-2 py-1 text-[9px] text-gray-600 rounded font-mono border border-gray-200 pointer-events-none">Knee Mechanism CAD</div>
                          </div>
                        </>
                      )}
                    </div>

                    {activeProject.id === 'quadruped' && (
                      <div>
                        <h3 className="text-[11px] font-bold uppercase tracking-widest text-gray-400 mb-4 border-b border-gray-200 pb-2">Knee Actuator</h3>
                        <p className="text-sm text-gray-700 leading-relaxed mb-6">
                          For the knee mechanism, we utilized an EaglePower LA 8308 motor paired with a custom planetary gearbox; to minimize weight, we replaced standard metal gears with PA6-GF gears.
                        </p>
                        <div className="w-full h-[400px] bg-gray-100 rounded border border-gray-200 relative overflow-hidden flex flex-col items-center justify-center mb-4">
                          <StlViewer folder="knee_actuator" cameraPosition={[150, 150, 150]} modelRotation={[-Math.PI / 2, 0, 0]} />
                          <div className="absolute bottom-2 right-2 bg-white/90 px-2 py-1 text-[9px] text-gray-600 rounded font-mono border border-gray-200 pointer-events-none">Knee Actuator CAD</div>
                        </div>
                      </div>
                    )}

                    <div>
                      <h3 className="text-[11px] font-bold uppercase tracking-widest text-gray-400 mb-4 border-b border-gray-200 pb-2">Key Engineering Contributions</h3>
                      <ul className="space-y-4">
                        {activeProject.bullets.map((bullet, idx) => {
                          const [title, ...rest] = bullet.split(': ');
                          return (
                            <li key={idx} className="text-sm text-gray-700 leading-relaxed flex items-start gap-3">
                              <span className="text-blue-600 mt-0.5">▹</span>
                              <div>
                                <strong className="text-gray-900 font-medium">{title}: </strong>
                                {rest.join(': ')}
                              </div>
                            </li>
                          );
                        })}
                      </ul>
                    </div>
                  </div>

                  {/* Data Visualization Sidebar */}
                  {activeProject.visualType !== 'none' && renderVisualization(activeProject.visualType) !== null && (
                    <div className="lg:col-span-1">
                      <h3 className="text-[11px] font-bold uppercase tracking-widest text-gray-400 mb-4 border-b border-gray-200 pb-2">Data & Models</h3>
                      {renderVisualization(activeProject.visualType)}
                    </div>
                  )}
                </div>
              </div>
            </div>
          </div>
        )}
        <main className="flex-1 bg-white">
            {/* Hero / Dashboard Section */}
            <section
              id="dashboard"
              className="scroll-mt-14 min-h-[calc(100vh-3.5rem)] flex flex-col items-center justify-center text-center p-6 relative overflow-hidden"
            >
              <div
                className="absolute inset-0 bg-cover bg-center"
                style={{ backgroundImage: "url('/campus.avif')" }}
              />
              <div className="absolute inset-0 bg-gradient-to-br from-slate-900/85 via-blue-950/80 to-slate-900/90" />
              <div className="relative z-10 flex flex-col items-center">
                <img
                  src="/profile.jpg"
                  alt="Profile"
                  className="w-36 h-36 md:w-44 md:h-44 rounded-full border-4 border-white/90 shadow-2xl object-cover mb-6"
                />
                <h1 className="text-3xl md:text-5xl font-bold text-white mb-3 tracking-tight">Kshayik Champawat</h1>
                <h3 className="text-base md:text-lg text-blue-200 italic mb-8">
                  Mechanical Engineer &middot; Robotics &amp; Vehicle Dynamics &middot; BITS Pilani
                </h3>
                <button
                  onClick={() => scrollToSection('about')}
                  className="flex items-center gap-2 bg-white text-slate-900 px-6 py-3 rounded text-sm font-semibold uppercase tracking-widest transition-all hover:scale-105 active:scale-95 shadow-lg"
                >
                  Enter Portfolio
                  <ChevronDown size={16} />
                </button>
              </div>
            </section>

            {/* About Section */}
            <section id="about" className="scroll-mt-14 py-20 px-6 border-b border-gray-200 bg-gray-50">
              <div className="max-w-5xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
                <div className="lg:col-span-4 flex flex-col items-center">
                  <img
                    src="/2ndProfile.png"
                    alt="Kshayik Champawat"
                    className="w-56 h-56 rounded-full border-4 border-white shadow-lg object-cover mb-6"
                  />
                  <div className="flex gap-3 relative">
                    <button
                      onClick={handleCopyEmail}
                      aria-label="Copy email"
                      className="w-10 h-10 flex items-center justify-center rounded-full bg-slate-900 text-white hover:bg-slate-800 transition-colors shadow-sm"
                    >
                      {copied ? <Check size={16} /> : <Mail size={16} />}
                    </button>
                    {copied && (
                      <span className="absolute -top-9 left-0 whitespace-nowrap bg-slate-900 text-white text-xs font-medium px-3 py-1.5 rounded shadow-md">
                        Email copied!
                      </span>
                    )}
                    <a
                      href="https://www.linkedin.com/in/kshayik-champawat-2924762b3/"
                      target="_blank"
                      rel="noreferrer"
                      aria-label="LinkedIn"
                      className="w-10 h-10 flex items-center justify-center rounded-full bg-slate-900 text-white hover:bg-slate-800 transition-colors shadow-sm"
                    >
                      <Linkedin size={16} />
                    </a>
                  </div>
                </div>

                <div className="lg:col-span-8">
                  <h4 className="text-2xl font-bold text-gray-900 mb-1">Kshayik Champawat</h4>
                  <p className="text-blue-700 font-semibold mb-4">Final year Mechanical Engineering Student (Class of '27) | BITS Pilani Goa Campus</p>
                  <div className="space-y-4 text-gray-600 leading-relaxed mb-6">
                    <p>
                      I'm a mechanical engineer who works across the full stack of a mechanical system — from <strong className="text-gray-900 font-semibold">CAD architecture and FEA validation in SolidWorks/ANSYS</strong> to the kinematics and control logic that make a mechanism actually move. My legged-robotics work spans a <strong className="text-gray-900 font-semibold">quadruped chassis</strong> engineered for multi-directional dynamic loading and a <strong className="text-gray-900 font-semibold">hexapod</strong> leg assembly driven by inverse kinematics I derived and implemented in Python.
                    </p>
                    <p>
                      As <strong className="text-gray-900 font-semibold">Vehicle Dynamics Head</strong> for Team Gigawatt's Formula Electric car, I designed steering geometry and brake assemblies for high-G cornering and thermal loads, while managing supplier-facing procurement for the drivetrain.
                    </p>
                    <p>  
                      My research background extends into Material Science: <strong className="text-gray-900 font-semibold">benchmarking PLA/TPU shape-memory polymers</strong> and pseudo-electrical actuation methods for low-cost 4D-printed smart materials, <strong className="text-gray-900 font-semibold">published as a research paper.</strong>
                    </p>
                  </div>

                  <p className="text-lg font-bold text-gray-900 mb-4">Learn more about my:</p>
                  <div className="flex flex-wrap gap-3">
                    {[
                      { id: 'skills', label: 'Skills' },
                      { id: 'projects', label: 'Projects' },
                      { id: 'papers', label: 'Papers' },
                      { id: 'timeline', label: 'Timeline' },
                      { id: 'resume', label: 'Resume' },
                    ].map(link => (
                      <button
                        key={link.id}
                        onClick={() => scrollToSection(link.id)}
                        className="flex items-center gap-2 px-4 py-2 rounded text-xs font-semibold uppercase tracking-widest bg-slate-900 text-white hover:bg-slate-800 transition-colors shadow-sm"
                      >
                        {link.id === 'resume' && <FileText size={14} />}
                        {link.label}
                      </button>
                    ))}
                  </div>
                </div>
              </div>
            </section>

            {/* Skills Section */}
            <section id="skills" className="scroll-mt-14 py-20 px-6 md:px-12 bg-blue-700 text-white">
              <div className="max-w-6xl mx-auto">
                <h2 className="text-4xl font-bold text-center mb-3">Skills</h2>
                <p className="text-center text-blue-100 mb-16 max-w-2xl mx-auto">
                  The tools and technical disciplines I use to take a mechanical system from concept, through simulation, to a validated, manufacturable design.
                </p>
                <div className="grid grid-cols-1 md:grid-cols-3 gap-x-6 gap-y-10">
                  {skills.map((skill, idx) => (
                    <div
                      key={skill.title}
                      className={`text-center max-w-sm mx-auto p-6 rounded-xl border border-white/10 bg-white/5 transition-all duration-300 hover:bg-white/10 hover:-translate-y-1 hover:shadow-xl ${idx === skills.length - 1 ? 'md:col-start-2' : ''}`}
                    >
                      <div className="w-16 h-16 rounded-full bg-white flex items-center justify-center mb-4 mx-auto shadow-md overflow-hidden">
                        <img src={skill.image} alt={skill.title} className="w-10 h-10 object-contain" />
                      </div>
                      <span className="inline-block text-[10px] font-bold tracking-widest uppercase text-blue-200 bg-blue-800/60 border border-blue-400/30 px-2 py-0.5 rounded mb-2">
                        {skill.tag}
                      </span>
                      <h4 className="font-bold text-lg mb-2">{skill.title}</h4>
                      <p className="text-blue-100 text-sm leading-relaxed">{skill.blurb}</p>
                    </div>
                  ))}
                </div>
              </div>
            </section>

            {/* Projects Section */}
            <section id="projects" className="scroll-mt-14 py-20 px-6 border-b border-gray-200">
              <div className="max-w-5xl mx-auto">
                
                <h2 className="text-3xl font-bold text-gray-900 mb-3 text-center">Projects</h2>
                <p className="text-gray-500 text-center mb-14 max-w-2xl mx-auto">
                  A selection of the robotics, vehicle dynamics, and materials research projects I've worked on.
                </p>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                  {projects.map((project) => (
                    <div
                      key={project.id}
                      onClick={() => setActiveProject(project)}
                      className="relative rounded-lg overflow-hidden cursor-pointer group border border-gray-200 shadow-sm hover:shadow-xl transition-all duration-300 h-72 bg-gray-100"
                    >
                      <img
                        src={project.image}
                        alt={project.title}
                        className="absolute inset-0 w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-slate-900/90 via-slate-900/20 to-transparent opacity-80 group-hover:opacity-95 transition-opacity" />
                      <div className="absolute inset-0 flex flex-col justify-end p-6">
                        <span className={`inline-block w-fit text-[9px] font-bold tracking-widest uppercase px-2 py-1 rounded border mb-2 ${project.tagBg} ${project.tagColor} ${project.tagBorder}`}>
                          {project.tag}
                        </span>
                        <h4 className="font-bold text-xl text-white mb-1">{project.title}</h4>
                        <p className="text-gray-200 text-xs leading-relaxed opacity-0 group-hover:opacity-100 max-h-0 group-hover:max-h-20 overflow-hidden transition-all duration-300">
                          {project.description}
                        </p>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </section>

            {/* Papers Section */}
            <section id="papers" className="scroll-mt-14 py-20 px-6 bg-blue-700 text-white text-center">
              <div className="max-w-3xl mx-auto">
                <h2 className="text-3xl font-bold mb-10">Papers</h2>
                
                <a href="/4d_printing_research.pdf" target="_blank" rel="noreferrer" className="block text-xl font-bold hover:underline mb-2">
                  Cost-Effective 4D Printing of Pseudo-Electrically Actuated Multi-Filament Shape Memory Polymers
                </a>
                <p className="text-blue-100 mb-4">Kshayik Champawat</p>
                <a
                  href="/4d_printing_research.pdf"
                  download="4D_Printed_Polymers_Research.pdf"
                  className="inline-flex items-center gap-2 text-sm font-semibold hover:underline"
                >
                  <Download size={14} /> Download
                </a>
              </div>
            </section>

            {/* Timeline Section */}
            <section id="timeline" className="scroll-mt-14 py-20 px-6 border-b border-gray-200">
              <div className="max-w-3xl mx-auto">
                <h2 className="text-3xl font-bold text-gray-900 mb-3 text-center">Timeline</h2>
                <p className="text-gray-500 text-center mb-14">
                  A summary of my research, engineering leadership, and lab responsibilities at BITS Pilani Goa.
                </p>
                <div className="relative border-l-2 border-dashed border-gray-300 ml-4 space-y-12">
                  {timelineItems.map((item, idx) => (
                    <div key={idx} className={`relative pl-8 group ${item.isPlaceholder ? 'opacity-50' : ''}`}>
                      <span className={`absolute -left-[9px] top-1 w-4 h-4 rounded-full border-2 border-white shadow transition-transform duration-300 group-hover:scale-125 ${item.isPlaceholder ? 'bg-gray-300' : 'bg-blue-700'}`} />
                      <div className="rounded-lg p-4 -ml-4 transition-colors duration-300 group-hover:bg-gray-50">
                        <h5 className={`text-xs font-bold uppercase tracking-widest mb-1 ${item.isPlaceholder ? 'text-gray-400' : 'text-blue-700'}`}>
                          {item.period}
                        </h5>
                        <h4 className="font-bold text-gray-900 mb-1">{item.role} &middot; {item.org}</h4>
                        <p className={`text-sm leading-relaxed ${item.isPlaceholder ? 'text-gray-400 italic' : 'text-gray-500'}`}>
                          {item.body}
                        </p>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </section>

            {/* Resume Section */}
            <section id="resume" className="scroll-mt-14 py-20 px-6 flex flex-col items-center justify-center text-center border-b border-gray-200 bg-gray-50">
              <h2 className="text-3xl font-bold text-gray-900 mb-6">Resume</h2>
              <p className="text-gray-500 mb-8 max-w-xl leading-relaxed">
                You can view or download my latest resume below.
              </p>
              <div className="flex flex-wrap justify-center gap-4">
                <a
                  href="/resume.pdf"
                  target="_blank"
                  rel="noreferrer"
                  className="flex items-center gap-2 bg-blue-700 hover:bg-blue-800 text-white px-6 py-3 rounded text-sm font-medium transition-all hover:scale-105 active:scale-95 shadow-lg"
                >
                  <FileText size={16} />
                  View Resume
                </a>
                <a
                  href="/resume.pdf"
                  download="Kshayik_Champawat_Resume.pdf"
                  className="flex items-center gap-2 bg-white hover:bg-gray-100 border border-gray-300 text-gray-800 px-6 py-3 rounded text-sm font-medium transition-all hover:scale-105 active:scale-95 shadow-sm"
                >
                  <Download size={16} />
                  Download
                </a>
              </div>
            </section>

            {/* Contact Section */}
            <section
              id="contact"
              className="scroll-mt-14 py-20 px-6 flex flex-col items-center justify-center text-center relative overflow-hidden bg-slate-900"
              style={{
                backgroundImage: 'radial-gradient(rgba(255,255,255,0.08) 1px, transparent 1px)',
                backgroundSize: '18px 18px',
              }}
            >
              <h2 className="text-4xl font-bold text-white mb-8 relative z-10">Contact Me</h2>
              <div className="relative z-10 space-y-3 text-lg">
                <p className="text-white">
                  <strong>Email:</strong>{' '}
                  <a href="mailto:f20231101@goa.bits-pilani.ac.in" className="text-amber-400 hover:text-amber-300 transition-colors">
                    f20231101@goa.bits-pilani.ac.in
                  </a>

                </p>
                <p className="text-white">
                  <strong>Phone:</strong>{' '}
                  <a href="tel:+91 77288 92808" className="text-amber-400 hover:text-amber-300 transition-colors">
                    +91 77288 92808
                  </a>
                </p>
                <p className="text-white">
                  <strong>LinkedIn:</strong>{' '}
                  <a
                    href="https://www.linkedin.com/in/kshayik-champawat-2924762b3/"
                    target="_blank"
                    rel="noreferrer"
                    className="text-amber-400 hover:text-amber-300 transition-colors"
                  >
                    linkedin.com/in/kshayik-champawat
                  </a>
                </p>
              </div>
            </section>

            {/* Footer */}
            <footer className="py-6 px-6 border-t border-gray-200 text-center text-xs text-gray-400">
              &copy; {new Date().getFullYear()} Kshayik Champawat. All rights reserved.
            </footer>
        </main>
      </div>
    </div>
  );
}
