import React, { useState, useEffect, useRef } from 'react';
import { Terminal, X, CornerDownLeft } from 'lucide-react';
import confetti from 'canvas-confetti';

const AVAILABLE_COMMANDS = [
  'help',
  'whoami',
  'about',
  'timeline',
  'experience',
  'career',
  'education',
  'skills',
  'projects',
  'certs',
  'certifications',
  'swiperide',
  'urbanserve',
  'claude',
  'contact',
  'hire',
  'anime',
  'manga',
  'interests',
  'clear',
  'admin',
];

export default function InteractiveTerminal({ isOpen, onClose, data, onTriggerAdminLogin }) {
  const [inputVal, setInputVal] = useState('');
  const [cmdHistory, setCmdHistory] = useState([]);
  const [historyIdx, setHistoryIdx] = useState(-1);
  const [history, setHistory] = useState([
    { type: 'system', text: 'ALFIN SEBASTIAN [CLI Console v3.0 — Live Portfolio System]' },
    { type: 'system', text: 'Type "help" (Tab to autocomplete · ↑/↓ history · Esc to close).' }
  ]);
  const bottomRef = useRef(null);
  const inputRef = useRef(null);

  useEffect(() => {
    if (!isOpen) return;
    setTimeout(() => inputRef.current?.focus(), 100);
    const onKeyDown = (e) => {
      if (e.key === 'Escape') {
        onClose();
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [isOpen, onClose]);

  useEffect(() => {
    bottomRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [history]);

  if (!isOpen) return null;

  const personal = data?.personal || {};
  const projects = data?.projects || [];
  const certs = data?.certifications || [];
  const skillCats = data?.skills?.categories || [];
  const experience = data?.experience || [];
  const education = data?.education || [];
  const events = data?.events || [];
  const languages = data?.languages || [];
  const interests = data?.interests || [];

  const handleCommand = (cmdText) => {
    const trimmed = cmdText.trim().toLowerCase();
    if (!trimmed) return;

    const newHistory = [...history, { type: 'user', text: `$ ${trimmed}` }];

    switch (trimmed) {
      case 'help':
        newHistory.push({
          type: 'response',
          text: `AVAILABLE COMMANDS:
  • whoami      : Background, role & location
  • timeline    : Education, events & career milestones
  • skills      : Technology stack across 6 engineering categories
  • projects    : Published projects & live links
  • certs       : Verified credentials & job simulations
  • swiperide   : Architecture of SwipeRide hybrid matching system
  • urbanserve  : Overview of UrbanServe 11-table 3NF PHP system
  • claude      : Anthropic Claude certifications & AI workflows
  • contact     : Direct email, phone, LinkedIn & GitHub
  • hire        : Recruiter quick-connect summary
  • anime       : Beyond the code — manga, anime & interests
  • clear       : Clears the terminal output buffer`
        });
        break;

      case 'timeline':
      case 'experience':
      case 'career':
      case 'education': {
        const expBlock = experience.length > 0
          ? `\nEXPERIENCE & ROLES:\n${experience.map(e => `  [${e.period}] ${e.role} — ${e.company} (${e.status || 'Active'})\n  ${e.description || ''}`).join('\n\n')}\n`
          : '';
        const eduList = education.length > 0
          ? education.map(ed => `  [${ed.period}] ${ed.degree} — ${ed.institution} (${ed.status})`).join('\n')
          : '  No education entries listed.';
        const evtList = events.length > 0
          ? `\n\nHACKATHONS & WORKSHOPS:\n${events.map(ev => `  • ${ev.title} (${ev.type}) — ${ev.tag}`).join('\n')}`
          : '';
        const langList = languages.length > 0
          ? `\n\nLANGUAGES:\n${languages.map(l => `  • ${l.name}: ${l.proficiency || l.level}`).join('\n')}`
          : '';
        newHistory.push({
          type: 'response',
          text: `[ACADEMIC & MILESTONE TIMELINE]${expBlock}
EDUCATION & DEGREES:
${eduList}${evtList}${langList}`
        });
        break;
      }

      case 'whoami':
      case 'about': {
        const eduTop = education[0] ? `${education[0].degree}, ${education[0].institution}` : 'BCA Graduate';
        newHistory.push({
          type: 'response',
          text: `[PROFILE]
Name        : ${personal.name || 'Alfin Sebastian'}
Role        : AI-Native Web Developer
Focus       : ${personal.subtitle || 'MERN Stack • PHP/MySQL'}
Education   : ${eduTop}
Location    : ${personal.location || 'Kottayam, Kerala, India'}${personal.pincode ? ` (PIN: ${personal.pincode})` : ''}
Status      : ${personal.availability || 'Available for Full-Time Roles'}`
        });
        break;
      }

      case 'skills': {
        const lines = skillCats.length > 0
          ? skillCats.map(cat => `${cat.name.padEnd(22, ' ')}: ${(cat.skills || []).map(s => `${s.name} [${s.tag || 'Applied'}]`).join(', ')}`).join('\n')
          : 'No skills loaded.';
        newHistory.push({
          type: 'response',
          text: `[TECHNOLOGY STACK]\n${lines}`
        });
        break;
      }

      case 'projects': {
        if (projects.length === 0) {
          newHistory.push({ type: 'response', text: '[PORTFOLIO WORKS]\nNo projects published yet.' });
        } else {
          const projText = projects.map((p, i) => {
            const links = [
              p.github ? `GitHub: ${p.github}` : null,
              p.liveUrl ? `Live  : ${p.liveUrl}` : null
            ].filter(Boolean).join('\n   ');
            return `${i + 1}. ${p.title} (${p.category})\n   ${p.tagline}\n   Tech  : ${(p.technologies || []).join(', ')}${links ? `\n   ${links}` : ''}`;
          }).join('\n\n');
          newHistory.push({
            type: 'response',
            text: `[PORTFOLIO WORKS (${projects.length})]\n${projText}`
          });
        }
        break;
      }

      case 'certs':
      case 'certifications':
      case 'certificates': {
        if (certs.length === 0) {
          newHistory.push({ type: 'response', text: '[CERTIFICATIONS]\nNo certifications listed yet.' });
        } else {
          const certLines = certs.map((c, i) =>
            `${i + 1}. ${c.title} — ${c.issuer} (${c.date})\n   ✓ ${c.credentialUrl || c.highlight || 'Verified Credential'}`
          ).join('\n\n');
          newHistory.push({
            type: 'response',
            text: `[CERTIFICATIONS & CREDENTIALS (${certs.length})]\n${certLines}`
          });
        }
        break;
      }

      case 'swiperide': {
        const sr = projects.find(p => p.id === 'swiperide');
        if (sr) {
          newHistory.push({
            type: 'response',
            text: `[${sr.title.toUpperCase()}]
• Type      : ${sr.type || 'Major Project'}
• Stack     : ${(sr.technologies || []).join(', ')}
• Summary   : ${sr.tagline}
• Highlights:
${(sr.highlights || []).map(h => `  - ${h}`).join('\n')}
• Repo      : ${sr.github || 'N/A'}`
          });
        } else {
          newHistory.push({ type: 'response', text: 'SwipeRide project details not found in portfolio data.' });
        }
        break;
      }

      case 'urbanserve': {
        const us = projects.find(p => p.id === 'urbanserve');
        if (us) {
          newHistory.push({
            type: 'response',
            text: `[${us.title.toUpperCase()}]
• Type      : ${us.type || 'Mini-Project'}
• Stack     : ${(us.technologies || []).join(', ')}
• Schema    : ${(us.schemaTables || []).length ? `11-table 3NF MySQL (${us.schemaTables.join(', ')})` : '3NF MySQL'}
• Highlights:
${(us.highlights || []).map(h => `  - ${h}`).join('\n')}
• Repo      : ${us.github || 'N/A'}`
          });
        } else {
          newHistory.push({ type: 'response', text: 'UrbanServe project details not found in portfolio data.' });
        }
        break;
      }

      case 'claude': {
        const anthropicCerts = certs.filter(c => (c.issuer || '').toLowerCase().includes('anthropic'));
        const list = anthropicCerts.length > 0
          ? anthropicCerts.map(c => `• ${c.title} (${c.date}) — ${c.credentialUrl || 'Verified'}`).join('\n')
          : '• Claude Code 101, Claude 101 & AI Fluency Certified';
        newHistory.push({
          type: 'response',
          text: `[ANTHROPIC AI CERTIFICATIONS & WORKFLOWS]\n${list}\n• Uses Claude for rapid full-stack prototyping, debugging, and agentic coding workflows.`
        });
        break;
      }

      case 'contact':
        newHistory.push({
          type: 'response',
          text: `[CONTACT CHANNELS]
• Email    : ${personal.email || 'alfinsebastian111@gmail.com'}
• Phone    : ${personal.phone || '+91 80784 41117'}
• LinkedIn : ${personal.linkedin || 'N/A'}
• GitHub   : ${personal.github || 'N/A'}
• Location : ${personal.location || 'Kottayam, Kerala, India'}`
        });
        break;

      case 'hire':
        confetti({
          particleCount: 75,
          spread: 80,
          origin: { y: 0.6 },
          colors: ['#C9F31D', '#F5F5F0', '#10B981'],
        });
        newHistory.push({
          type: 'response',
          text: `LET'S WORK TOGETHER!
${personal.name || 'Alfin Sebastian'} — ${personal.availability || 'Available for Junior Full-Stack & Frontend Developer Roles'}.
Direct Call / WhatsApp : ${personal.phone || '+91 80784 41117'}
Direct Email           : ${personal.email || 'alfinsebastian111@gmail.com'}
Verified Credentials   : ${certs.length} certificates | Featured Projects: ${projects.length}`
        });
        break;

      case 'anime':
      case 'manga':
      case 'interests': {
        const lines = interests.length > 0
          ? interests.map(item => `• ${item.category}: ${item.description}`).join('\n')
          : '• Manga, Anime, Football, AI & Emerging Tools';
        newHistory.push({
          type: 'response',
          text: `[BEYOND THE CODE]\n${lines}`
        });
        break;
      }

      case 'clear':
        setHistory([]);
        setInputVal('');
        return;

      case 'admin':
      case 'login':
      case 'sudo':
      case 'portal':
        newHistory.push({
          type: 'response',
          text: `[SECURITY VERIFICATION]\nOpening admin sign-in portal...`
        });
        setTimeout(() => {
          onClose();
          onTriggerAdminLogin();
        }, 400);
        break;

      default:
        newHistory.push({
          type: 'error',
          text: `Command not recognized: "${trimmed}". Type "help" to see valid commands.`
        });
        break;
    }

    setCmdHistory((prev) => (prev[prev.length - 1] === trimmed ? prev : [...prev, trimmed]));
    setHistoryIdx(-1);
    setHistory(newHistory);
    setInputVal('');
  };

  const handleKeyDown = (e) => {
    if (e.key === 'Enter') {
      handleCommand(inputVal);
      return;
    }

    if (e.key === 'ArrowUp') {
      e.preventDefault();
      if (cmdHistory.length === 0) return;
      const nextIdx = historyIdx === -1 ? cmdHistory.length - 1 : Math.max(0, historyIdx - 1);
      setHistoryIdx(nextIdx);
      setInputVal(cmdHistory[nextIdx]);
      return;
    }

    if (e.key === 'ArrowDown') {
      e.preventDefault();
      if (historyIdx === -1) return;
      if (historyIdx >= cmdHistory.length - 1) {
        setHistoryIdx(-1);
        setInputVal('');
      } else {
        const nextIdx = historyIdx + 1;
        setHistoryIdx(nextIdx);
        setInputVal(cmdHistory[nextIdx]);
      }
      return;
    }

    if (e.key === 'Tab') {
      e.preventDefault();
      const prefix = inputVal.trim().toLowerCase();
      if (!prefix) return;
      const matches = AVAILABLE_COMMANDS.filter((cmd) => cmd.startsWith(prefix));
      if (matches.length === 1) {
        setInputVal(matches[0]);
      } else if (matches.length > 1) {
        let common = matches[0];
        for (const m of matches.slice(1)) {
          while (!m.startsWith(common) && common.length > 0) {
            common = common.slice(0, -1);
          }
        }
        if (common.length > prefix.length) {
          setInputVal(common);
        } else {
          setHistory((prev) => [
            ...prev,
            { type: 'system', text: `Suggestions: ${matches.join('  ')}` },
          ]);
        }
      }
    }
  };

  return (
    <div
      onClick={onClose}
      className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/85 backdrop-blur-md"
    >
      <div
        onClick={(e) => e.stopPropagation()}
        className="w-full max-w-3xl rounded-2xl bg-[#090A0F] border border-[#C9F31D]/35 shadow-2xl shadow-black/80 overflow-hidden flex flex-col h-[520px] text-[#F5F5F0]"
      >
        {/* Terminal Header */}
        <div className="flex items-center justify-between px-4 py-3 bg-[#11131A] border-b border-[#222531] select-none">
          <div className="flex items-center gap-2">
            <div className="w-3 h-3 rounded-full bg-rose-500 cursor-pointer" onClick={onClose} />
            <div className="w-3 h-3 rounded-full bg-amber-400" />
            <div className="w-3 h-3 rounded-full bg-[#C9F31D]" />
            <span className="ml-3 text-xs font-mono text-[#A1A1AA] flex items-center gap-1.5">
              <Terminal className="w-3.5 h-3.5 text-[#C9F31D]" />
              alfin@studio: ~/portfolio
            </span>
          </div>

          <button
            type="button"
            onClick={onClose}
            className="p-1 text-[#A1A1AA] hover:text-white rounded"
            aria-label="Close terminal"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        {/* Quick Command Buttons */}
        <div className="flex items-center gap-1.5 px-4 py-2 bg-[#11131A]/70 border-b border-[#222531] overflow-x-auto text-xs font-mono">
          <span className="text-[#71717A] text-[10px] uppercase mr-1">Quick:</span>
          {['help', 'whoami', 'skills', 'projects', 'certs', 'swiperide', 'urbanserve', 'claude', 'hire'].map((cmd) => (
            <button
              key={cmd}
              type="button"
              onClick={() => handleCommand(cmd)}
              className="px-2.5 py-0.5 rounded bg-[#161923] hover:bg-[#C9F31D]/15 text-[#C9F31D] border border-[#222531] hover:border-[#C9F31D]/45 whitespace-nowrap text-[11px] transition-colors"
            >
              {cmd}
            </button>
          ))}
        </div>

        {/* Console Output Body */}
        <div className="flex-1 p-4 font-mono text-xs sm:text-sm overflow-y-auto space-y-2 text-[#F5F5F0]">
          {history.map((item, idx) => {
            if (item.type === 'user') {
              return (
                <div key={idx} className="text-[#C9F31D] font-semibold">
                  {item.text}
                </div>
              );
            }
            if (item.type === 'error') {
              return (
                <div key={idx} className="text-rose-400">
                  {item.text}
                </div>
              );
            }
            return (
              <pre key={idx} className="text-[#A1A1AA] whitespace-pre-wrap leading-relaxed font-mono bg-transparent">
                {item.text}
              </pre>
            );
          })}
          <div ref={bottomRef} />
        </div>

        {/* Command Input Prompt */}
        <div className="px-4 py-3 bg-[#11131A] border-t border-[#222531] flex items-center gap-2">
          <span className="text-[#C9F31D] font-mono text-sm font-bold flex items-center gap-1">
            <span>alfin</span>
            <span className="text-[#F5F5F0]">&gt;</span>
          </span>
          <input
            ref={inputRef}
            type="text"
            value={inputVal}
            onChange={(e) => setInputVal(e.target.value)}
            onKeyDown={handleKeyDown}
            placeholder="Type 'help' · Tab autocomplete · ↑/↓ history"
            className="flex-1 bg-transparent border-none outline-none font-mono text-xs sm:text-sm text-[#F5F5F0] placeholder-[#71717A]"
          />
          <button
            type="button"
            onClick={() => handleCommand(inputVal)}
            className="p-1.5 rounded-lg bg-[#C9F31D]/15 text-[#C9F31D] hover:bg-[#C9F31D] hover:text-[#090A0F] transition-colors"
            aria-label="Run command"
          >
            <CornerDownLeft className="w-4 h-4" />
          </button>
        </div>
      </div>
    </div>
  );
}
