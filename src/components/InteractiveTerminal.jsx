import React, { useState, useEffect, useRef } from 'react';
import { Terminal, X, CornerDownLeft, Sparkles } from 'lucide-react';
import { motion, AnimatePresence, useReducedMotion } from 'framer-motion';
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
  'exhibition',
  'atlas',
  'simple',
  'resume',
  'clear',
  'admin',
];

const QUICK_CHIPS = [
  'help',
  'whoami',
  'projects',
  'swiperide',
  'urbanserve',
  'skills',
  'certs',
  'timeline',
  'claude',
  'contact',
  'hire',
  'exhibition',
  'resume',
];

export default function InteractiveTerminal({ isOpen, onClose, data, onTriggerAdminLogin, onSwitchMode, onOpenResume }) {
  const [inputVal, setInputVal] = useState('');
  const [cmdHistory, setCmdHistory] = useState([]);
  const [historyIdx, setHistoryIdx] = useState(-1);
  const [history, setHistory] = useState([
    { type: 'system', text: 'ALFIN SEBASTIAN [CLI Console · Interactive Portfolio Shell]' },
    { type: 'system', text: 'Tap a command chip below or type "help" (Tab autocomplete · ↑/↓ history · Esc close).' },
  ]);
  const bottomRef = useRef(null);
  const inputRef = useRef(null);
  const prefersReduced = useReducedMotion();

  useEffect(() => {
    if (!isOpen) return;
    const focusTimer = setTimeout(() => inputRef.current?.focus(), 100);
    const onKeyDown = (e) => {
      if (e.key === 'Escape') {
        onClose();
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => {
      clearTimeout(focusTimer);
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [isOpen, onClose]);

  useEffect(() => {
    bottomRef.current?.scrollIntoView({ behavior: prefersReduced ? 'auto' : 'smooth' });
  }, [history, prefersReduced]);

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
  • timeline    : Education, hackathons & milestones
  • skills      : Tools grouped across 6 focus areas
  • projects    : Published applications & links
  • certs       : Verified credentials & job simulations
  • swiperide   : SwipeRide hybrid ride-matching overview
  • urbanserve  : UrbanServe 11-table marketplace overview
  • claude      : Anthropic Claude certifications & workflows
  • contact     : Email, phone, LinkedIn & GitHub
  • hire        : Quick summary for hiring teams
  • anime       : Beyond code — football, manga & storytelling
  • exhibition  : Enter The Exhibition — Director's Cut
  • simple      : Switch to Simple Monograph mode
  • resume      : Open printable recruiter resume
  • clear       : Clear console output`,
        });
        break;

      case 'timeline':
      case 'experience':
      case 'career':
      case 'education': {
        const expBlock =
          experience.length > 0
            ? `\nEXPERIENCE & ROLES:\n${experience
                .map(
                  (e) =>
                    `  [${e.period}] ${e.role} — ${e.company} (${e.status || 'Active'})\n  ${
                      e.description || ''
                    }`
                )
                .join('\n\n')}\n`
            : '';
        const eduList =
          education.length > 0
            ? education
                .map((ed) => `  [${ed.period}] ${ed.degree} — ${ed.institution} (${ed.status})`)
                .join('\n')
            : '  No education entries listed.';
        const evtList =
          events.length > 0
            ? `\n\nHACKATHONS & WORKSHOPS:\n${events
                .map((ev) => `  • ${ev.title} (${ev.type}) — ${ev.tag}`)
                .join('\n')}`
            : '';
        const langList =
          languages.length > 0
            ? `\n\nLANGUAGES:\n${languages
                .map((l) => `  • ${l.name}: ${l.proficiency || l.level}`)
                .join('\n')}`
            : '';
        newHistory.push({
          type: 'response',
          text: `[ACADEMIC & MILESTONE TIMELINE]${expBlock}
EDUCATION & DEGREES:
${eduList}${evtList}${langList}`,
        });
        break;
      }

      case 'whoami':
      case 'about': {
        const eduTop = education[0]
          ? `${education[0].degree}, ${education[0].institution}`
          : 'BCA Graduate';
        newHistory.push({
          type: 'response',
          text: `[PROFILE]
Name        : ${personal.name || 'Alfin Sebastian'}
Role        : AI-Native Web Developer
Focus       : ${personal.subtitle || 'MERN Stack • PHP/MySQL'}
Education   : ${eduTop}
Location    : ${personal.location || 'Kottayam, Kerala, India'}${
            personal.pincode ? ` (PIN: ${personal.pincode})` : ''
          }
Status      : ${personal.availability || 'Available for Full-Time Roles'}`,
        });
        break;
      }

      case 'skills': {
        const lines =
          skillCats.length > 0
            ? skillCats
                .map(
                  (cat) =>
                    `${cat.name.padEnd(22, ' ')}: ${(cat.skills || [])
                      .map((s) => `${s.name}${s.tag ? ` (${s.tag})` : ''}`)
                      .join(', ')}`
                )
                .join('\n')
            : 'No skills loaded.';
        newHistory.push({
          type: 'response',
          text: `[CONNECTED TECHNOLOGY ECOSYSTEM]\n${lines}`,
        });
        break;
      }

      case 'projects': {
        if (projects.length === 0) {
          newHistory.push({ type: 'response', text: '[PORTFOLIO WORKS]\nNo projects published yet.' });
        } else {
          const projText = projects
            .map((p, i) => {
              const links = [
                p.github ? `GitHub: ${p.github}` : null,
                p.liveUrl ? `Live  : ${p.liveUrl}` : null,
              ]
                .filter(Boolean)
                .join('\n   ');
              return `${i + 1}. ${p.title} (${p.category})\n   ${p.tagline}\n   Tools : ${(
                p.technologies || []
              ).join(', ')}${links ? `\n   ${links}` : ''}`;
            })
            .join('\n\n');
          newHistory.push({
            type: 'response',
            text: `[PORTFOLIO WORKS (${projects.length})]\n${projText}`,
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
          const certLines = certs
            .map(
              (c, i) =>
                `${i + 1}. ${c.title} — ${c.issuer} (${c.date})\n   ✓ ${
                  c.credentialUrl || c.highlight || 'Verified Credential'
                }`
            )
            .join('\n\n');
          newHistory.push({
            type: 'response',
            text: `[CERTIFICATIONS & CREDENTIALS (${certs.length})]\n${certLines}`,
          });
        }
        break;
      }

      case 'swiperide': {
        const sr = projects.find((p) => p.id === 'swiperide');
        if (sr) {
          newHistory.push({
            type: 'response',
            text: `[${sr.title.toUpperCase()}]
• Type      : ${sr.type || 'Major Project'}
• Tools     : ${(sr.technologies || []).join(', ')}
• Summary   : ${sr.tagline}
• Highlights:
${(sr.highlights || []).map((h) => `  - ${h}`).join('\n')}
• Repo      : ${sr.github || 'N/A'}`,
          });
        } else {
          newHistory.push({
            type: 'response',
            text: 'SwipeRide project details not found in portfolio data.',
          });
        }
        break;
      }

      case 'urbanserve': {
        const us = projects.find((p) => p.id === 'urbanserve');
        if (us) {
          newHistory.push({
            type: 'response',
            text: `[${us.title.toUpperCase()}]
• Type      : ${us.type || 'Collaborative Academic Mini-Project'}
• Tools     : ${(us.technologies || []).join(', ')}
• Database  : ${
              (us.schemaTables || []).length
                ? `11-table MySQL (${us.schemaTables.join(', ')})`
                : 'Normalized MySQL'
            }
• Highlights:
${(us.highlights || []).map((h) => `  - ${h}`).join('\n')}
• Repo      : ${us.github || 'N/A'}`,
          });
        } else {
          newHistory.push({
            type: 'response',
            text: 'UrbanServe project details not found in portfolio data.',
          });
        }
        break;
      }

      case 'claude': {
        const anthropicCerts = certs.filter((c) =>
          (c.issuer || '').toLowerCase().includes('anthropic')
        );
        const list =
          anthropicCerts.length > 0
            ? anthropicCerts
                .map((c) => `• ${c.title} (${c.date}) — ${c.credentialUrl || 'Verified'}`)
                .join('\n')
            : '• Claude Code 101, Claude 101 & AI Fluency Certified';
        newHistory.push({
          type: 'response',
          text: `[ANTHROPIC AI CERTIFICATIONS & WORKFLOWS]\n${list}\n• Uses Claude workflows for rapid prototyping, structured debugging, and full-stack product iteration.`,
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
• Location : ${personal.location || 'Kottayam, Kerala, India'}`,
        });
        break;

      case 'hire':
        confetti({
          particleCount: 75,
          spread: 80,
          origin: { y: 0.6 },
          colors: ['#C9F31D', '#F5F5EC', '#10B981'],
        });
        newHistory.push({
          type: 'response',
          text: `LET'S WORK TOGETHER!
${personal.name || 'Alfin Sebastian'} — ${
            personal.availability || 'Available for Junior Full-Stack & Frontend Developer Roles'
          }.
Direct Call / WhatsApp : ${personal.phone || '+91 80784 41117'}
Direct Email           : ${personal.email || 'alfinsebastian111@gmail.com'}
Verified Credentials   : ${certs.length} certificates | Case Studies: ${projects.length}`,
        });
        break;

      case 'anime':
      case 'manga':
      case 'interests': {
        const lines =
          interests.length > 0
            ? interests.map((item) => `• ${item.category}: ${item.description}`).join('\n')
            : '• Manga, Anime, Football, AI & Emerging Tools';
        newHistory.push({
          type: 'response',
          text: `[BEYOND CODE]\n${lines}`,
        });
        break;
      }

      case 'exhibition':
      case 'atlas':
      case 'interactive':
        newHistory.push({
          type: 'response',
          text: `[MODE SWITCH]\nLaunching The Exhibition — Director's Cut...`,
        });
        setTimeout(() => {
          onClose();
          onSwitchMode?.('interactive', 'overture');
        }, 250);
        break;

      case 'simple':
        newHistory.push({
          type: 'response',
          text: `[MODE SWITCH]\nReturning to Simple Monograph mode...`,
        });
        setTimeout(() => {
          onClose();
          onSwitchMode?.('simple', 'hub');
        }, 250);
        break;

      case 'resume':
      case 'cv':
        newHistory.push({
          type: 'response',
          text: `[RESUME]\nOpening printable recruiter resume sheet...`,
        });
        setTimeout(() => {
          onClose();
          onOpenResume?.();
        }, 220);
        break;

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
          text: `[PORTAL ACCESS]\nOpening admin sign-in modal...`,
        });
        setTimeout(() => {
          onClose();
          onTriggerAdminLogin();
        }, 350);
        break;

      default:
        newHistory.push({
          type: 'error',
          text: `Unknown command: "${trimmed}". Tap a chip above or type "help".`,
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
      role="dialog"
      aria-modal="true"
      aria-label="Interactive Portfolio CLI Console"
      className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-4 bg-black/80 backdrop-blur-md"
    >
      <motion.div
        initial={prefersReduced ? false : { opacity: 0, scale: 0.96, y: 12 }}
        animate={{ opacity: 1, scale: 1, y: 0 }}
        transition={{ duration: 0.2 }}
        onClick={(e) => e.stopPropagation()}
        className="w-full max-w-3xl rounded-2xl bg-[#090A0F] border border-[#C9F31D]/40 shadow-2xl shadow-black/80 overflow-hidden flex flex-col h-[520px] max-h-[88vh] text-[#F5F5EC]"
      >
        {/* Terminal Header */}
        <div className="flex items-center justify-between px-4 py-3 bg-[#11131A] border-b border-[#222531] select-none">
          <div className="flex items-center gap-2 min-w-0">
            <button
              type="button"
              onClick={onClose}
              aria-label="Close console"
              className="w-3 h-3 rounded-full bg-rose-500 hover:opacity-80 shrink-0"
            />
            <span className="w-3 h-3 rounded-full bg-amber-400 shrink-0" />
            <span className="w-3 h-3 rounded-full bg-[#C9F31D] shrink-0" />
            <span className="ml-2 sm:ml-3 text-xs font-mono text-[#A1A1AA] flex items-center gap-1.5 truncate">
              <Terminal className="w-3.5 h-3.5 text-[#C9F31D] shrink-0" />
              <span className="truncate">alfin@studio: ~/portfolio</span>
            </span>
          </div>

          <button
            type="button"
            onClick={onClose}
            className="p-1.5 text-[#A1A1AA] hover:text-white rounded-lg hover:bg-[#161923] transition-colors"
            aria-label="Close terminal"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        {/* Interactive Command Suggestions */}
        <div className="flex items-center gap-1.5 px-3 sm:px-4 py-2.5 bg-[#11131A]/85 border-b border-[#222531] overflow-x-auto text-xs font-mono">
          <span className="text-[#A1A1AA] text-[10px] uppercase mr-1 inline-flex items-center gap-1 shrink-0">
            <Sparkles className="w-3 h-3 text-[#C9F31D]" />
            Try:
          </span>
          {QUICK_CHIPS.map((cmd) => (
            <button
              key={cmd}
              type="button"
              onClick={() => handleCommand(cmd)}
              className="px-2.5 py-1 rounded-lg bg-[#161923] hover:bg-[#C9F31D] text-[#C9F31D] hover:text-[#090A0F] border border-[#222531] hover:border-[#C9F31D] whitespace-nowrap text-[11px] font-medium transition-colors shrink-0"
            >
              {cmd}
            </button>
          ))}
        </div>

        {/* Console Output Body */}
        <div className="flex-1 p-4 font-mono text-xs sm:text-sm overflow-y-auto space-y-2.5 text-[#F5F5EC]">
          <AnimatePresence initial={false}>
            {history.map((item, idx) => {
              if (item.type === 'user') {
                return (
                  <motion.div
                    key={`u-${idx}`}
                    initial={prefersReduced ? false : { opacity: 0, x: -6 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ duration: 0.16 }}
                    className="text-[#C9F31D] font-semibold"
                  >
                    {item.text}
                  </motion.div>
                );
              }
              if (item.type === 'error') {
                return (
                  <motion.div
                    key={`e-${idx}`}
                    initial={prefersReduced ? false : { opacity: 0, y: 4 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.16 }}
                    className="text-rose-400"
                  >
                    {item.text}
                  </motion.div>
                );
              }
              return (
                <motion.div
                  key={`r-${idx}`}
                  initial={prefersReduced ? false : { opacity: 0, y: 4 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.22 }}
                  className="text-[#C7C8D1] whitespace-pre-wrap leading-relaxed font-mono bg-transparent"
                >
                  {item.text}
                </motion.div>
              );
            })}
          </AnimatePresence>
          <div ref={bottomRef} />
        </div>

        {/* Command Input Prompt */}
        <div className="px-3 sm:px-4 py-3 bg-[#11131A] border-t border-[#222531] flex items-center gap-2">
          <span className="text-[#C9F31D] font-mono text-sm font-bold flex items-center gap-1 shrink-0">
            <span>alfin</span>
            <span className="text-[#F5F5EC]">&gt;</span>
          </span>
          <input
            ref={inputRef}
            type="text"
            value={inputVal}
            onChange={(e) => setInputVal(e.target.value)}
            onKeyDown={handleKeyDown}
            placeholder="Type a command (e.g. help, projects, hire)..."
            aria-label="Terminal command input"
            className="flex-1 bg-transparent border-none outline-none font-mono text-xs sm:text-sm text-[#F5F5EC] placeholder-[#71717A]"
          />
          <button
            type="button"
            onClick={() => handleCommand(inputVal)}
            className="p-2 rounded-lg bg-[#C9F31D] text-[#090A0F] hover:bg-[#D4F647] transition-colors font-semibold shrink-0"
            aria-label="Run command"
          >
            <CornerDownLeft className="w-4 h-4" />
          </button>
        </div>
      </motion.div>
    </div>
  );
}
