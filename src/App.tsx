/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState } from 'react';
import { ArrowLeft, Box, LineChart, FileSpreadsheet, Mail, User, Linkedin, Check, Download, FileText, ExternalLink } from 'lucide-react';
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
    <div className="bg-[#0F1113] text-[#E0E0E0] w-full min-h-screen flex flex-col font-sans">
      {/* Top Navigation Bar */}
      <nav className="h-14 border-b border-[#333] flex items-center px-6 justify-between bg-[#151719] fixed w-full top-0 z-50">
        <div className="flex items-center gap-4">
          <span className="font-bold tracking-tighter text-blue-500 text-xl">KSHAYIK'S PORTFOLIO</span>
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

              {/* Detail Header & Image */}
              <div className="flex flex-col lg:flex-row gap-8 mb-12">
                <div className="w-full lg:w-2/5 h-[300px] md:h-[420px] rounded-lg overflow-hidden border border-[#333] shadow-lg bg-[#0A0C0E]">
                  <img src={activeProject.image} alt={activeProject.title} className="w-full h-full object-cover opacity-90 hover:scale-105 transition-transform duration-500" />
                </div>

                <div className="w-full lg:w-3/5 flex flex-col justify-center">
                  <div>
                    <h1 className="text-3xl md:text-4xl font-bold text-white mb-6 tracking-tight">{activeProject.title}</h1>
                    <p className="text-[#AAA] text-base leading-relaxed">{activeProject.description}</p>
                  </div>
                </div>
              </div>

              <div className="grid grid-cols-1 lg:grid-cols-3 gap-10">
                {/* Main Content */}
                <div className={`${activeProject.visualType === 'none' || renderVisualization(activeProject.visualType) === null ? 'lg:col-span-3' : 'lg:col-span-2'} space-y-8`}>
                  <div>
                    <h3 className="text-[11px] font-bold uppercase tracking-widest text-[#555] mb-4 border-b border-[#333] pb-2">Project Overview</h3>
                    <p className="text-sm text-[#CCC] leading-relaxed mb-4">
                      {activeProject.details}
                    </p>
                    {activeProject.id === 'gigawatt' && (
                      <>
                        <div className="mb-8">
                          <div className="w-full h-[500px] bg-[#151719] rounded border border-[#333] relative overflow-hidden flex flex-col items-center justify-center mb-2">
                            <StlViewer folder="steering_cad" />
                            <div className="absolute bottom-2 right-2 bg-black/70 px-2 py-1 text-[9px] text-[#AAA] rounded font-mono border border-[#444] pointer-events-none">Interactive 3D Viewer</div>
                          </div>
                          <p className="text-center text-xs text-[#888] italic mt-2">Assembly of steering system</p>
                        </div>
                        <div className="mb-8">
                          <h3 className="text-[11px] font-bold uppercase tracking-widest text-[#555] mb-4 border-b border-[#333] pb-2">Kinematic Analysis Script</h3>
                          <div className="bg-[#151719] rounded-md border border-[#333] p-4 overflow-x-auto mb-2">
                            <pre className="text-xs text-[#569CD6] font-mono leading-relaxed">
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
                          <p className="text-center text-xs text-[#888] italic mt-2">Code of Ackerman steering geometry</p>
                        </div>
                        <div className="mb-6">
                          <h3 className="text-[11px] font-bold uppercase tracking-widest text-[#555] mb-4 border-b border-[#333] pb-2">Analysis Result</h3>
                          <div className="w-full bg-[#151719] rounded border border-[#333] relative overflow-hidden flex flex-col items-center justify-center mb-2">
                            <img src="/steering_analysis.png" alt="Steering Analysis Result" className="w-full h-auto object-cover opacity-90 hover:opacity-100 transition-opacity duration-300" />
                          </div>
                          <p className="text-center text-xs text-[#888] italic mt-2">Front suspension geometry</p>
                        </div>
                      </>
                    )}
                    {activeProject.id === 'quadruped' && (
                      <>
                        <p className="text-sm text-[#CCC] leading-relaxed mb-6">
                          The previous knee mechanism relied on a ball screw and linear rail, which added significant weight to the robot; consequently, we developed a new mechanism to address this.
                        </p>
                        <div className="w-full h-[500px] bg-[#151719] rounded border border-[#333] relative overflow-hidden flex flex-col items-center justify-center mb-4">
                          <StlViewer folder="knee_mechanism" cameraPosition={[102.7, -371.5, -4.5]} />
                          <div className="absolute bottom-2 right-2 bg-black/70 px-2 py-1 text-[9px] text-[#AAA] rounded font-mono border border-[#444] pointer-events-none">Knee Mechanism CAD</div>
                        </div>
                      </>
                    )}
                  </div>

                  {activeProject.id === 'quadruped' && (
                    <>
                      <div>
                        <h3 className="text-[11px] font-bold uppercase tracking-widest text-[#555] mb-4 border-b border-[#333] pb-2">Knee Actuator</h3>
                        <p className="text-sm text-[#CCC] leading-relaxed mb-6">
                          For the knee mechanism, we utilized an EaglePower LA 8308 motor paired with a custom planetary gearbox; to minimize weight, we replaced standard metal gears with PA6-GF gears.
                        </p>
                        <div className="w-full h-[500px] bg-[#151719] rounded border border-[#333] relative overflow-hidden flex flex-col items-center justify-center mb-4">
                          <StlViewer folder="knee_actuator" cameraPosition={[150, 150, 150]} modelRotation={[-Math.PI / 2, 0, 0]} />
                          <div className="absolute bottom-2 right-2 bg-black/70 px-2 py-1 text-[9px] text-[#AAA] rounded font-mono border border-[#444] pointer-events-none">Knee Actuator CAD</div>
                        </div>
                      </div>
                      <div>
                        <h3 className="text-[11px] font-bold uppercase tracking-widest text-[#555] mb-4 border-b border-[#333] pb-2">Simulation</h3>
                        <div className="w-full bg-[#151719] rounded border border-[#333] relative overflow-hidden flex flex-col items-center justify-center mb-4">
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

                  {activeProject.id === 'quadruped' && (
                    <div className="mt-8 pt-6 border-t border-[#333]">
                      <a 
                        href="https://erc-bpgc.github.io/Quadruped/" 
                        target="_blank" 
                        rel="noopener noreferrer" 
                        className="inline-flex items-center justify-center gap-2 px-6 py-3 bg-[#1A1D20] border border-[#333] hover:border-[#555] hover:bg-[#25282C] text-white text-sm font-medium rounded transition-colors w-full"
                      >
                        <ExternalLink size={16} className="text-blue-400" />
                        View Full Project Documentation
                      </a>
                    </div>
                  )}
                </div>

                {/* Data Visualization Sidebar */}
                {activeProject.visualType !== 'none' && renderVisualization(activeProject.visualType) !== null && (
                  <div className="lg:col-span-1">
                    <h3 className="text-[11px] font-bold uppercase tracking-widest text-[#555] mb-4 border-b border-[#333] pb-2">Data & Models</h3>
                    {renderVisualization(activeProject.visualType)}
                  </div>
                )}
              </div>
            </div>
          </main>
        ) : (
          <main className="flex-1 bg-[#0F1113]">
            {/* Dashboard Section */}
            <section id="dashboard" className="scroll-mt-14 min-h-[calc(100vh-3.5rem)] flex flex-col items-center justify-center text-center p-4 md:p-6 border-b border-[#333]">
              {/* Profile Photo */}
              <div className="w-36 h-36 md:w-44 md:h-44 rounded-full border-4 border-[#222] bg-[#151719] flex items-center justify-center mb-4 shadow-xl relative overflow-hidden group cursor-pointer hover:border-[#444] transition-all">
                <img src="/profile.jpg" alt="Profile" className="w-full h-full object-cover object-center" />
              </div>

              <h1 className="text-2xl md:text-3xl font-bold text-white mb-2 tracking-tight">Kshayik Champawat</h1>
              <h2 className="text-sm md:text-base text-blue-400 font-mono mb-4">Mechanical Engineering | BITS Pilani</h2>

              <div className="text-sm md:text-base text-[#AAA] leading-relaxed mb-4 max-w-2xl space-y-3 text-left">
                <p>
                  Hi there, welcome to my space! I’m Kshayik, a robotics and automobile enthusiast. I’m a mechanical engineer from BITS Pilani, Goa, and I’m all about building robots, watching them move, and cracking tough problems.
                </p>
                <p>
                  When I'm not building things, you can catch me swimming in sweetwater lakes, playing football, watching movies, or gaming (always up for FIFA ). Enjoy taking a look around!
                </p>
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
                    className="bg-[#151719] border border-[#333] rounded-lg overflow-hidden cursor-pointer group hover:border-[#666] transition-all duration-300 shadow-sm hover:shadow-lg flex flex-col md:flex-row min-h-[400px]"
                  >
                    <div className="md:w-2/5 relative bg-[#0A0C0E] overflow-hidden min-h-[300px] md:min-h-full">
                      <img
                        src={project.image}
                        alt={project.title}
                        className="absolute inset-0 w-full h-full object-cover opacity-70 group-hover:opacity-100 group-hover:scale-110 transition-all duration-500"
                      />
                    </div>
                    <div className="md:w-3/5 p-6 md:p-8 flex flex-col justify-center">
                      <h2 className="font-bold text-2xl text-white group-hover:text-blue-400 transition-colors mb-4">{project.title}</h2>
                      <p className="text-[#AAA] text-sm leading-relaxed">{project.description}</p>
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


    </div>
  );
}
