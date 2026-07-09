/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState } from 'react';
import { ArrowLeft, Box, LineChart, FileSpreadsheet, Mail, User, Linkedin, Check, Download, FileText } from 'lucide-react';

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
    title: 'Quadruped Robot Architecture',
    tag: 'GLTF ENABLED',
    tagColor: 'text-blue-400',
    tagBg: 'bg-blue-900/30',
    tagBorder: 'border-blue-500/30',
    image: 'https://images.unsplash.com/photo-1485827404703-89b55fcc595e?auto=format&fit=crop&q=80&w=800',
    description: 'Custom chassis design and structural analysis for a highly dynamic quadruped robot.',
    details: `In the pursuit of developing a robust legged locomotion platform, I designed a custom chassis for a quadruped robot with a strict focus on structural architecture. The primary objective was to engineer a frame capable of withstanding the complex, multi-directional dynamic forces generated during various gaits, such as trotting and bounding.`,
    bullets: [
      'Structural Architecture: Conceptualized and designed the core frame in SolidWorks, ensuring adequate housing for actuators while maintaining a low center of gravity.',
      'Optimization: Conducted extensive FEA (Finite Element Analysis) using ANSYS to optimize the strength-to-weight ratio.',
      'Dynamic Load Handling: Simulated peak impact loads on the chassis joints during dynamic locomotion to eliminate stress concentrations and prevent mechanical failure.'
    ],
    visualType: '3d',
  },
  {
    id: 'spiderbot',
    title: 'Spiderbot (Hexapod Leg)',
    tag: 'CODE MODULE',
    tagColor: 'text-amber-400',
    tagBg: 'bg-amber-900/30',
    tagBorder: 'border-amber-500/30',
    image: 'https://images.unsplash.com/photo-1580835239846-5bb9ce03c8c3?auto=format&fit=crop&q=80&w=800',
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
    title: 'Team Gigawatt - Formula Electric',
    tag: 'PLOTLY INTERACTIVE',
    tagColor: 'text-green-400',
    tagBg: 'bg-green-900/30',
    tagBorder: 'border-green-500/30',
    image: 'https://images.unsplash.com/photo-1536250853075-e8504ee040b9?auto=format&fit=crop&q=80&w=800',
    description: 'Vehicle Dynamics Head for Formula Bharat 25. Designed brake assemblies and steering geometry.',
    details: `As the Vehicle Dynamics Head for Team Gigawatt, I led the dynamic design and suspension architecture for our Formula Electric vehicle competing in Formula Bharat 25. My role required a rigorous balance of mechanical design, kinematic analysis, and project management to deliver a highly competitive racing platform.`,
    bullets: [
      'Steering Geometry & Kinematics: Designed the complete steering geometry, optimizing Ackermann angles, caster, and camber curves to maximize tire contact patch during high-G cornering.',
      'Brake Assemblies: Engineered lightweight, high-performance brake assemblies capable of dissipating thermal loads efficiently under extreme track conditions.',
      'Cross-Functional Leadership: Managed cross-functional integration between mechanical and electrical sub-teams, specifically coordinating the sourcing and packaging of motor controllers.',
      'Procurement & Supply Chain: Spearheaded component procurement, establishing technical requirements and liaising with suppliers such as Robu.in and Robokits India.'
    ],
    visualType: 'plot',
  },
  {
    id: '4dprinting',
    title: '4D Printing of Polymers',
    tag: 'CSV ANALYSIS',
    tagColor: 'text-purple-400',
    tagBg: 'bg-purple-900/30',
    tagBorder: 'border-purple-500/30',
    image: 'https://images.unsplash.com/photo-1615811361523-6bd03d7748e7?auto=format&fit=crop&q=80&w=800',
    description: 'Research on cost-effective 4D printing of pseudo-electrically actuated multi-filament shape memory polymers.',
    details: `This project culminated in a comprehensive research paper exploring the intersection of additive manufacturing and advanced smart materials. I investigated the cost-effective 4D printing of pseudo-electrically actuated multi-filament shape memory polymers (SMPs), offering a novel approach to programmable material behaviors.`,
    bullets: [
      'Material Evaluation: Evaluated and benchmarked the thermal recovery rates of custom Polylactic Acid (PLA) and Thermoplastic Polyurethane (TPU) blends.',
      'Actuation Methodology: Designed a pseudo-electrical actuation method, applying controlled currents to achieve precise thermal triggering of the shape memory effect.',
      'Performance Metrics: Successfully achieved and documented a highly reliable actuation efficiency ranging between 80% and 90%.',
      'Cost-Effective Prototyping: Demonstrated that multi-filament FDM (Fused Deposition Modeling) can be utilized to create accessible, low-cost smart materials for robotic end-effectors and deployable structures.'
    ],
    visualType: 'csv',
  }
];

export default function App() {
  const [activeProject, setActiveProject] = useState<Project | null>(null);
  const [copied, setCopied] = useState(false);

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
        return (
          <div className="w-full h-64 bg-[#151719] rounded border border-[#333] relative overflow-hidden flex flex-col items-center justify-center p-4">
            <div className="w-16 h-16 border-2 border-dashed border-blue-500 rounded flex items-center justify-center mb-4 bg-blue-500/10">
               <Box className="text-blue-500" size={24} />
            </div>
            <span className="text-[10px] font-mono text-[#555] mb-2">assets/models/quadruped_chassis.gltf</span>
            <span className="text-xs text-blue-400 font-medium text-center">Interactive 3D Viewer<br/>(Requires GLTF Model)</span>
          </div>
        );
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
            <div className="text-[#CCC] ml-4 mt-1">theta2 = math.acos(<br/>&nbsp;&nbsp;(d**2 + h**2 - L1**2 - L2**2)<br/>&nbsp;&nbsp;/ (-2*L1*L2)<br/>)</div>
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
      case 'csv':
        return (
          <div className="w-full grid grid-cols-1 gap-4">
            <div className="bg-[#151719] rounded border border-[#333] flex flex-col items-center justify-center p-6 text-center">
               <FileSpreadsheet className="text-purple-500 mb-3" size={24} />
               <span className="block text-2xl font-bold text-white mb-1 tracking-tight">85% - 90%</span>
               <span className="text-[9px] text-[#888] uppercase tracking-widest font-bold">Actuation Efficiency</span>
            </div>
            <div className="bg-[#151719] rounded border border-[#333] flex flex-col items-center justify-center p-6 text-center">
               <div className="flex gap-2 mb-3">
                 <span className="bg-[#222] px-2 py-1 rounded text-[10px] text-white border border-[#444] font-mono">PLA</span>
                 <span className="bg-[#222] px-2 py-1 rounded text-[10px] text-white border border-[#444] font-mono">TPU</span>
               </div>
               <span className="block text-lg font-bold text-white mb-1 tracking-tight">Composite Blend</span>
               <span className="text-[9px] text-[#888] uppercase tracking-widest font-bold">Material Analysis</span>
            </div>
          </div>
        );
      default:
        return null;
    }
  };

  return (
    <div className="bg-[#0F1113] text-[#E0E0E0] w-full min-h-screen flex flex-col font-sans">
      {/* Top Navigation Bar */}
      <nav className="h-14 border-b border-[#333] flex items-center px-6 justify-between bg-[#151719] fixed w-full top-0 z-50">
        <div className="flex items-center gap-4">
          <span className="font-bold tracking-tighter text-blue-400 text-xl">KSHAYIK'S PORTFOLIO</span>
        </div>
        <div className="hidden md:flex gap-6 text-xs font-medium uppercase tracking-widest text-[#AAA]">
          <span 
            className="cursor-pointer transition-colors hover:text-white"
            onClick={() => { setActiveProject(null); setTimeout(() => scrollToSection('dashboard'), 100); }}
          >
            Dashboard
          </span>
          <span 
            className="cursor-pointer transition-colors hover:text-white"
            onClick={() => { setActiveProject(null); setTimeout(() => scrollToSection('projects'), 100); }}
          >
            Projects
          </span>
          <span 
            className="cursor-pointer transition-colors hover:text-white"
            onClick={() => { setActiveProject(null); setTimeout(() => scrollToSection('resume'), 100); }}
          >
            Resume
          </span>
          <span 
            className="cursor-pointer transition-colors hover:text-white"
            onClick={() => { setActiveProject(null); setTimeout(() => scrollToSection('contact'), 100); }}
          >
            Contact
          </span>
        </div>
      </nav>

      <div className="flex flex-1 flex-col pt-14">
        {activeProject ? (
          <main className="flex-1 p-6 bg-[#0F1113] min-h-[calc(100vh-3.5rem)]">
            <div className="max-w-4xl mx-auto pb-12">
              <button 
                onClick={() => {
                  setActiveProject(null);
                  setTimeout(() => scrollToSection('projects'), 100);
                }}
                className="flex items-center gap-2 text-[#888] hover:text-white transition-colors mb-8 text-sm font-medium"
              >
                <ArrowLeft size={16} />
                Back to Projects
              </button>

              {/* Detail Header */}
              <div className="mb-8">
                <span className={`text-[10px] ${activeProject.tagBg} ${activeProject.tagColor} px-2 py-1 rounded border ${activeProject.tagBorder} inline-block mb-4 font-mono uppercase tracking-widest`}>
                  {activeProject.tag}
                </span>
                <h1 className="text-3xl font-bold text-white mb-4 tracking-tight">{activeProject.title}</h1>
                <p className="text-[#AAA] text-sm leading-relaxed max-w-3xl">{activeProject.description}</p>
              </div>

              {/* Main Image */}
              <div className="w-full h-[300px] md:h-[400px] rounded-lg overflow-hidden border border-[#333] mb-10 shadow-lg">
                <img src={activeProject.image} alt={activeProject.title} className="w-full h-full object-cover opacity-80" />
              </div>

              <div className="grid grid-cols-1 lg:grid-cols-3 gap-10">
                {/* Main Content */}
                <div className="lg:col-span-2 space-y-8">
                  <div>
                    <h3 className="text-[11px] font-bold uppercase tracking-widest text-[#555] mb-4 border-b border-[#333] pb-2">Project Overview</h3>
                    <p className="text-sm text-[#CCC] leading-relaxed">
                      {activeProject.details}
                    </p>
                  </div>

                  <div>
                    <h3 className="text-[11px] font-bold uppercase tracking-widest text-[#555] mb-4 border-b border-[#333] pb-2">Key Engineering Contributions</h3>
                    <ul className="space-y-4">
                      {activeProject.bullets.map((bullet, idx) => {
                        const [title, ...rest] = bullet.split(': ');
                        return (
                          <li key={idx} className="text-sm text-[#CCC] leading-relaxed flex items-start gap-3">
                            <span className="text-blue-500 mt-0.5">▹</span>
                            <div>
                              <strong className="text-white font-medium">{title}: </strong>
                              {rest.join(': ')}
                            </div>
                          </li>
                        );
                      })}
                    </ul>
                  </div>
                </div>

                {/* Data Visualization Sidebar */}
                <div className="lg:col-span-1">
                  <h3 className="text-[11px] font-bold uppercase tracking-widest text-[#555] mb-4 border-b border-[#333] pb-2">Data & Models</h3>
                  {renderVisualization(activeProject.visualType)}
                </div>
              </div>
            </div>
          </main>
        ) : (
          <main className="flex-1 bg-[#0F1113]">
            {/* Dashboard Section */}
            <section id="dashboard" className="scroll-mt-14 min-h-[calc(100vh-3.5rem)] flex flex-col items-center justify-center text-center p-6 border-b border-[#333]">
              {/* Photo Placeholder */}
              <div className="w-32 h-32 md:w-40 md:h-40 rounded-full border-4 border-[#222] bg-[#151719] flex items-center justify-center mb-6 shadow-xl relative overflow-hidden group cursor-pointer hover:border-[#444] transition-all">
                <User className="text-[#333] group-hover:text-[#555] transition-colors" size={48} />
                <div className="absolute inset-0 bg-black/40 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity">
                  <span className="text-[10px] font-mono text-white">ADD_PHOTO</span>
                </div>
              </div>

              <h1 className="text-3xl md:text-4xl font-bold text-white mb-4 tracking-tight">Kshayik Champawat</h1>
              <h2 className="text-sm md:text-base text-blue-500 font-mono mb-6">Mechanical Engineering | BITS Pilani</h2>
              
              <p className="text-sm md:text-base text-[#AAA] leading-relaxed mb-8 max-w-2xl">
                3rd-year student at BITS Pilani, Goa Campus (Class of 2027). Specialized in robotics, vehicle dynamics, and 4D Printing. Passionate about exploring the intersection of mechanical design and cutting-edge automation.
              </p>

              <div className="flex flex-wrap justify-center gap-4">
                <button 
                  onClick={handleCopyEmail}
                  className="flex items-center gap-2 bg-blue-600 hover:bg-blue-500 text-white px-6 py-3 rounded text-sm font-medium transition-all hover:scale-105 active:scale-95 shadow-lg shadow-blue-900/20"
                >
                  {copied ? <Check size={16} /> : <Mail size={16} />}
                  {copied ? "Email Copied!" : "Copy Email"}
                </button>
                <a 
                  href="https://www.linkedin.com/in/kshayik-champawat-2924762b3/" 
                  target="_blank"
                  rel="noreferrer"
                  className="flex items-center gap-2 bg-[#0A66C2] hover:bg-[#004182] text-white px-6 py-3 rounded text-sm font-medium transition-all hover:scale-105 active:scale-95 shadow-lg shadow-blue-900/20"
                >
                  <Linkedin size={16} />
                  LinkedIn
                </a>
              </div>
            </section>

            {/* Projects Section */}
            <section id="projects" className="scroll-mt-14 min-h-screen p-6 py-16 border-b border-[#333] flex flex-col items-center">
              <h2 className="text-3xl font-bold text-white mb-10 text-center w-full">Projects</h2>
              <div className="flex flex-col gap-10 w-full max-w-4xl mx-auto">
                {projects.map((project) => (
                  <div 
                    key={project.id}
                    onClick={() => setActiveProject(project)}
                    className="relative bg-[#151719] border border-[#333] rounded-lg overflow-hidden cursor-pointer group hover:border-[#666] transition-all duration-300 min-h-[400px] shadow-sm hover:shadow-lg flex flex-col justify-end"
                  >
                    <img 
                      src={project.image} 
                      alt={project.title} 
                      className="absolute inset-0 w-full h-full object-cover opacity-50 group-hover:opacity-80 group-hover:scale-105 transition-all duration-500" 
                    />
                    <div className="relative z-10 bg-gradient-to-t from-[#0A0C0E] via-[#0A0C0E]/80 to-transparent p-6 pt-24 mt-auto w-full">
                      <h2 className="font-bold text-xl text-white group-hover:text-blue-400 transition-colors drop-shadow-md">{project.title}</h2>
                    </div>
                  </div>
                ))}
              </div>
            </section>

            {/* Resume Section */}
            <section id="resume" className="scroll-mt-14 min-h-[50vh] p-6 py-16 flex flex-col items-center justify-center text-center border-b border-[#333]">
              <h2 className="text-3xl font-bold text-white mb-6">Resume</h2>
              <p className="text-[#AAA] mb-8 max-w-xl leading-relaxed">
                You can view or download my latest resume below.
              </p>
              <div className="flex flex-wrap justify-center gap-4">
                <a 
                  href="/resume.pdf" 
                  target="_blank" 
                  rel="noreferrer"
                  className="flex items-center gap-2 bg-blue-600 hover:bg-blue-500 text-white px-6 py-3 rounded text-sm font-medium transition-all hover:scale-105 active:scale-95 shadow-lg shadow-blue-900/20"
                >
                  <FileText size={16} />
                  View Resume
                </a>
                <a 
                  href="/resume.pdf" 
                  download="Kshayik_Champawat_Resume.pdf"
                  className="flex items-center gap-2 bg-[#151719] hover:bg-[#222] border border-[#333] text-white px-6 py-3 rounded text-sm font-medium transition-all hover:scale-105 active:scale-95 shadow-lg"
                >
                  <Download size={16} />
                  Download
                </a>
              </div>
            </section>

            {/* Contact Section */}
            <section id="contact" className="scroll-mt-14 min-h-[50vh] p-6 py-16 flex flex-col items-center justify-center text-center">
              <h2 className="text-3xl font-bold text-white mb-6">Contact</h2>
              <p className="text-[#AAA] mb-8 max-w-xl leading-relaxed">
                I'm currently open to new opportunities and collaborations. Feel free to reach out to me via email or connect with me on LinkedIn!
              </p>
              <div className="flex flex-wrap justify-center gap-4">
                <button 
                  onClick={handleCopyEmail}
                  className="flex items-center gap-2 bg-blue-600 hover:bg-blue-500 text-white px-6 py-3 rounded text-sm font-medium transition-all hover:scale-105 active:scale-95 shadow-lg shadow-blue-900/20"
                >
                  {copied ? <Check size={16} /> : <Mail size={16} />}
                  {copied ? "Email Copied!" : "Copy Email"}
                </button>
                <a 
                  href="https://www.linkedin.com/in/kshayik-champawat-2924762b3/" 
                  target="_blank"
                  rel="noreferrer"
                  className="flex items-center gap-2 bg-[#0A66C2] hover:bg-[#004182] text-white px-6 py-3 rounded text-sm font-medium transition-all hover:scale-105 active:scale-95 shadow-lg shadow-blue-900/20"
                >
                  <Linkedin size={16} />
                  LinkedIn
                </a>
              </div>
            </section>
          </main>
        )}
      </div>

      {/* Footer Bar */}
      <footer className="h-8 shrink-0 bg-[#0A0C0E] border-t border-[#333] flex items-center px-6 justify-between text-[9px] font-mono text-[#555] relative z-10">
        <div className="flex gap-4">
          <span>SYSTEM_STATUS: NOMINAL</span>
          <span>LATENCY: 12ms</span>
        </div>
        <div className="flex gap-4 hidden sm:flex">
          <span>DEPLOYED_TO: ai-studio-preview</span>
          <span>LAST_BUILD: {new Date().toISOString().split('T')[0]}</span>
        </div>
      </footer>
    </div>
  );
}
