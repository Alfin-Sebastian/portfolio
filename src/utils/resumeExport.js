import { jsPDF } from 'jspdf';

function sanitizeText(val = '') {
  return String(val || '')
    .replace(/\u2013|\u2014/g, '-')
    .replace(/\u2022/g, '-')
    .replace(/[\u2018\u2019]/g, "'")
    .replace(/[\u201C\u201D]/g, '"')
    .replace(/[^\x20-\x7E\n]/g, ' ')
    .replace(/[ \t]+/g, ' ')
    .trim();
}

function cleanSentence(text = '', maxLen = 220) {
  const clean = String(text || '').replace(/\s+/g, ' ').trim();
  if (clean.length <= maxLen) return clean;
  const sliced = clean.slice(0, maxLen);
  const lastSpace = sliced.lastIndexOf(' ');
  return `${(lastSpace > 90 ? sliced.slice(0, lastSpace) : sliced).replace(/[,;:\-]+$/, '')}.`;
}

export function buildCuratedResumeData(data = {}) {
  const personal = data.personal || {};
  const rawBio = personal.bio || '';
  const cleanBio = rawBio
    .replace(/\(vibe coding with [^)]+\)/gi, '(AI-augmented workflows with Claude Code & modern dev tools)')
    .replace(/\s+/g, ' ')
    .trim();

  const rawSubtitle = personal.subtitle || 'MERN Stack · PHP/MySQL · AI-Assisted Workflows';
  const cleanSubtitle = rawSubtitle
    .replace(/Vibe Coding\s*&\s*/i, '')
    .replace(/•/g, '·')
    .trim();

  const skillCategories = (data.skills?.categories || [])
    .map((cat) => ({
      id: cat.id,
      name: cat.name,
      skills: (cat.skills || [])
        .map((s) => s.name)
        .filter((name) => name && !/english communication/i.test(name)),
    }))
    .filter((cat) => cat.skills.length > 0);

  const projects = (data.projects || []).map((proj) => {
    const rawHighlights = Array.isArray(proj.highlights) ? proj.highlights : [];
    const bullets = rawHighlights.slice(0, 4).map((h) => {
      const tightened = h
        .replace(/\s*\((?:Conversations|IAM|SystemSettings)[^)]*\)/gi, '')
        .replace(/covering users, providers,[^.]+\./i, 'covering users, providers, services, galleries, bookings, reviews, and support threads.');
      return cleanSentence(tightened, 210);
    });

    return {
      id: proj.id,
      title: proj.title,
      meta: proj.type || proj.category || '',
      stack: (proj.technologies || []).slice(0, 9),
      bullets,
      github: proj.github || '',
      liveUrl: proj.liveUrl || '',
    };
  });

  // Omit 10th standard on a graduate resume; keep BCA + 12th Computer Science
  const filteredEdu = (data.education || [])
    .filter((ed) => !/10th|secondary education/i.test(ed.degree || '') || /higher secondary/i.test(ed.degree || ''))
    .slice(0, 2)
    .map((ed, idx) => ({
      degree: ed.degree,
      institution: ed.institution,
      university: ed.university || '',
      period: ed.period || '',
      status: ed.status === 'Graduating 2026' ? 'Graduated 2026' : ed.status || '',
      coursework: idx === 0 && Array.isArray(ed.coursework) ? ed.coursework.slice(0, 5) : [],
    }));

  const certifications = (data.certifications || []).map((c) => ({
    id: c.id,
    title: c.title,
    issuer: c.issuer,
    date: c.date || '',
    highlight: c.highlight || '',
    credentialUrl: c.credentialUrl || '',
  }));

  const events = (data.events || []).map((ev) => ({
    title: ev.title,
    meta: [ev.type, ev.tag].filter(Boolean).join(' · '),
    description: cleanSentence(ev.description || '', 130),
  }));

  const languages = (data.languages || []).map((l) => ({
    name: l.name,
    label: l.proficiency || l.level || '',
  }));

  // Concise single-line personal interests relevant to teamwork & craft
  const interests = (data.interests || [])
    .slice(0, 4)
    .map((item) => item.category)
    .filter(Boolean);

  return {
    personal: {
      name: personal.name || 'Alfin Sebastian',
      title: personal.title || 'AI-Native Full-Stack Developer',
      subtitle: cleanSubtitle,
      location: personal.location || 'Kottayam, Kerala, India',
      phone: personal.phone || '',
      email: personal.email || '',
      github: personal.github || '',
      linkedin: personal.linkedin || '',
      portfolio: 'https://alfin-sebastian.vercel.app',
      availability: personal.availability || '',
      summary: cleanSentence(cleanBio, 340),
    },
    skillCategories,
    experience: (data.experience || []).slice(0, 3),
    projects,
    education: filteredEdu,
    certifications,
    events,
    languages,
    interests,
  };
}

export function buildAtsPlainText(data = {}) {
  const r = buildCuratedResumeData(data);
  const lines = [];
  lines.push(r.personal.name.toUpperCase());
  lines.push(`${r.personal.title} | ${r.personal.subtitle}`);
  lines.push([r.personal.location, r.personal.phone, r.personal.email].filter(Boolean).join(' | '));
  lines.push(
    [
      r.personal.github ? `GitHub: ${r.personal.github}` : '',
      r.personal.linkedin ? `LinkedIn: ${r.personal.linkedin}` : '',
      `Portfolio: ${r.personal.portfolio}`,
    ]
      .filter(Boolean)
      .join(' | ')
  );

  if (r.personal.summary) {
    lines.push('', 'PROFESSIONAL SUMMARY', r.personal.summary);
  }

  if (r.skillCategories.length > 0) {
    lines.push('', 'TECHNICAL SKILLS');
    r.skillCategories.forEach((cat) => lines.push(`${cat.name}: ${cat.skills.join(', ')}`));
  }

  if (r.experience.length > 0) {
    lines.push('', 'EXPERIENCE');
    r.experience.forEach((exp) => {
      lines.push(`${exp.role} - ${exp.company} (${exp.period || ''}${exp.status ? ` | ${exp.status}` : ''})`);
      if (exp.description) lines.push(`- ${exp.description}`);
      if (exp.technologies?.length) lines.push(`  Stack: ${exp.technologies.join(', ')}`);
    });
  }

  if (r.projects.length > 0) {
    lines.push('', 'PROJECTS');
    r.projects.forEach((proj) => {
      lines.push(`${proj.title}${proj.meta ? ` (${proj.meta})` : ''}`);
      if (proj.stack.length) lines.push(`Stack: ${proj.stack.join(', ')}`);
      proj.bullets.forEach((b) => lines.push(`- ${b}`));
      if (proj.github || proj.liveUrl) {
        lines.push(
          [proj.github ? `GitHub: ${proj.github}` : '', proj.liveUrl ? `Live: ${proj.liveUrl}` : '']
            .filter(Boolean)
            .join(' | ')
        );
      }
    });
  }

  if (r.education.length > 0) {
    lines.push('', 'EDUCATION');
    r.education.forEach((ed) => {
      lines.push(`${ed.degree} | ${ed.period}${ed.status ? ` (${ed.status})` : ''}`);
      lines.push(`${ed.institution}${ed.university ? ` (${ed.university})` : ''}`);
      if (ed.coursework.length) lines.push(`Coursework: ${ed.coursework.join(', ')}`);
    });
  }

  if (r.certifications.length > 0) {
    lines.push('', 'CERTIFICATIONS');
    r.certifications.forEach((c) => lines.push(`- ${c.title} | ${c.issuer} (${c.date})`));
  }

  if (r.events.length > 0) {
    lines.push('', 'HACKATHONS & WORKSHOPS');
    r.events.forEach((ev) => lines.push(`- ${ev.title} (${ev.meta})${ev.description ? `: ${ev.description}` : ''}`));
  }

  if (r.languages.length > 0 || r.interests.length > 0) {
    lines.push('', 'LANGUAGES & INTERESTS');
    if (r.languages.length > 0) {
      lines.push(`Languages: ${r.languages.map((l) => `${l.name} (${l.label})`).join(' | ')}`);
    }
    if (r.interests.length > 0) {
      lines.push(`Interests: ${r.interests.join(', ')}`);
    }
  }

  return lines.join('\n').trim() + '\n';
}

export function downloadAtsTxt(data = {}) {
  const content = buildAtsPlainText(data);
  const blob = new Blob([content], { type: 'text/plain;charset=utf-8' });
  const url = URL.createObjectURL(blob);
  const link = document.createElement('a');
  const safeName = (data?.personal?.name || 'Alfin_Sebastian').replace(/[^a-zA-Z0-9]+/g, '_');
  link.href = url;
  link.download = `${safeName}_ATS_Resume.txt`;
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
  window.setTimeout(() => URL.revokeObjectURL(url), 1000);
}

/**
 * Generates a full, edge-balanced strictly 1-page A4 ATS PDF.
 * Tests presets from roomy editorial sizing down to tight compact sizing,
 * selecting the most readable preset that fits completely on 1 single page.
 */
export function downloadAtsPdf(data = {}) {
  const r = buildCuratedResumeData(data);

  const PRESETS = [
    { marginX: 36, marginTop: 30, marginBottom: 26, nameSize: 18, headingSize: 9.8, bodySize: 9.2, subSize: 8.7, lineH: 12.4, secGap: 8.5, itemGap: 4.5 },
    { marginX: 34, marginTop: 28, marginBottom: 24, nameSize: 17, headingSize: 9.4, bodySize: 8.8, subSize: 8.3, lineH: 11.6, secGap: 7.0, itemGap: 3.5 },
    { marginX: 32, marginTop: 24, marginBottom: 22, nameSize: 16, headingSize: 9.0, bodySize: 8.4, subSize: 8.0, lineH: 10.9, secGap: 5.5, itemGap: 3.0 },
    { marginX: 30, marginTop: 22, marginBottom: 20, nameSize: 15, headingSize: 8.6, bodySize: 8.0, subSize: 7.6, lineH: 10.2, secGap: 4.5, itemGap: 2.2 },
    { marginX: 28, marginTop: 18, marginBottom: 16, nameSize: 14.2, headingSize: 8.2, bodySize: 7.5, subSize: 7.2, lineH: 9.4, secGap: 3.2, itemGap: 1.8 },
  ];

  const renderPass = (preset, dryRun) => {
    const doc = new jsPDF({ orientation: 'portrait', unit: 'pt', format: 'a4', compress: true });
    const pageW = doc.internal.pageSize.getWidth();
    const pageH = doc.internal.pageSize.getHeight();
    const maxW = pageW - preset.marginX * 2;
    let y = preset.marginTop;

    const writeLines = (text, opts = {}) => {
      const {
        size = preset.bodySize,
        style = 'normal',
        color = [31, 41, 55],
        lineH = preset.lineH,
        indent = 0,
        after = 1.6,
        url = null,
      } = opts;
      const clean = sanitizeText(text);
      if (!clean) return;
      doc.setFont('helvetica', style);
      doc.setFontSize(size);
      const wrapped = doc.splitTextToSize(clean, maxW - indent);
      if (!dryRun) {
        doc.setTextColor(...color);
        wrapped.forEach((line, idx) => {
          doc.text(line, preset.marginX + indent, y);
          if (url && idx === 0) {
            doc.link(preset.marginX + indent, y - size, doc.getTextWidth(line), lineH, { url });
          }
          y += lineH;
        });
      } else {
        y += wrapped.length * lineH;
      }
      y += after;
    };

    const writeHeading = (title) => {
      y += preset.secGap;
      if (!dryRun) {
        doc.setFont('helvetica', 'bold');
        doc.setFontSize(preset.headingSize);
        doc.setTextColor(9, 10, 15);
        doc.text(sanitizeText(title).toUpperCase(), preset.marginX, y);
        doc.setDrawColor(148, 163, 184);
        doc.setLineWidth(0.7);
        doc.line(preset.marginX, y + 3.2, pageW - preset.marginX, y + 3.2);
      }
      y += preset.headingSize + 5;
    };

    // Header
    if (!dryRun) {
      doc.setFont('helvetica', 'bold');
      doc.setFontSize(preset.nameSize);
      doc.setTextColor(9, 10, 15);
      doc.text(sanitizeText(r.personal.name), preset.marginX, y);
    }
    y += preset.nameSize * 0.92;

    writeLines(`${r.personal.title}  |  ${r.personal.subtitle}`, {
      size: preset.bodySize + 0.6,
      style: 'bold',
      color: [55, 75, 10],
      after: 1.8,
    });

    writeLines([r.personal.location, r.personal.phone, r.personal.email].filter(Boolean).join('  |  '), {
      size: preset.subSize,
      color: [55, 65, 81],
      after: 1.8,
    });

    // Clickable label links row (GitHub | LinkedIn | Portfolio: alfin-sebastian.vercel.app)
    const linkItems = [
      r.personal.github ? { label: 'GitHub', url: r.personal.github } : null,
      r.personal.linkedin ? { label: 'LinkedIn', url: r.personal.linkedin } : null,
      { label: 'Portfolio (alfin-sebastian.vercel.app)', url: r.personal.portfolio },
    ].filter(Boolean);

    if (!dryRun) {
      doc.setFont('helvetica', 'bold');
      doc.setFontSize(preset.subSize);
      let lx = preset.marginX;
      linkItems.forEach((item, idx) => {
        const txt = sanitizeText(item.label);
        const w = doc.getTextWidth(txt);
        doc.setTextColor(29, 78, 216);
        doc.text(txt, lx, y);
        doc.link(lx, y - preset.subSize, w, preset.lineH, { url: item.url });
        lx += w;
        if (idx < linkItems.length - 1) {
          doc.setFont('helvetica', 'normal');
          doc.setTextColor(107, 114, 128);
          doc.text('  |  ', lx, y);
          lx += doc.getTextWidth('  |  ');
          doc.setFont('helvetica', 'bold');
        }
      });
      doc.setDrawColor(9, 10, 15);
      doc.setLineWidth(1.2);
      doc.line(preset.marginX, y + 5.5, pageW - preset.marginX, y + 5.5);
    }
    y += preset.lineH + 4;

    // 1. Summary
    if (r.personal.summary) {
      writeHeading('Professional Summary');
      writeLines(r.personal.summary, { after: 1.5 });
    }

    // 2. Technical Skills
    if (r.skillCategories.length > 0) {
      writeHeading('Technical Skills');
      r.skillCategories.forEach((cat) => {
        writeLines(`${cat.name}: ${cat.skills.join(', ')}`, {
          size: preset.subSize + 0.3,
          lineH: preset.lineH - 0.2,
          after: 1.4,
        });
      });
    }

    // 3. Experience (if populated via Admin)
    if (r.experience.length > 0) {
      writeHeading('Experience');
      r.experience.forEach((exp) => {
        writeLines(
          `${exp.role} - ${exp.company} (${exp.period || ''}${exp.status ? ` | ${exp.status}` : ''})`,
          { style: 'bold', color: [9, 10, 15], after: 1.2 }
        );
        if (exp.description) {
          writeLines(`- ${exp.description}`, { size: preset.subSize, indent: 8, after: 1.2 });
        }
        if (exp.technologies?.length) {
          writeLines(`Stack: ${exp.technologies.join(', ')}`, {
            size: preset.subSize,
            color: [75, 85, 99],
            indent: 8,
            after: preset.itemGap,
          });
        }
      });
    }

    // 4. Projects
    if (r.projects.length > 0) {
      writeHeading('Projects');
      r.projects.forEach((proj) => {
        const metaParts = [proj.meta, proj.github ? 'GitHub' : '', proj.liveUrl ? 'Live Demo' : '']
          .filter(Boolean)
          .join('  |  ');
        writeLines(`${proj.title}  —  ${metaParts}`, {
          size: preset.bodySize + 0.3,
          style: 'bold',
          color: [9, 10, 15],
          after: 1.2,
          url: proj.liveUrl || proj.github || null,
        });
        if (proj.stack.length > 0) {
          writeLines(`Tech Stack: ${proj.stack.join(', ')}`, {
            size: preset.subSize,
            style: 'bold',
            color: [55, 75, 10],
            after: 1.4,
          });
        }
        proj.bullets.forEach((b, bIdx) => {
          writeLines(`- ${b}`, {
            size: preset.subSize + 0.2,
            lineH: preset.lineH - 0.2,
            indent: 8,
            after: bIdx === proj.bullets.length - 1 ? preset.itemGap : 1.4,
          });
        });
      });
    }

    // 5. Education
    if (r.education.length > 0) {
      writeHeading('Education');
      r.education.forEach((ed) => {
        writeLines(
          `${ed.degree} — ${ed.institution}${ed.university ? ` (${ed.university})` : ''}  |  ${ed.period} (${ed.status})`,
          { style: 'bold', color: [9, 10, 15], size: preset.subSize + 0.2, after: 1.2 }
        );
        if (ed.coursework.length > 0) {
          writeLines(`Relevant Coursework: ${ed.coursework.join(', ')}`, {
            size: preset.subSize,
            color: [75, 85, 99],
            indent: 8,
            after: 2.5,
          });
        }
      });
    }

    // 6. Certifications
    if (r.certifications.length > 0) {
      writeHeading('Certifications');
      r.certifications.forEach((c) => {
        writeLines(`- ${c.title} — ${c.issuer} (${c.date})`, {
          size: preset.subSize + 0.15,
          lineH: preset.lineH - 0.4,
          indent: 4,
          after: 1.2,
          url: c.credentialUrl || null,
        });
      });
    }

    // 7. Hackathons & Workshops
    if (r.events.length > 0) {
      writeHeading('Hackathons & Workshops');
      r.events.forEach((ev) => {
        const line = ev.description ? `- ${ev.title} (${ev.meta}): ${ev.description}` : `- ${ev.title} (${ev.meta})`;
        writeLines(line, {
          size: preset.subSize + 0.1,
          lineH: preset.lineH - 0.4,
          indent: 4,
          after: 1.2,
        });
      });
    }

    // 8. Languages & Interests
    if (r.languages.length > 0 || r.interests.length > 0) {
      writeHeading('Languages & Interests');
      if (r.languages.length > 0) {
        writeLines(`Languages: ${r.languages.map((l) => `${l.name} (${l.label})`).join('  |  ')}`, {
          size: preset.subSize + 0.1,
          after: 1.2,
        });
      }
      if (r.interests.length > 0) {
        writeLines(`Interests: ${r.interests.join(', ')}`, {
          size: preset.subSize + 0.1,
          after: 0,
        });
      }
    }

    return { doc, finalY: y, maxH: pageH - preset.marginBottom };
  };

  let chosen = PRESETS[PRESETS.length - 1];
  for (const preset of PRESETS) {
    const check = renderPass(preset, true);
    if (check.finalY <= check.maxH) {
      chosen = preset;
      break;
    }
  }

  const { doc } = renderPass(chosen, false);
  const safeName = (r.personal.name || 'Alfin_Sebastian').replace(/[^a-zA-Z0-9]+/g, '_');
  doc.save(`${safeName}_ATS_Resume.pdf`);
}
