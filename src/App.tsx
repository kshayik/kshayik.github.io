/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useEffect, useState } from 'react';
import { ArrowLeft, Box, LineChart, FileSpreadsheet, Mail, User, Linkedin, Check, Download, FileText, ExternalLink, Sun, Moon } from 'lucide-react';
import StlViewer from './components/StlViewer';
import BackgroundCanvas from './components/BackgroundCanvas';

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
    tagColor: 'text-blue-400',
    tagBg: 'bg-blue-900/30',
    tagBorder: 'border-blue-500/30',
    image: '/quadruped.png',
    description: 'Custom chassis and knee mechanism design for a student built quadruped robot.',
    details: `In the pursuit of developing a robust legged locomotion platform, I designed a custom chassis for a quadruped robot with a strict focus on structural architecture. The primary objective was to engineer a frame capable of withstanding the complex, multi-directional dynamic forces generated during various gaits, such as trotting and bounding.`,
    bullets: [
      'Structural Architecture: Conceptualized and designed the core frame in SolidWorks, ensuring adequate housing for actuators while maintaining a low center of gravity.',
      'Optimization: Conducted extensive FEA (Finite Element Analysis) using ANSYS to optimize the strength-to-weight ratio.',
      'Dynamic Load Handling: Calculated peak loads on the chassis joints during dynamic locomotion to eliminate stress concentrations and prevent mechanical failure.'
    ],
    visualType: 'none',
  },
  {
    id: 'gigawatt',
    title: 'Formula Electric Car',
    tag: 'PLOTLY INTERACTIVE',
    tagColor: 'text-green-400',
    tagBg: 'bg-green-900/30',
    tagBorder: 'border-green-500/30',
    image: '/formula.jpg',
    description: 'Vehicle Dynamics Head for team gigawatt a formula student team. Designed brake assemblies and steering geometry.',
    details: `As the Vehicle Dynamics Head for Team Gigawatt, I led the steering design and manufacturing for our Formula Electric vehicle competing in Formula Bharat 26. My role required a rigorous balance of mechanical design, kinematic analysis, and project management to deliver a highly competitive racing platform.`,
    bullets: [
      'Steering Geometry & Kinematics: Designed the complete steering geometry, optimizing Ackermann angles, caster, and camber curves to maximize tire contact patch during high-G cornering.',
      'Brake Assemblies: Engineered lightweight, high-performance brake assemblies capable of dissipating thermal loads efficiently under extreme track conditions.',
      'Cross-Functional Leadership: Managed cross-functional integration of vehicled dynamics with all other subsystems.',
      'Procurement & Supply Chain: Spearheaded component procurement, establishing technical requirements and liaising with suppliers.'
    ],
    visualType: 'none',
  },
  {
    id: '4dprinting',
    title: '4D Printing of Polymers',
    tag: 'CSV ANALYSIS',
    tagColor: 'text-purple-400',
    tagBg: 'bg-purple-900/30',
    tagBorder: 'border-purple-500/30',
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
  },
  {
    id: 'spiderbot',
    title: 'Spiderbot (Hexapod)',
    tag: 'CODE MODULE',
    tagColor: 'text-amber-400',
    tagBg: 'bg-amber-900/30',
    tagBorder: 'border-amber-500/30',
    image: '/quadruped_photo.jpeg',
    description: 'Development of hexapod leg mechanisms focusing on dynamic forces and structural rigidity.',
    details: `This project involved the mechanical design and kinematic modeling of a leg mechanism for a hexapod robot ("Spiderbot"). The core challenge lay in managing the dynamic forces exerted on the joints during multi-legged, alternating tripod gaits, ensuring smooth and efficient locomotion.`,
    bullets: [
      'Mechanism Design: Developed a multi-DOF (Degree of Freedom) leg assembly optimized for maximum workspace and minimal torque requirements at the servo joints.',
      'Dynamic Analysis: Analyzed the dynamic forces and payload distribution across the legs during various phases of the walking cycle.',
      'Mathematical Modeling: Implemented inverse kinematics equations to translate desired foot-tip coordinates into precise joint angles.'
    ],
    visualType: 'code',
  }
];

function getProjectFromHash(): Project | null {
  if (typeof window === 'undefined') return null;
  const match = window.location.hash.match(/^#project=(.+)$/);
  if (!match) return null;
  return projects.find((p) => p.id === match[1]) ?? null;
}

export default function App() {
  const [activeProject, setActiveProject] = useState<Project | null>(() => getProjectFromHash());
  const [copied, setCopied] = useState(false);
  const [theme, setTheme] = useState<'dark' | 'light'>(() =>
    typeof window !== 'undefined' && localStorage.getItem('theme') === 'light' ? 'light' : 'dark'
  );
  const isLight = theme === 'light';

  useEffect(() => {
    localStorage.setItem('theme', theme);
  }, [theme]);

  useEffect(() => {
    if (activeProject) {
      window.scrollTo(0, 0);
    }
  }, [activeProject]);

  useEffect(() => {
    const handlePopState = () => {
      const next = getProjectFromHash();
      setActiveProject(next);
      if (!next) {
        setTimeout(() => scrollToSection('projects'), 50);
      }
    };
    window.addEventListener('popstate', handlePopState);
    return () => window.removeEventListener('popstate', handlePopState);
  }, []);

  const openProject = (project: Project) => {
    window.history.pushState({ projectId: project.id }, '', `#project=${project.id}`);
    setActiveProject(project);
  };

  const closeProject = (sectionId: string) => {
    if (window.location.hash.startsWith('#project=')) {
      window.history.replaceState(null, '', window.location.pathname + window.location.search);
    }
    setActiveProject(null);
    setTimeout(() => scrollToSection(sectionId), 100);
  };

  const handleCopyEmail = () => {
    navigator.clipboard.writeText("ksha.champ2004@gmail.com");
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const scrollToSection = (id: string) => {
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  const renderVisualization = (type: string) => {
    switch (type) {
      case '3d':
        return null;
      case 'code':
        return (
          <div className={`w-full p-4 rounded border font-mono text-xs overflow-x-auto ${isLight ? 'bg-[#F7F1E6] border-[#DFD2BE]' : 'bg-[#0A0806] border-[#2A2016]'}`}>
            <div className={`italic mb-3 text-[10px] border-b pb-2 ${isLight ? 'text-amber-700 border-[#E5DAC8]' : 'text-amber-400 border-[#2A2016]'}`}># Inverse Kinematics</div>
            <div className={`mt-2 ${isLight ? 'text-[#2C2117]' : 'text-[#E2D9CE]'}`}>def <span className={isLight ? 'text-amber-800 font-semibold' : 'text-amber-300'}>calculate_angles</span>(pos):</div>
            <div className={`ml-4 mt-1 ${isLight ? 'text-[#8C7A65]' : 'text-[#756A5C]'}`}># L1, L2, L3 linkage lengths</div>
            <div className={`ml-4 ${isLight ? 'text-[#2C2117]' : 'text-[#E2D9CE]'}`}>L1, L2, L3 = 105, 150, 200</div>
            <div className={`ml-4 mt-1 ${isLight ? 'text-[#2C2117]' : 'text-[#E2D9CE]'}`}>x, y, z = pos</div>
            <div className={`ml-4 ${isLight ? 'text-[#2C2117]' : 'text-[#E2D9CE]'}`}>phi = math.atan2(y, x)</div>
            <div className={`ml-4 ${isLight ? 'text-[#2C2117]' : 'text-[#E2D9CE]'}`}>d = math.sqrt(x**2 + y**2)</div>
            <div className={`ml-4 mt-1 ${isLight ? 'text-[#2C2117]' : 'text-[#E2D9CE]'}`}>theta2 = math.acos(<br />&nbsp;&nbsp;(d**2 + h**2 - L1**2 - L2**2)<br />&nbsp;&nbsp;/ (-2*L1*L2)<br />)</div>
            <div className={`ml-4 mt-2 ${isLight ? 'text-orange-700 font-semibold' : 'text-orange-400'}`}>return <span className={isLight ? 'text-[#2C2117] font-normal' : 'text-[#E2D9CE]'}>(phi, theta2)</span></div>
          </div>
        );

      case 'plot':
        return (
          <div className={`w-full h-64 rounded border flex flex-col p-4 ${isLight ? 'bg-[#FFFCF7] border-[#DFD2BE]' : 'bg-[#110D09] border-[#2A2016]'}`}>
            <div className="flex justify-between items-center mb-4">
              <span className={`text-[10px] font-mono uppercase ${isLight ? 'text-[#756A5C]' : 'text-[#8C8172]'}`}>Lateral G-Force</span>
              <LineChart className="text-amber-500" size={16} />
            </div>
            <div className={`flex-1 flex items-end gap-1 px-1 pb-1 border-b border-l ${isLight ? 'border-[#DFD2BE]' : 'border-[#2A2016]'}`}>
              <div className="bg-amber-500/40 w-full h-[60%] hover:bg-amber-500/80 transition-all cursor-pointer rounded-t-sm"></div>
              <div className="bg-amber-500/60 w-full h-[40%] hover:bg-amber-500/80 transition-all cursor-pointer rounded-t-sm"></div>
              <div className="bg-amber-500/40 w-full h-[80%] hover:bg-amber-500/80 transition-all cursor-pointer rounded-t-sm"></div>
              <div className="bg-amber-500/50 w-full h-[55%] hover:bg-amber-500/80 transition-all cursor-pointer rounded-t-sm"></div>
              <div className="bg-amber-500/70 w-full h-[95%] hover:bg-amber-500/80 transition-all cursor-pointer rounded-t-sm"></div>
              <div className="bg-amber-500/40 w-full h-[65%] hover:bg-amber-500/80 transition-all cursor-pointer rounded-t-sm"></div>
              <div className="bg-amber-500/80 w-full h-[85%] hover:bg-amber-500/80 transition-all cursor-pointer rounded-t-sm"></div>
              <div className="bg-amber-500/50 w-full h-[45%] hover:bg-amber-500/80 transition-all cursor-pointer rounded-t-sm"></div>
            </div>
            <div className={`flex justify-between text-[9px] font-mono mt-2 ${isLight ? 'text-[#8C7A65]' : 'text-[#756A5C]'}`}>
              <span>0.0s</span><span>5.0s</span><span>10.0s</span>
            </div>
          </div>
        );
      case 'pdf':
        return (
          <div className={`w-full h-[500px] rounded border flex flex-col overflow-hidden ${isLight ? 'bg-[#FFFCF7] border-[#DFD2BE]' : 'bg-[#110D09] border-[#2A2016]'}`}>
            <div className={`flex justify-between items-center px-4 py-3 border-b ${isLight ? 'bg-[#F3EADF] border-[#DFD2BE]' : 'bg-[#1A130C] border-[#2A2016]'}`}>
              <span className={`text-xs font-bold tracking-widest uppercase ${isLight ? 'text-[#5C4E3E]' : 'text-[#B0A596]'}`}>Research Paper</span>
              <a
                href="/4d_printing_research.pdf"
                download="4D_Printed_Polymers_Research.pdf"
                className={`flex items-center gap-2 text-[10px] transition-colors border px-3 py-1 rounded ${isLight ? 'text-amber-800 hover:text-amber-900 border-amber-700/35 bg-amber-500/15 hover:bg-amber-500/25' : 'text-amber-400 hover:text-amber-300 border-amber-500/30 bg-amber-500/10 hover:bg-amber-500/20'}`}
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
    <div className={`relative bg-gradient-to-br w-full min-h-screen flex flex-col font-sans overflow-x-hidden transition-colors duration-300 ${isLight ? 'from-[#FAF6EF] via-[#F2E9DB] to-[#FAF6EF] text-[#5C4E3E]' : 'from-[#070605] via-[#100C08] to-[#080706] text-[#B0A596]'}`}>
      {/* Ambient dark/light gold & bronze glows */}
      <div className="fixed inset-0 pointer-events-none z-0 overflow-hidden">
        <div className={`absolute -top-40 -left-40 w-[560px] h-[560px] rounded-full blur-[130px] ${isLight ? 'bg-amber-400/15' : 'bg-amber-500/10'}`} />
        <div className={`absolute top-1/3 -right-40 w-[500px] h-[500px] rounded-full blur-[130px] ${isLight ? 'bg-orange-300/15' : 'bg-orange-700/10'}`} />
        <div className={`absolute -bottom-40 left-1/3 w-[520px] h-[520px] rounded-full blur-[130px] ${isLight ? 'bg-yellow-300/12' : 'bg-yellow-700/8'}`} />
      </div>
      <BackgroundCanvas theme={theme} />

      {/* Top Navigation Bar */}
      <nav className={`h-14 border-b flex items-center px-6 justify-between backdrop-blur-md md:fixed w-full top-0 z-50 transition-colors duration-300 ${isLight ? 'border-[#DFD2BE] bg-[#FAF6EF]/85' : 'border-amber-500/15 bg-[#070605]/85'}`}>
        <div className="flex items-center gap-3">
          {/* Light / Dark Mode Toggle Switch (top-left) */}
          <button
            type="button"
            onClick={() => setTheme(isLight ? 'dark' : 'light')}
            aria-label={isLight ? 'Switch to dark mode' : 'Switch to light mode'}
            title={isLight ? 'Switch to dark mode' : 'Switch to light mode'}
            className={`relative inline-flex h-7 w-12 items-center rounded-full border transition-colors cursor-pointer ${isLight ? 'bg-[#EFE7DA] border-amber-700/30' : 'bg-[#1A130C] border-amber-500/35'}`}
          >
            <span
              className={`inline-flex h-5 w-5 items-center justify-center rounded-full shadow transition-transform duration-200 ${isLight ? 'translate-x-6 bg-amber-600 text-white' : 'translate-x-1 bg-amber-500 text-[#090705]'}`}
            >
              {isLight ? <Sun size={11} /> : <Moon size={11} />}
            </span>
          </button>
          <span className="font-bold tracking-tighter text-[#7A4B0E] text-xl">KSHAYIK'S PORTFOLIO</span>
        </div>
        <div className={`hidden md:flex gap-6 text-xs font-medium uppercase tracking-widest ${isLight ? 'text-[#6E5F4E]' : 'text-[#8C8172]'}`}>
          <span
            className={`cursor-pointer transition-colors ${isLight ? 'hover:text-amber-700' : 'hover:text-amber-300'}`}
            onClick={() => closeProject('dashboard')}
          >
            Dashboard
          </span>
          <span
            className={`cursor-pointer transition-colors ${isLight ? 'hover:text-amber-700' : 'hover:text-amber-300'}`}
            onClick={() => closeProject('projects')}
          >
            Projects
          </span>
          <span
            className={`cursor-pointer transition-colors ${isLight ? 'hover:text-amber-700' : 'hover:text-amber-300'}`}
            onClick={() => closeProject('experience')}
          >
            Experience
          </span>
          <span
            className={`cursor-pointer transition-colors ${isLight ? 'hover:text-amber-700' : 'hover:text-amber-300'}`}
            onClick={() => closeProject('resume')}
          >
            Resume
          </span>
          <span
            className={`cursor-pointer transition-colors ${isLight ? 'hover:text-amber-700' : 'hover:text-amber-300'}`}
            onClick={() => closeProject('contact')}
          >
            Contact
          </span>
        </div>
      </nav>

      <div className="relative z-10 flex flex-1 flex-col md:pt-14">
        {activeProject ? (
          <main className="flex-1 bg-transparent p-6 min-h-[calc(100vh-3.5rem)]">
            <div className="max-w-4xl mx-auto pb-12">
              <button
                onClick={() => closeProject('projects')}
                className={`flex items-center gap-2 transition-colors mb-8 text-sm font-medium ${isLight ? 'text-[#6E5F4E] hover:text-amber-700' : 'text-[#8C8172] hover:text-amber-300'}`}
              >
                <ArrowLeft size={16} />
                Back to Projects
              </button>

              {/* Detail Header & Image */}
              <div className="flex flex-col lg:flex-row gap-8 mb-12">
                <div className={`w-full lg:w-2/5 h-[300px] md:h-[420px] rounded-lg overflow-hidden border shadow-lg ${isLight ? 'border-[#DFD2BE] bg-[#EFE7DA]' : 'border-[#2A2016] bg-[#080706]'}`}>
                  <img src={activeProject.image} alt={activeProject.title} className={`w-full h-full object-cover hover:scale-105 transition-transform duration-500 ${isLight ? 'opacity-95' : 'opacity-90'}`} />
                </div>

                <div className="w-full lg:w-3/5 flex flex-col justify-center">
                  <div>
                    <h1 className={`text-3xl md:text-4xl font-bold mb-6 tracking-tight ${isLight ? 'text-[#1F1710]' : 'text-[#FAF6F0]'}`}>{activeProject.title}</h1>
                    <p className={`text-base leading-relaxed ${isLight ? 'text-[#5C4E3E]' : 'text-[#B0A596]'}`}>{activeProject.description}</p>
                  </div>
                </div>
              </div>

              <div className="grid grid-cols-1 lg:grid-cols-3 gap-10">
                {/* Main Content */}
                <div className={`${activeProject.visualType === 'none' || renderVisualization(activeProject.visualType) === null ? 'lg:col-span-3' : 'lg:col-span-2'} space-y-8`}>
                  <div>
                    <h3 className={`text-[11px] font-bold uppercase tracking-widest mb-4 border-b pb-2 ${isLight ? 'text-amber-700 border-[#E5DAC8]' : 'text-amber-500/75 border-[#2A2016]'}`}>Project Overview</h3>
                    <p className={`text-sm leading-relaxed mb-4 ${isLight ? 'text-[#5C4E3E]' : 'text-[#B0A596]'}`}>
                      {activeProject.details}
                    </p>
                    {activeProject.id === 'gigawatt' && (
                      <>
                        <div className="mb-8">
                          <div className={`w-full h-[500px] rounded border relative overflow-hidden flex flex-col items-center justify-center mb-2 ${isLight ? 'bg-[#FFFCF7] border-[#DFD2BE]' : 'bg-[#110D09]/85 border-[#2A2016]'}`}>
                            <StlViewer folder="steering_cad" theme={theme} />
                            <div className={`absolute bottom-2 right-2 px-2 py-1 text-[9px] rounded font-mono border pointer-events-none ${isLight ? 'bg-[#FAF6EF]/90 text-[#5C4E3E] border-[#DFD2BE]' : 'bg-[#070605]/85 text-[#B0A596] border-[#2A2016]'}`}>Interactive 3D Viewer</div>
                          </div>
                          <p className={`text-center text-xs italic mt-2 ${isLight ? 'text-[#8C7A65]' : 'text-[#756A5C]'}`}>Assembly of steering system</p>
                        </div>
                        <div className="mb-8">
                          <h3 className={`text-[11px] font-bold uppercase tracking-widest mb-4 border-b pb-2 ${isLight ? 'text-amber-700 border-[#E5DAC8]' : 'text-amber-500/75 border-[#2A2016]'}`}>Kinematic Analysis Script</h3>
                          <div className={`rounded-md border p-4 overflow-x-auto mb-2 ${isLight ? 'bg-[#F7F1E6] border-[#DFD2BE]' : 'bg-[#110D09]/85 border-[#2A2016]'}`}>
                            <pre className={`text-xs font-mono leading-relaxed ${isLight ? 'text-[#5C3A0B]' : 'text-amber-400/90'}`}>
{`l=1650; %l= wheelbase of car
w=1195.62; %t= trackwidth-kingpin offset
d=150; %d= steering moment arm length
a=linspace(26,36,10);%beta= steering moment arm angle in
beta=(pi/180)*a;
k=linspace(1,26,50);
deltai=(pi/180)*a;

syms deltao real;
eq=sin(beta+deltai)+sin(beta-deltao)==(w/d)+sqrt(((w/d)-2*sin(beta)).^(2)-(cos(beta-deltao)-cos(beta+deltai)).^2);
vpasolve (eq,deltao)`}
                            </pre>
                          </div>
                          <p className={`text-center text-xs italic mt-2 ${isLight ? 'text-[#8C7A65]' : 'text-[#756A5C]'}`}>Code of Ackerman steering geometry</p>
                        </div>
                        <div className="mb-6">
                          <h3 className={`text-[11px] font-bold uppercase tracking-widest mb-4 border-b pb-2 ${isLight ? 'text-amber-700 border-[#E5DAC8]' : 'text-amber-500/75 border-[#2A2016]'}`}>Analysis Result</h3>
                          <div className={`w-full rounded border relative overflow-hidden flex flex-col items-center justify-center mb-2 ${isLight ? 'bg-[#FFFCF7] border-[#DFD2BE]' : 'bg-[#110D09]/85 border-[#2A2016]'}`}>
                            <img src="/steering_analysis.png" alt="Steering Analysis Result" className="w-full h-auto object-cover opacity-95 hover:opacity-100 transition-opacity duration-300" />
                          </div>
                          <p className={`text-center text-xs italic mt-2 ${isLight ? 'text-[#8C7A65]' : 'text-[#756A5C]'}`}>Front suspension geometry</p>
                        </div>
                      </>
                    )}
                    {activeProject.id === 'quadruped' && (
                      <>
                        <p className={`text-sm leading-relaxed mb-6 ${isLight ? 'text-[#5C4E3E]' : 'text-[#B0A596]'}`}>
                          The previous knee mechanism relied on a ball screw and linear rail, which added significant weight to the robot; consequently, we developed a new mechanism to address this.
                        </p>
                        <div className={`w-full h-[500px] rounded border relative overflow-hidden flex flex-col items-center justify-center mb-4 ${isLight ? 'bg-[#FFFCF7] border-[#DFD2BE]' : 'bg-[#110D09]/85 border-[#2A2016]'}`}>
                          <StlViewer folder="knee_mechanism" cameraPosition={[102.7, -371.5, -4.5]} theme={theme} />
                          <div className={`absolute bottom-2 right-2 px-2 py-1 text-[9px] rounded font-mono border pointer-events-none ${isLight ? 'bg-[#FAF6EF]/90 text-[#5C4E3E] border-[#DFD2BE]' : 'bg-[#070605]/85 text-[#B0A596] border-[#2A2016]'}`}>Knee Mechanism CAD</div>
                        </div>
                      </>
                    )}
                  </div>

                  {activeProject.id === 'quadruped' && (
                    <>
                      <div>
                        <h3 className={`text-[11px] font-bold uppercase tracking-widest mb-4 border-b pb-2 ${isLight ? 'text-amber-700 border-[#E5DAC8]' : 'text-amber-500/75 border-[#2A2016]'}`}>Knee Actuator</h3>
                        <p className={`text-sm leading-relaxed mb-6 ${isLight ? 'text-[#5C4E3E]' : 'text-[#B0A596]'}`}>
                          For the knee mechanism, we utilized an EaglePower LA 8308 motor paired with a custom planetary gearbox; to minimize weight, we replaced standard metal gears with PA6-GF gears.
                        </p>
                        <div className={`w-full h-[500px] rounded border relative overflow-hidden flex flex-col items-center justify-center mb-4 ${isLight ? 'bg-[#FFFCF7] border-[#DFD2BE]' : 'bg-[#110D09]/85 border-[#2A2016]'}`}>
                          <StlViewer folder="knee_actuator" cameraPosition={[150, 150, 150]} modelRotation={[-Math.PI / 2, 0, 0]} theme={theme} />
                          <div className={`absolute bottom-2 right-2 px-2 py-1 text-[9px] rounded font-mono border pointer-events-none ${isLight ? 'bg-[#FAF6EF]/90 text-[#5C4E3E] border-[#DFD2BE]' : 'bg-[#070605]/85 text-[#B0A596] border-[#2A2016]'}`}>Knee Actuator CAD</div>
                        </div>
                      </div>
                      <div>
                        <h3 className={`text-[11px] font-bold uppercase tracking-widest mb-4 border-b pb-2 ${isLight ? 'text-amber-700 border-[#E5DAC8]' : 'text-amber-500/75 border-[#2A2016]'}`}>Simulation</h3>
                        <div className={`w-full rounded border relative overflow-hidden flex flex-col items-center justify-center mb-4 ${isLight ? 'bg-[#FFFCF7] border-[#DFD2BE]' : 'bg-[#110D09]/85 border-[#2A2016]'}`}>
                          <video 
                            src="/quadruped_video.mp4" 
                            autoPlay 
                            loop 
                            muted 
                            playsInline 
                            className="w-full h-auto object-cover"
                          />
                        </div>
                      </div>
                    </>
                  )}

                  <div>
                    <h3 className={`text-[11px] font-bold uppercase tracking-widest mb-4 border-b pb-2 ${isLight ? 'text-amber-700 border-[#E5DAC8]' : 'text-amber-500/75 border-[#2A2016]'}`}>Key Engineering Contributions</h3>
                    <ul className="space-y-4">
                      {activeProject.bullets.map((bullet, idx) => {
                        const [title, ...rest] = bullet.split(': ');
                        return (
                          <li key={idx} className={`text-sm leading-relaxed flex items-start gap-3 ${isLight ? 'text-[#5C4E3E]' : 'text-[#B0A596]'}`}>
                            <span className={`mt-0.5 ${isLight ? 'text-amber-600' : 'text-amber-500'}`}>▹</span>
                            <div>
                              <strong className={`font-medium ${isLight ? 'text-[#1F1710]' : 'text-[#FAF6F0]'}`}>{title}: </strong>
                              {rest.join(': ')}
                            </div>
                          </li>
                        );
                      })}
                    </ul>
                  </div>

                  {activeProject.id === 'quadruped' && (
                    <div className={`mt-8 pt-6 border-t ${isLight ? 'border-[#E5DAC8]' : 'border-[#2A2016]'}`}>
                      <a 
                        href="https://erc-bpgc.github.io/Quadruped/" 
                        target="_blank" 
                        rel="noopener noreferrer" 
                        className={`inline-flex items-center justify-center gap-2 px-6 py-3 border text-sm font-medium rounded transition-colors w-full ${isLight ? 'bg-[#F3EADF] border-amber-700/30 hover:border-amber-700 hover:bg-[#EAE0D0] text-[#1F1710]' : 'bg-[#1A130C] border-amber-500/30 hover:border-amber-400 hover:bg-[#241B11] text-[#FAF6F0]'}`}
                      >
                        <ExternalLink size={16} className={isLight ? 'text-amber-700' : 'text-amber-400'} />
                        View Full Project Documentation
                      </a>
                    </div>
                  )}
                </div>

                {/* Data Visualization Sidebar */}
                {activeProject.visualType !== 'none' && renderVisualization(activeProject.visualType) !== null && (
                  <div className="lg:col-span-1">
                    <h3 className={`text-[11px] font-bold uppercase tracking-widest mb-4 border-b pb-2 ${isLight ? 'text-amber-700 border-[#E5DAC8]' : 'text-amber-500/75 border-[#2A2016]'}`}>Data & Models</h3>
                    {renderVisualization(activeProject.visualType)}
                  </div>
                )}
              </div>
            </div>
          </main>
        ) : (
          <main className="flex-1 bg-transparent">
            {/* Dashboard Section */}
            <section id="dashboard" className={`scroll-mt-14 min-h-[calc(100vh-3.5rem)] flex flex-col items-center justify-center text-center p-4 md:p-6 border-b ${isLight ? 'border-[#E5DAC8]' : 'border-[#241B12]'}`}>
              {/* Profile Photo */}
              <div className={`w-36 h-36 md:w-44 md:h-44 rounded-full border-4 flex items-center justify-center mb-4 shadow-xl relative overflow-hidden group cursor-pointer transition-all ${isLight ? 'border-amber-600/40 bg-[#F7F1E6] hover:border-amber-600' : 'border-amber-500/35 bg-[#110D09] hover:border-amber-400'}`}>
                <img src="/profile.jpg" alt="Profile" className="w-full h-full object-cover object-center" />
              </div>

              <h1 className={`text-2xl md:text-3xl font-bold mb-2 tracking-tight ${isLight ? 'text-[#1F1710]' : 'text-[#FAF6F0]'}`}>Kshayik Champawat</h1>
              <h2 className={`text-sm md:text-base font-mono mb-4 ${isLight ? 'text-amber-700' : 'text-amber-400'}`}>Mechanical Engineering | BITS Pilani</h2>

              <div className={`text-sm md:text-base leading-relaxed mb-4 max-w-2xl space-y-3 text-left ${isLight ? 'text-[#5C4E3E]' : 'text-[#B0A596]'}`}>
                <p>
                  Hi there, welcome to my space! I’m Kshayik, a robotics and automobile enthusiast. I’m a mechanical engineer from BITS Pilani, Goa, and I’m all about building robots, watching them move, and cracking tough problems.
                </p>
                <p>
                  When I'm not building things, you can catch me swimming in sweetwater lakes, playing football, watching movies, or gaming (always up for FIFA ). Enjoy taking a look around!
                </p>
              </div>
            </section>

            {/* Projects Section */}
            <section id="projects" className={`scroll-mt-14 min-h-screen p-6 py-16 border-b flex flex-col items-center ${isLight ? 'border-[#E5DAC8]' : 'border-[#241B12]'}`}>
              <h2 className={`text-3xl font-bold mb-3 text-center w-full ${isLight ? 'text-[#1F1710]' : 'text-[#FAF6F0]'}`}>Projects</h2>
              {/* Mobile-only tap hint */}
              <p className={`md:hidden text-xs mb-8 tracking-widest uppercase ${isLight ? 'text-[#8C7A65]' : 'text-[#756A5C]'}`}>Tap a project to explore</p>
              <div className="hidden md:block mb-10 w-full" />
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6 w-full max-w-5xl mx-auto">
                {projects.map((project) => (
                  <div
                    key={project.id}
                    onClick={() => openProject(project)}
                    className={`backdrop-blur-sm border rounded-lg overflow-hidden cursor-pointer group transition-all duration-300 shadow-sm hover:shadow-lg flex flex-col ${isLight ? 'bg-[#FFFCF7]/90 border-[#DFD2BE] hover:border-amber-600/70' : 'bg-[#110D09]/85 border-[#2A2016] hover:border-amber-400/60'}`}
                  >
                    <div className={`relative overflow-hidden h-56 ${isLight ? 'bg-[#EFE7DA]' : 'bg-[#080706]'}`}>
                      <img
                        src={project.image}
                        alt={project.title}
                        className={`absolute inset-0 w-full h-full object-cover group-hover:opacity-100 group-hover:scale-110 transition-all duration-500 ${isLight ? 'opacity-95' : 'opacity-75'}`}
                      />
                    </div>
                    <div className="p-5 flex flex-col flex-1">
                      <h2 className={`font-bold text-xl transition-colors mb-3 ${isLight ? 'text-[#1F1710] group-hover:text-amber-700' : 'text-[#FAF6F0] group-hover:text-amber-400'}`}>{project.title}</h2>
                      <p className={`text-sm leading-relaxed flex-1 ${isLight ? 'text-[#5C4E3E]' : 'text-[#B0A596]/90'}`}>{project.description}</p>
                      {/* View Project footer — mobile only */}
                      <div className={`md:hidden mt-4 pt-4 border-t flex items-center justify-between ${isLight ? 'border-[#E5DAC8]' : 'border-[#2A2016]'}`}>
                        <span className={`text-xs font-semibold tracking-widest uppercase ${isLight ? 'text-amber-700' : 'text-amber-400'}`}>View Project</span>
                        <span className={`w-7 h-7 rounded-full border flex items-center justify-center ${isLight ? 'border-amber-700/35' : 'border-amber-400/40'}`}>
                          <ExternalLink size={13} className={isLight ? 'text-amber-700' : 'text-amber-400'} />
                        </span>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </section>
            {/* Experience Section */}
            <section id="experience" className={`scroll-mt-14 p-6 py-16 border-b flex flex-col items-center ${isLight ? 'border-[#E5DAC8]' : 'border-[#241B12]'}`}>
              <h2 className={`text-3xl font-bold mb-12 text-center w-full ${isLight ? 'text-[#1F1710]' : 'text-[#FAF6F0]'}`}>Experience</h2>
              <div className={`w-full max-w-5xl mx-auto backdrop-blur-sm border rounded-lg overflow-hidden shadow-lg ${isLight ? 'bg-[#FFFCF7]/90 border-[#DFD2BE]' : 'bg-[#110D09]/85 border-[#2A2016]'}`}>
                <div className="overflow-x-auto">
                  <table className="w-full text-left border-collapse">
                    <thead>
                      <tr className={`border-b ${isLight ? 'border-[#DFD2BE] bg-[#F3EADF]' : 'border-[#2A2016] bg-[#0B0907]/80'}`}>
                        <th className={`py-4 px-5 text-[11px] font-bold uppercase tracking-widest whitespace-nowrap ${isLight ? 'text-amber-800' : 'text-amber-500/80'}`}>Duration</th>
                        <th className={`py-4 px-5 text-[11px] font-bold uppercase tracking-widest whitespace-nowrap ${isLight ? 'text-amber-800' : 'text-amber-500/80'}`}>Role & Organization</th>
                        <th className={`py-4 px-5 text-[11px] font-bold uppercase tracking-widest ${isLight ? 'text-amber-800' : 'text-amber-500/80'}`}>Key Contributions</th>
                      </tr>
                    </thead>
                    <tbody className={`divide-y ${isLight ? 'divide-[#E5DAC8]' : 'divide-[#2A2016]'}`}>
                      <tr className={`transition-colors align-top ${isLight ? 'hover:bg-[#F7F0E6]' : 'hover:bg-[#1A130C]/60'}`}>
                        <td className="py-5 px-5 whitespace-nowrap">
                          <span className={`text-[11px] font-mono border px-2.5 py-1 rounded ${isLight ? 'text-amber-800 border-amber-700/30 bg-amber-500/15' : 'text-amber-400/90 border-amber-500/35 bg-amber-500/10'}`}>
                            May 2026 – Jul 2026
                          </span>
                        </td>
                        <td className="py-5 px-5 min-w-[200px]">
                          <div className={`font-bold text-base ${isLight ? 'text-[#1F1710]' : 'text-[#FAF6F0]'}`}>Mechatronics Engineering Intern</div>
                          <div className={`text-xs font-mono mt-1 uppercase tracking-wider ${isLight ? 'text-[#8C7A65]' : 'text-[#756A5C]'}`}>U DOT · Bengaluru, India</div>
                        </td>
                        <td className="py-5 px-5 min-w-[300px]">
                          <ul className="space-y-1.5">
                            <li className={`text-sm flex items-start gap-2 ${isLight ? 'text-[#5C4E3E]' : 'text-[#B0A596]'}`}><span className={`mt-0.5 ${isLight ? 'text-amber-600' : 'text-amber-500'}`}>▹</span>Designed and fabricated a custom testing rig to evaluate operational lifespan of servo motors.</li>
                            <li className={`text-sm flex items-start gap-2 ${isLight ? 'text-[#5C4E3E]' : 'text-[#B0A596]'}`}><span className={`mt-0.5 ${isLight ? 'text-amber-600' : 'text-amber-500'}`}>▹</span>Engineered a sensorless feedback control method for servo motors, reducing system latency by 4 ms.</li>
                            <li className={`text-sm flex items-start gap-2 ${isLight ? 'text-[#5C4E3E]' : 'text-[#B0A596]'}`}><span className={`mt-0.5 ${isLight ? 'text-amber-600' : 'text-amber-500'}`}>▹</span>Executed tribological wear analyses to identify the most durable material for sliding mechanisms.</li>
                            <li className={`text-sm flex items-start gap-2 ${isLight ? 'text-[#5C4E3E]' : 'text-[#B0A596]'}`}><span className={`mt-0.5 ${isLight ? 'text-amber-600' : 'text-amber-500'}`}>▹</span>Managed procurement of critical materials and components for smooth project execution.</li>
                          </ul>
                        </td>
                      </tr>

                      <tr className={`transition-colors align-top ${isLight ? 'hover:bg-[#F7F0E6]' : 'hover:bg-[#1A130C]/60'}`}>
                        <td className="py-5 px-5 whitespace-nowrap">
                          <span className={`text-[11px] font-mono border px-2.5 py-1 rounded ${isLight ? 'text-amber-800 border-amber-700/30 bg-amber-500/15' : 'text-amber-400/90 border-amber-500/35 bg-amber-500/10'}`}>
                            Apr 2025 – Present
                          </span>
                        </td>
                        <td className="py-5 px-5 min-w-[200px]">
                          <div className={`font-bold text-base ${isLight ? 'text-[#1F1710]' : 'text-[#FAF6F0]'}`}>Vehicle Dynamics Lead</div>
                          <div className={`text-xs font-mono mt-1 uppercase tracking-wider ${isLight ? 'text-[#8C7A65]' : 'text-[#756A5C]'}`}>Team Gigawatt · BITS Goa</div>
                        </td>
                        <td className="py-5 px-5 min-w-[300px]">
                          <ul className="space-y-1.5">
                            <li className={`text-sm flex items-start gap-2 ${isLight ? 'text-[#5C4E3E]' : 'text-[#B0A596]'}`}><span className={`mt-0.5 ${isLight ? 'text-amber-600' : 'text-amber-500'}`}>▹</span>Mentored a core team of 12 members on vehicle dynamics fundamentals, CAD, and design standards.</li>
                            <li className={`text-sm flex items-start gap-2 ${isLight ? 'text-[#5C4E3E]' : 'text-[#B0A596]'}`}><span className={`mt-0.5 ${isLight ? 'text-amber-600' : 'text-amber-500'}`}>▹</span>Led the car from design stage through to a finished, working vehicle for competition.</li>
                          </ul>
                        </td>
                      </tr>

                      <tr className={`transition-colors align-top ${isLight ? 'hover:bg-[#F7F0E6]' : 'hover:bg-[#1A130C]/60'}`}>
                        <td className="py-5 px-5 whitespace-nowrap">
                          <span className={`text-[11px] font-mono border px-2.5 py-1 rounded ${isLight ? 'text-amber-800 border-amber-700/30 bg-amber-500/15' : 'text-amber-400/90 border-amber-500/35 bg-amber-500/10'}`}>
                            Mar 2025 – Present
                          </span>
                        </td>
                        <td className="py-5 px-5 min-w-[200px]">
                          <div className={`font-bold text-base ${isLight ? 'text-[#1F1710]' : 'text-[#FAF6F0]'}`}>Committee Member</div>
                          <div className={`text-xs font-mono mt-1 uppercase tracking-wider ${isLight ? 'text-[#8C7A65]' : 'text-[#756A5C]'}`}>Sandbox Innovation Lab · BITS Goa</div>
                        </td>
                        <td className="py-5 px-5 min-w-[300px]">
                          <ul className="space-y-1.5">
                            <li className={`text-sm flex items-start gap-2 ${isLight ? 'text-[#5C4E3E]' : 'text-[#B0A596]'}`}><span className={`mt-0.5 ${isLight ? 'text-amber-600' : 'text-amber-500'}`}>▹</span>Maintaining lab equipment including 3D printers, CNC machines, and hand tools.</li>
                            <li className={`text-sm flex items-start gap-2 ${isLight ? 'text-[#5C4E3E]' : 'text-[#B0A596]'}`}><span className={`mt-0.5 ${isLight ? 'text-amber-600' : 'text-amber-500'}`}>▹</span>Managing timely procurement of components and materials for student innovation projects.</li>
                          </ul>
                        </td>
                      </tr>
                    </tbody>
                  </table>
                </div>
              </div>
            </section>
            {/* Resume Section */}
            <section id="resume" className={`scroll-mt-14 min-h-[50vh] p-6 py-16 flex flex-col items-center justify-center text-center border-b ${isLight ? 'border-[#E5DAC8]' : 'border-[#241B12]'}`}>
              <h2 className={`text-3xl font-bold mb-6 ${isLight ? 'text-[#1F1710]' : 'text-[#FAF6F0]'}`}>Resume</h2>
              <p className={`mb-8 max-w-xl leading-relaxed ${isLight ? 'text-[#5C4E3E]' : 'text-[#B0A596]/90'}`}>
                You can view or download my latest resume below.
              </p>
              <div className="flex flex-wrap justify-center gap-4">
                <a
                  href="/resume.pdf"
                  target="_blank"
                  rel="noreferrer"
                  className="flex items-center gap-2 bg-amber-500 hover:bg-amber-400 text-[#090705] px-6 py-3 rounded text-sm font-semibold transition-all hover:scale-105 active:scale-95 shadow-lg shadow-amber-500/15"
                >
                  <FileText size={16} />
                  View Resume
                </a>
                <a
                  href="/resume.pdf"
                  download="Kshayik_Champawat_Resume.pdf"
                  className={`flex items-center gap-2 border px-6 py-3 rounded text-sm font-medium transition-all hover:scale-105 active:scale-95 shadow-lg ${isLight ? 'bg-[#F3EADF] hover:bg-[#EAE0D0] border-amber-700/30 text-[#1F1710]' : 'bg-[#1A130C] hover:bg-[#241B11] border-amber-500/30 text-[#FAF6F0]'}`}
                >
                  <Download size={16} />
                  Download
                </a>
              </div>
            </section>

            {/* Contact Section */}
            <section id="contact" className="scroll-mt-14 min-h-[50vh] p-6 py-16 flex flex-col items-center justify-center text-center">
              <h2 className={`text-3xl font-bold mb-6 ${isLight ? 'text-[#1F1710]' : 'text-[#FAF6F0]'}`}>Contact</h2>
              <p className={`mb-8 max-w-xl leading-relaxed ${isLight ? 'text-[#5C4E3E]' : 'text-[#B0A596]/90'}`}>
                I'm currently open to new opportunities and collaborations. Feel free to reach out to me via email or connect with me on LinkedIn!
              </p>
              <div className="flex flex-wrap justify-center gap-4">
                <button
                  onClick={handleCopyEmail}
                  className="flex items-center gap-2 bg-amber-500 hover:bg-amber-400 text-[#090705] px-6 py-3 rounded text-sm font-semibold transition-all hover:scale-105 active:scale-95 shadow-lg shadow-amber-500/15"
                >
                  {copied ? <Check size={16} /> : <Mail size={16} />}
                  {copied ? "Email Copied!" : "Copy Email"}
                </button>
                <a
                  href="https://www.linkedin.com/in/kshayik-champawat-2924762b3/"
                  target="_blank"
                  rel="noreferrer"
                  className={`flex items-center gap-2 border px-6 py-3 rounded text-sm font-medium transition-all hover:scale-105 active:scale-95 shadow-lg ${isLight ? 'bg-[#F3EADF] hover:bg-[#EAE0D0] border-amber-700/30 text-[#1F1710]' : 'bg-[#1A130C] hover:bg-[#241B11] border-amber-500/30 text-[#FAF6F0]'}`}
                >
                  <Linkedin size={16} />
                  LinkedIn
                </a>
              </div>
            </section>
          </main>
        )}
      </div>


    </div>
  );
}
