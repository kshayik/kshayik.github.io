/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useEffect, useState } from 'react';
import { ArrowLeft, Box, LineChart, FileSpreadsheet, Mail, User, Linkedin, Check, Download, FileText, ExternalLink } from 'lucide-react';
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
          <div className="w-full p-4 bg-[#0A0C0E] rounded border border-[#333] font-mono text-xs overflow-x-auto">
            <div className="text-amber-400 italic mb-3 text-[10px] border-b border-[#222] pb-2"># Inverse Kinematics</div>
            <div className="text-[#CCC] mt-2">def <span className="text-blue-400">calculate_angles</span>(pos):</div>
            <div className="text-[#888] ml-4 mt-1"># L1, L2, L3 linkage lengths</div>
            <div className="text-[#CCC] ml-4">L1, L2, L3 = 105, 150, 200</div>
            <div className="text-[#CCC] ml-4 mt-1">x, y, z = pos</div>
            <div className="text-[#CCC] ml-4">phi = math.atan2(y, x)</div>
            <div className="text-[#CCC] ml-4">d = math.sqrt(x**2 + y**2)</div>
            <div className="text-[#CCC] ml-4 mt-1">theta2 = math.acos(<br />&nbsp;&nbsp;(d**2 + h**2 - L1**2 - L2**2)<br />&nbsp;&nbsp;/ (-2*L1*L2)<br />)</div>
            <div className="text-[#CCC] ml-4 mt-2 text-purple-400">return <span className="text-[#CCC]">(phi, theta2)</span></div>
          </div>
        );

      case 'plot':
        return (
          <div className="w-full h-64 bg-[#151719] rounded border border-[#333] flex flex-col p-4">
            <div className="flex justify-between items-center mb-4">
              <span className="text-[10px] text-[#888] font-mono uppercase">Lateral G-Force</span>
              <LineChart className="text-green-500" size={16} />
            </div>
            <div className="flex-1 flex items-end gap-1 px-1 pb-1 border-b border-[#333] border-l">
              <div className="bg-green-500/40 w-full h-[60%] hover:bg-green-500/80 transition-all cursor-pointer rounded-t-sm"></div>
              <div className="bg-green-500/60 w-full h-[40%] hover:bg-green-500/80 transition-all cursor-pointer rounded-t-sm"></div>
              <div className="bg-green-500/40 w-full h-[80%] hover:bg-green-500/80 transition-all cursor-pointer rounded-t-sm"></div>
              <div className="bg-green-500/50 w-full h-[55%] hover:bg-green-500/80 transition-all cursor-pointer rounded-t-sm"></div>
              <div className="bg-green-500/70 w-full h-[95%] hover:bg-green-500/80 transition-all cursor-pointer rounded-t-sm"></div>
              <div className="bg-green-500/40 w-full h-[65%] hover:bg-green-500/80 transition-all cursor-pointer rounded-t-sm"></div>
              <div className="bg-green-500/80 w-full h-[85%] hover:bg-green-500/80 transition-all cursor-pointer rounded-t-sm"></div>
              <div className="bg-green-500/50 w-full h-[45%] hover:bg-green-500/80 transition-all cursor-pointer rounded-t-sm"></div>
            </div>
            <div className="flex justify-between text-[9px] text-[#555] font-mono mt-2">
              <span>0.0s</span><span>5.0s</span><span>10.0s</span>
            </div>
          </div>
        );
      case 'pdf':
        return (
          <div className="w-full h-[500px] bg-[#151719] rounded border border-[#333] flex flex-col overflow-hidden">
            <div className="flex justify-between items-center px-4 py-3 bg-[#1A1C1E] border-b border-[#333]">
              <span className="text-xs font-bold text-[#AAA] tracking-widest uppercase">Research Paper</span>
              <a
                href="/4d_printing_research.pdf"
                download="4D_Printed_Polymers_Research.pdf"
                className="flex items-center gap-2 text-[10px] text-purple-400 hover:text-purple-300 transition-colors border border-purple-500/30 px-3 py-1 rounded bg-purple-900/20 hover:bg-purple-900/40"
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
    <div className="relative bg-gradient-to-br from-[#070605] via-[#100C08] to-[#080706] text-[#B0A596] w-full min-h-screen flex flex-col font-sans overflow-x-hidden">
      {/* Ambient dark gold & bronze glows (zero-cost radial gradients, no GPU blur lag) */}
      <div
        className="fixed inset-0 pointer-events-none z-0"
        style={{
          background:
            'radial-gradient(circle at 12% 10%, rgba(245,158,11,0.11), transparent 42%), radial-gradient(circle at 88% 38%, rgba(194,65,12,0.10), transparent 40%), radial-gradient(circle at 40% 90%, rgba(161,98,7,0.08), transparent 42%)',
        }}
      />
      <BackgroundCanvas />

      {/* Top Navigation Bar */}
      <nav className="h-14 border-b border-amber-500/15 flex items-center px-6 justify-between bg-[#070605]/95 md:fixed w-full top-0 z-50">
        <div className="flex items-center gap-4">
          <span className="font-bold tracking-tighter text-[#7A4B0E] text-xl">KSHAYIK'S PORTFOLIO</span>
        </div>
        <div className="hidden md:flex gap-6 text-xs font-medium uppercase tracking-widest text-[#8C8172]">
          <span
            className="cursor-pointer transition-colors hover:text-amber-300"
            onClick={() => closeProject('dashboard')}
          >
            Dashboard
          </span>
          <span
            className="cursor-pointer transition-colors hover:text-amber-300"
            onClick={() => closeProject('projects')}
          >
            Projects
          </span>
          <span
            className="cursor-pointer transition-colors hover:text-amber-300"
            onClick={() => closeProject('experience')}
          >
            Experience
          </span>
          <span
            className="cursor-pointer transition-colors hover:text-amber-300"
            onClick={() => closeProject('resume')}
          >
            Resume
          </span>
          <span
            className="cursor-pointer transition-colors hover:text-amber-300"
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
                className="flex items-center gap-2 text-[#8C8172] hover:text-amber-300 transition-colors mb-8 text-sm font-medium"
              >
                <ArrowLeft size={16} />
                Back to Projects
              </button>

              {/* Detail Header & Image */}
              <div className="flex flex-col lg:flex-row gap-8 mb-12">
                <div className="w-full lg:w-2/5 h-[300px] md:h-[420px] rounded-lg overflow-hidden border border-[#2A2016] shadow-lg bg-[#080706]">
                  <img src={activeProject.image} alt={activeProject.title} className="w-full h-full object-cover opacity-90 hover:scale-105 transition-transform duration-500" />
                </div>

                <div className="w-full lg:w-3/5 flex flex-col justify-center">
                  <div>
                    <h1 className="text-3xl md:text-4xl font-bold text-[#FAF6F0] mb-6 tracking-tight">{activeProject.title}</h1>
                    <p className="text-[#B0A596] text-base leading-relaxed">{activeProject.description}</p>
                  </div>
                </div>
              </div>

              <div className="grid grid-cols-1 lg:grid-cols-3 gap-10">
                {/* Main Content */}
                <div className={`${activeProject.visualType === 'none' || renderVisualization(activeProject.visualType) === null ? 'lg:col-span-3' : 'lg:col-span-2'} space-y-8`}>
                  <div>
                    <h3 className="text-[11px] font-bold uppercase tracking-widest text-amber-500/75 mb-4 border-b border-[#2A2016] pb-2">Project Overview</h3>
                    <p className="text-sm text-[#B0A596] leading-relaxed mb-4">
                      {activeProject.details}
                    </p>
                    {activeProject.id === 'gigawatt' && (
                      <>
                        <div className="mb-8">
                          <div className="w-full h-[500px] bg-[#110D09]/92 rounded border border-[#2A2016] relative overflow-hidden flex flex-col items-center justify-center mb-2">
                            <StlViewer folder="steering_cad" />
                            <div className="absolute bottom-2 right-2 bg-[#070605]/90 px-2 py-1 text-[9px] text-[#B0A596] rounded font-mono border border-[#2A2016] pointer-events-none">Interactive 3D Viewer</div>
                          </div>
                          <p className="text-center text-xs text-[#756A5C] italic mt-2">Assembly of steering system</p>
                        </div>
                        <div className="mb-8">
                          <h3 className="text-[11px] font-bold uppercase tracking-widest text-amber-500/75 mb-4 border-b border-[#2A2016] pb-2">Kinematic Analysis Script</h3>
                          <div className="bg-[#110D09]/92 rounded-md border border-[#2A2016] p-4 overflow-x-auto mb-2">
                            <pre className="text-xs text-amber-400/90 font-mono leading-relaxed">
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
                          <p className="text-center text-xs text-[#756A5C] italic mt-2">Code of Ackerman steering geometry</p>
                        </div>
                        <div className="mb-6">
                          <h3 className="text-[11px] font-bold uppercase tracking-widest text-amber-500/75 mb-4 border-b border-[#2A2016] pb-2">Analysis Result</h3>
                          <div className="w-full bg-[#110D09]/92 rounded border border-[#2A2016] relative overflow-hidden flex flex-col items-center justify-center mb-2">
                            <img src="/steering_analysis.png" alt="Steering Analysis Result" className="w-full h-auto object-cover opacity-90 hover:opacity-100 transition-opacity duration-300" />
                          </div>
                          <p className="text-center text-xs text-[#756A5C] italic mt-2">Front suspension geometry</p>
                        </div>
                      </>
                    )}
                    {activeProject.id === 'quadruped' && (
                      <>
                        <p className="text-sm text-[#B0A596] leading-relaxed mb-6">
                          The previous knee mechanism relied on a ball screw and linear rail, which added significant weight to the robot; consequently, we developed a new mechanism to address this.
                        </p>
                        <div className="w-full h-[500px] bg-[#110D09]/92 rounded border border-[#2A2016] relative overflow-hidden flex flex-col items-center justify-center mb-4">
                          <StlViewer folder="knee_mechanism" cameraPosition={[102.7, -371.5, -4.5]} />
                          <div className="absolute bottom-2 right-2 bg-[#070605]/90 px-2 py-1 text-[9px] text-[#B0A596] rounded font-mono border border-[#2A2016] pointer-events-none">Knee Mechanism CAD</div>
                        </div>
                      </>
                    )}
                  </div>

                  {activeProject.id === 'quadruped' && (
                    <>
                      <div>
                        <h3 className="text-[11px] font-bold uppercase tracking-widest text-amber-500/75 mb-4 border-b border-[#2A2016] pb-2">Knee Actuator</h3>
                        <p className="text-sm text-[#B0A596] leading-relaxed mb-6">
                          For the knee mechanism, we utilized an EaglePower LA 8308 motor paired with a custom planetary gearbox; to minimize weight, we replaced standard metal gears with PA6-GF gears.
                        </p>
                        <div className="w-full h-[500px] bg-[#110D09]/92 rounded border border-[#2A2016] relative overflow-hidden flex flex-col items-center justify-center mb-4">
                          <StlViewer folder="knee_actuator" cameraPosition={[150, 150, 150]} modelRotation={[-Math.PI / 2, 0, 0]} />
                          <div className="absolute bottom-2 right-2 bg-[#070605]/90 px-2 py-1 text-[9px] text-[#B0A596] rounded font-mono border border-[#2A2016] pointer-events-none">Knee Actuator CAD</div>
                        </div>
                      </div>
                      <div>
                        <h3 className="text-[11px] font-bold uppercase tracking-widest text-amber-500/75 mb-4 border-b border-[#2A2016] pb-2">Simulation</h3>
                        <div className="w-full bg-[#110D09]/92 rounded border border-[#2A2016] relative overflow-hidden flex flex-col items-center justify-center mb-4">
                          <video 
                            src="/quadruped_video.mp4" 
                            autoPlay 
                            loop 
                            muted 
                            playsInline 
                            preload="metadata"
                            className="w-full h-auto object-cover"
                          />
                        </div>
                      </div>
                    </>
                  )}

                  <div>
                    <h3 className="text-[11px] font-bold uppercase tracking-widest text-amber-500/75 mb-4 border-b border-[#2A2016] pb-2">Key Engineering Contributions</h3>
                    <ul className="space-y-4">
                      {activeProject.bullets.map((bullet, idx) => {
                        const [title, ...rest] = bullet.split(': ');
                        return (
                          <li key={idx} className="text-sm text-[#B0A596] leading-relaxed flex items-start gap-3">
                            <span className="text-amber-500 mt-0.5">▹</span>
                            <div>
                              <strong className="text-[#FAF6F0] font-medium">{title}: </strong>
                              {rest.join(': ')}
                            </div>
                          </li>
                        );
                      })}
                    </ul>
                  </div>

                  {activeProject.id === 'quadruped' && (
                    <div className="mt-8 pt-6 border-t border-[#2A2016]">
                      <a 
                        href="https://erc-bpgc.github.io/Quadruped/" 
                        target="_blank" 
                        rel="noopener noreferrer" 
                        className="inline-flex items-center justify-center gap-2 px-6 py-3 bg-[#1A130C] border border-amber-500/30 hover:border-amber-400 hover:bg-[#241B11] text-[#FAF6F0] text-sm font-medium rounded transition-colors w-full"
                      >
                        <ExternalLink size={16} className="text-amber-400" />
                        View Full Project Documentation
                      </a>
                    </div>
                  )}
                </div>

                {/* Data Visualization Sidebar */}
                {activeProject.visualType !== 'none' && renderVisualization(activeProject.visualType) !== null && (
                  <div className="lg:col-span-1">
                    <h3 className="text-[11px] font-bold uppercase tracking-widest text-amber-500/75 mb-4 border-b border-[#2A2016] pb-2">Data & Models</h3>
                    {renderVisualization(activeProject.visualType)}
                  </div>
                )}
              </div>
            </div>
          </main>
        ) : (
          <main className="flex-1 bg-transparent">
            {/* Dashboard Section */}
            <section id="dashboard" className="scroll-mt-14 min-h-[calc(100vh-3.5rem)] flex flex-col items-center justify-center text-center p-4 md:p-6 border-b border-[#241B12]">
              {/* Profile Photo */}
              <div className="w-36 h-36 md:w-44 md:h-44 rounded-full border-4 border-amber-500/35 bg-[#110D09] flex items-center justify-center mb-4 shadow-xl relative overflow-hidden group cursor-pointer hover:border-amber-400 transition-all">
                <img src="/profile.jpg" alt="Profile" className="w-full h-full object-cover object-center" />
              </div>

              <h1 className="text-2xl md:text-3xl font-bold text-[#FAF6F0] mb-2 tracking-tight">Kshayik Champawat</h1>
              <h2 className="text-sm md:text-base text-amber-400 font-mono mb-4">Mechanical Engineering | BITS Pilani</h2>

              <div className="text-sm md:text-base text-[#B0A596] leading-relaxed mb-4 max-w-2xl space-y-3 text-left">
                <p>
                  Hi there, welcome to my space! I’m Kshayik, a robotics and automobile enthusiast. I’m a mechanical engineer from BITS Pilani, Goa, and I’m all about building robots, watching them move, and cracking tough problems.
                </p>
                <p>
                  When I'm not building things, you can catch me swimming in sweetwater lakes, playing football, watching movies, or gaming (always up for FIFA ). Enjoy taking a look around!
                </p>
              </div>
            </section>

            {/* Projects Section */}
            <section id="projects" className="scroll-mt-14 min-h-screen p-6 py-16 border-b border-[#241B12] flex flex-col items-center">
              <h2 className="text-3xl font-bold text-[#FAF6F0] mb-3 text-center w-full">Projects</h2>
              {/* Mobile-only tap hint */}
              <p className="md:hidden text-xs text-[#756A5C] mb-8 tracking-widest uppercase">Tap a project to explore</p>
              <div className="hidden md:block mb-10 w-full" />
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6 w-full max-w-5xl mx-auto">
                {projects.map((project) => (
                  <div
                    key={project.id}
                    onClick={() => openProject(project)}
                    className="bg-[#110D09]/92 border border-[#2A2016] rounded-lg overflow-hidden cursor-pointer group hover:border-amber-400/60 transition-all duration-300 shadow-sm hover:shadow-lg flex flex-col"
                  >
                    <div className="relative bg-[#080706] overflow-hidden h-56">
                      <img
                        src={project.image}
                        alt={project.title}
                        loading="lazy"
                        decoding="async"
                        className="absolute inset-0 w-full h-full object-cover opacity-75 group-hover:opacity-100 group-hover:scale-110 transition-all duration-500"
                      />
                    </div>
                    <div className="p-5 flex flex-col flex-1">
                      <h2 className="font-bold text-xl text-[#FAF6F0] group-hover:text-amber-400 transition-colors mb-3">{project.title}</h2>
                      <p className="text-[#B0A596]/90 text-sm leading-relaxed flex-1">{project.description}</p>
                      {/* View Project footer — mobile only */}
                      <div className="md:hidden mt-4 pt-4 border-t border-[#2A2016] flex items-center justify-between">
                        <span className="text-xs font-semibold tracking-widest uppercase text-amber-400">View Project</span>
                        <span className="w-7 h-7 rounded-full border border-amber-400/40 flex items-center justify-center">
                          <ExternalLink size={13} className="text-amber-400" />
                        </span>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </section>
            {/* Experience Section */}
            <section id="experience" className="scroll-mt-14 p-6 py-16 border-b border-[#241B12] flex flex-col items-center">
              <h2 className="text-3xl font-bold text-[#FAF6F0] mb-12 text-center w-full">Experience</h2>
              <div className="w-full max-w-5xl mx-auto bg-[#110D09]/92 border border-[#2A2016] rounded-lg overflow-hidden shadow-lg">
                <div className="overflow-x-auto">
                  <table className="w-full text-left border-collapse">
                    <thead>
                      <tr className="border-b border-[#2A2016] bg-[#0B0907]/90">
                        <th className="py-4 px-5 text-[11px] font-bold uppercase tracking-widest text-amber-500/80 whitespace-nowrap">Duration</th>
                        <th className="py-4 px-5 text-[11px] font-bold uppercase tracking-widest text-amber-500/80 whitespace-nowrap">Role & Organization</th>
                        <th className="py-4 px-5 text-[11px] font-bold uppercase tracking-widest text-amber-500/80">Key Contributions</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-[#2A2016]">
                      <tr className="hover:bg-[#1A130C]/60 transition-colors align-top">
                        <td className="py-5 px-5 whitespace-nowrap">
                          <span className="text-[11px] text-amber-400/90 font-mono border border-amber-500/35 bg-amber-500/10 px-2.5 py-1 rounded">
                            May 2026 – Jul 2026
                          </span>
                        </td>
                        <td className="py-5 px-5 min-w-[200px]">
                          <div className="font-bold text-[#FAF6F0] text-base">Mechatronics Engineering Intern</div>
                          <div className="text-xs text-[#756A5C] font-mono mt-1 uppercase tracking-wider">U DOT · Bengaluru, India</div>
                        </td>
                        <td className="py-5 px-5 min-w-[300px]">
                          <ul className="space-y-1.5">
                            <li className="text-sm text-[#B0A596] flex items-start gap-2"><span className="text-amber-500 mt-0.5">▹</span>Designed and fabricated a custom testing rig to evaluate operational lifespan of servo motors.</li>
                            <li className="text-sm text-[#B0A596] flex items-start gap-2"><span className="text-amber-500 mt-0.5">▹</span>Engineered a sensorless feedback control method for servo motors, reducing system latency by 4 ms.</li>
                            <li className="text-sm text-[#B0A596] flex items-start gap-2"><span className="text-amber-500 mt-0.5">▹</span>Executed tribological wear analyses to identify the most durable material for sliding mechanisms.</li>
                            <li className="text-sm text-[#B0A596] flex items-start gap-2"><span className="text-amber-500 mt-0.5">▹</span>Managed procurement of critical materials and components for smooth project execution.</li>
                          </ul>
                        </td>
                      </tr>

                      <tr className="hover:bg-[#1A130C]/60 transition-colors align-top">
                        <td className="py-5 px-5 whitespace-nowrap">
                          <span className="text-[11px] text-amber-400/90 font-mono border border-amber-500/35 bg-amber-500/10 px-2.5 py-1 rounded">
                            Apr 2025 – Present
                          </span>
                        </td>
                        <td className="py-5 px-5 min-w-[200px]">
                          <div className="font-bold text-[#FAF6F0] text-base">Vehicle Dynamics Lead</div>
                          <div className="text-xs text-[#756A5C] font-mono mt-1 uppercase tracking-wider">Team Gigawatt · BITS Goa</div>
                        </td>
                        <td className="py-5 px-5 min-w-[300px]">
                          <ul className="space-y-1.5">
                            <li className="text-sm text-[#B0A596] flex items-start gap-2"><span className="text-amber-500 mt-0.5">▹</span>Mentored a core team of 12 members on vehicle dynamics fundamentals, CAD, and design standards.</li>
                            <li className="text-sm text-[#B0A596] flex items-start gap-2"><span className="text-amber-500 mt-0.5">▹</span>Led the car from design stage through to a finished, working vehicle for competition.</li>
                          </ul>
                        </td>
                      </tr>

                      <tr className="hover:bg-[#1A130C]/60 transition-colors align-top">
                        <td className="py-5 px-5 whitespace-nowrap">
                          <span className="text-[11px] text-amber-400/90 font-mono border border-amber-500/35 bg-amber-500/10 px-2.5 py-1 rounded">
                            Mar 2025 – Present
                          </span>
                        </td>
                        <td className="py-5 px-5 min-w-[200px]">
                          <div className="font-bold text-[#FAF6F0] text-base">Committee Member</div>
                          <div className="text-xs text-[#756A5C] font-mono mt-1 uppercase tracking-wider">Sandbox Innovation Lab · BITS Goa</div>
                        </td>
                        <td className="py-5 px-5 min-w-[300px]">
                          <ul className="space-y-1.5">
                            <li className="text-sm text-[#B0A596] flex items-start gap-2"><span className="text-amber-500 mt-0.5">▹</span>Maintaining lab equipment including 3D printers, CNC machines, and hand tools.</li>
                            <li className="text-sm text-[#B0A596] flex items-start gap-2"><span className="text-amber-500 mt-0.5">▹</span>Managing timely procurement of components and materials for student innovation projects.</li>
                          </ul>
                        </td>
                      </tr>
                    </tbody>
                  </table>
                </div>
              </div>
            </section>
            {/* Resume Section */}
            <section id="resume" className="scroll-mt-14 min-h-[50vh] p-6 py-16 flex flex-col items-center justify-center text-center border-b border-[#241B12]">
              <h2 className="text-3xl font-bold text-[#FAF6F0] mb-6">Resume</h2>
              <p className="text-[#B0A596]/90 mb-8 max-w-xl leading-relaxed">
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
                  className="flex items-center gap-2 bg-[#1A130C] hover:bg-[#241B11] border border-amber-500/30 text-[#FAF6F0] px-6 py-3 rounded text-sm font-medium transition-all hover:scale-105 active:scale-95 shadow-lg"
                >
                  <Download size={16} />
                  Download
                </a>
              </div>
            </section>

            {/* Contact Section */}
            <section id="contact" className="scroll-mt-14 min-h-[50vh] p-6 py-16 flex flex-col items-center justify-center text-center">
              <h2 className="text-3xl font-bold text-[#FAF6F0] mb-6">Contact</h2>
              <p className="text-[#B0A596]/90 mb-8 max-w-xl leading-relaxed">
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
                  className="flex items-center gap-2 bg-[#1A130C] hover:bg-[#241B11] border border-amber-500/30 text-[#FAF6F0] px-6 py-3 rounded text-sm font-medium transition-all hover:scale-105 active:scale-95 shadow-lg"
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
