import React, { useState, useEffect, useRef } from 'react';
import { Terminal, Send, Server, Cpu } from 'lucide-react';
import MagneticButton from './MagneticButton';

const defaultResponses: Record<string, string> = {
  'MCP tool design':
    'Pattern — Treat agent tools like public API contracts:\n1. Keep read/inspection tools narrow and typed\n2. Centralize TLS/mTLS auth in a shared transport layer\n3. Return structured query evidence alongside any LLM summary\n(General pattern — no proprietary code or configs.)',
  'K8s pod isolation':
    'Pattern — Logic-based per-analysis pod scaling via Kubernetes APIs:\n1. Provision one isolated pod per session via K8s APIs\n2. Gate traffic on explicit readiness probes\n3. Tear down on completion or idle timeout\n(Used instead of CPU/memory autoscaling for stateful in-process workloads.)',
  'Validation replay':
    'Pattern — Discrete-event virtual-clock simulation:\n1. Model schedules and dependency edges in memory\n2. Advance virtual clock directly to the next event\n3. Surface timing and dependency mismatches before cutover\n(Conceptual overview.)',
};

const FALLBACK_RESPONSE =
  'Pick a topic above to see a concise, vendor-neutral overview of an engineering pattern I work with.';

function nextId(): string {
  return typeof crypto !== 'undefined' && crypto.randomUUID
    ? crypto.randomUUID()
    : `id-${Date.now()}-${Math.random().toString(36).slice(2)}`;
}

type ChatMessage = { id: string; role: 'user' | 'agent'; text: string };

const AgentSandbox: React.FC = () => {
  const [history, setHistory] = useState<ChatMessage[]>([
    {
      id: 'initial',
      role: 'agent',
      text: 'Interactive overview of general systems patterns I work with (simulated — no live backend or internal data). Select a topic below.',
    },
  ]);
  const [isTyping, setIsTyping] = useState(false);
  const scrollRef = useRef<HTMLDivElement>(null);
  const timeoutRef = useRef<number | null>(null);
  const intervalRef = useRef<number | null>(null);

  useEffect(() => {
    if (scrollRef.current) {
      scrollRef.current.scrollTop = scrollRef.current.scrollHeight;
    }
  }, [history]);

  useEffect(() => {
    return () => {
      if (timeoutRef.current !== null) window.clearTimeout(timeoutRef.current);
      if (intervalRef.current !== null) window.clearInterval(intervalRef.current);
    };
  }, []);

  const handlePrompt = (prompt: string) => {
    if (isTyping) return;
    const userMsgId = nextId();
    const agentMsgId = nextId();
    setHistory((prev) => [...prev, { id: userMsgId, role: 'user', text: `> ${prompt}` }]);
    setIsTyping(true);

    const response = defaultResponses[prompt] ?? FALLBACK_RESPONSE;

    timeoutRef.current = window.setTimeout(() => {
      setHistory((prev) => [...prev, { id: agentMsgId, role: 'agent', text: '' }]);

      let currentIndex = 0;
      intervalRef.current = window.setInterval(() => {
        if (currentIndex < response.length) {
          const nextSlice = response.slice(0, currentIndex + 1);
          setHistory((prev) => {
            const newHistory = [...prev];
            const lastMsg = newHistory[newHistory.length - 1];
            if (!lastMsg || lastMsg.id !== agentMsgId) return prev;
            newHistory[newHistory.length - 1] = {
              ...lastMsg,
              text: nextSlice,
            };
            return newHistory;
          });
          currentIndex++;
        } else {
          if (intervalRef.current !== null) window.clearInterval(intervalRef.current);
          intervalRef.current = null;
          setIsTyping(false);
        }
      }, 18);
    }, 280);
  };

  return (
    <section className="section-padding sandbox-section" aria-labelledby="sandbox-heading">
      <div className="container">
        <div className="scroll-reveal">
          <span className="section-label animate-fade-in-up">Architecture Notes</span>
          <div className="section-header animate-fade-in-up delay-100">
            <Terminal className="section-icon" size={32} aria-hidden />
            <h2 id="sandbox-heading">Interactive pattern explorer</h2>
          </div>
        </div>
        <p className="sandbox-desc animate-fade-in-up delay-100">
          Short, vendor-neutral notes on patterns I build with across agentic AI tooling, Kubernetes isolation, and validation simulation.
        </p>

        <div className="sandbox-container glass-panel animate-fade-in-up delay-200" role="region" aria-label="Interactive architecture pattern explorer">
          <div className="sandbox-header">
            <div className="sandbox-controls">
              <span className="dot red"></span>
              <span className="dot yellow"></span>
              <span className="dot green"></span>
            </div>
            <div className="sandbox-title">
              <Server size={14} className="icon-subtle" />
              <span>architecture-notes — demo</span>
            </div>
          </div>

          <div className="sandbox-terminal" ref={scrollRef}>
            {history.map((msg) => (
              <div key={msg.id} className={`terminal-message ${msg.role}`}>
                {msg.role === 'agent' && <Cpu size={14} className="agent-icon" />}
                <span style={{ whiteSpace: 'pre-line' }}>{msg.text}</span>
              </div>
            ))}
            {isTyping && (
              <div className="terminal-message agent" aria-live="polite">
                <Cpu size={14} className="agent-icon" />
                <span className="typing-cursor">█</span>
              </div>
            )}
          </div>

          <div className="sandbox-actions">
            {Object.keys(defaultResponses).map((prompt) => (
              <MagneticButton
                key={prompt}
                className={`btn btn-outline prompt-btn${isTyping ? ' is-disabled' : ''}`}
                onClick={() => handlePrompt(prompt)}
                disabled={isTyping}
              >
                {prompt} <Send size={14} style={{ marginLeft: '8px' }} />
              </MagneticButton>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default AgentSandbox;
