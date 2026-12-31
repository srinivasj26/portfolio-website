import React, { useEffect, useRef, useState } from 'react';
import { motion, useScroll, useSpring } from 'framer-motion';
import { GitBranch } from 'lucide-react';

const timelineData = [
  {
    year: 'Jun 2022',
    title: 'Application Developer · IBM Consulting',
    description:
      'Built automated multi-RDBMS data archival pipelines (DB2, Oracle, MS SQL Server) for a core banking platform and Java Spring Boot billing ingestion microservices deployed on Kubernetes and Azure with Jenkins CI/CD.',
    tags: ['Java', 'Spring Boot', 'Python', 'SQL', 'Kubernetes', 'Azure'],
  },
  {
    year: 'Mar 2025',
    title: 'Software Developer & Team Lead · IBM Software',
    description:
      'Transitioned into AI modernization and R&D—leading an enterprise modernization workstream across multiple consecutive GA releases. Built custom MCP tooling, DuckDB log analytics with NL2SQL, logic-based per-analysis pod scaling via Kubernetes APIs, and a shared mTLS/TLS connectivity layer.',
    tags: ['Agentic AI', 'MCP', 'DuckDB', 'FastAPI', 'Open Liberty', 'K8s APIs'],
  },
  {
    year: 'Jun 2026',
    title: 'Upstream Open Source · IBM BeeAI',
    description:
      'Merged PR #1491 in i-am-bee/beeai-framework, upgrading TypeScript LangChain agent adapters across 5 packages with utility modules and unit test coverage.',
    tags: ['BeeAI', 'LangChain', 'Open Source', 'PR #1491'],
  },
  {
    year: 'Nov 2026',
    title: 'Defensive Patent Publication & R&D',
    description:
      'Co-invented Systems and Methods for Accelerated Time-Based Software Validation (IPCOM000279028D). Leading R&D on an offline Python discrete-event validation simulator using an in-memory virtual clock.',
    tags: ['IPCOM000279028D', 'Time Compression', 'Python', 'Simulation'],
  },
];

const Timeline: React.FC = () => {
  const containerRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ['start center', 'end center'],
  });

  const pathLength = useSpring(scrollYProgress, { stiffness: 100, damping: 30 });

  return (
    <section id="evolution" className="section-padding timeline-section" ref={containerRef} aria-labelledby="timeline-heading">
      <div className="container">
        <div className="scroll-reveal">
          <span className="section-label animate-fade-in-up">Journey</span>
          <div className="section-header animate-fade-in-up delay-100">
            <GitBranch className="section-icon" size={32} aria-hidden />
            <h2 id="timeline-heading">The evolution</h2>
          </div>
        </div>

        <div className="timeline-container">
          <div className="timeline-line-wrapper">
            <svg viewBox="0 0 20 100" preserveAspectRatio="none" className="timeline-svg">
              <line x1="10" y1="0" x2="10" y2="100" stroke="rgba(255,255,255,0.08)" strokeWidth="4" />
              <motion.line
                x1="10"
                y1="0"
                x2="10"
                y2="100"
                stroke="url(#timeline-gradient)"
                strokeWidth="4"
                style={{ pathLength }}
              />
              <defs>
                <linearGradient id="timeline-gradient" x1="0" y1="0" x2="0" y2="100%" gradientUnits="userSpaceOnUse">
                  <stop offset="0%" stopColor="#1192e8" />
                  <stop offset="100%" stopColor="#0f62fe" />
                </linearGradient>
              </defs>
            </svg>
          </div>

          <div className="timeline-items">
            {timelineData.map((item, index) => (
              <TimelineItem
                key={item.year}
                item={item}
                progress={pathLength}
                triggerPoint={index / (timelineData.length - 1)}
              />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

const TimelineItem: React.FC<{
  item: (typeof timelineData)[0];
  progress: ReturnType<typeof useSpring>;
  triggerPoint: number;
}> = ({ item, progress, triggerPoint }) => {
  const [isActive, setIsActive] = useState(triggerPoint === 0);

  useEffect(() => {
    return progress.on('change', (v: number) => {
      setIsActive(v >= triggerPoint - 0.15);
    });
  }, [progress, triggerPoint]);

  return (
    <div className={`timeline-node ${isActive ? 'active' : ''}`}>
      <div className="node-dot" />
      <div className="node-content">
        <span className="node-year">{item.year}</span>
        <h3 className="node-title">{item.title}</h3>
        <p className="node-desc">{item.description}</p>
        <div className="node-tags">
          {item.tags.map((tag) => (
            <span key={tag} className="node-tag">
              {tag}
            </span>
          ))}
        </div>
      </div>
    </div>
  );
};

export default Timeline;
