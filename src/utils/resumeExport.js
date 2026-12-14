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

export function buildAtsPlainText(data = {}) {
  const personal = data.personal || {};
  const projects = data.projects || [];
  const skillCategories = data.skills?.categories || [];
  const certifications = data.certifications || [];
  const education = data.education || [];
  const experience = data.experience || [];
  const events = data.events || [];
  const languages = data.languages || [];

  const lines = [];
  lines.push((personal.name || 'Alfin Sebastian').toUpperCase());
  lines.push(
    [personal.title || 'AI-Native Full-Stack Developer', personal.subtitle]
      .filter(Boolean)
      .join(' | ')
  );
  lines.push(
    [
      personal.location
        ? `${personal.location}${personal.pincode ? ` - ${personal.pincode}` : ''}`
        : null,
      personal.phone,
      personal.email,
    ]
      .filter(Boolean)
      .join(' | ')
  );
  lines.push(
    [personal.github, personal.linkedin, 'https://alfin-sebastian.vercel.app']
      .filter(Boolean)
      .join(' | ')
  );

  if (personal.bio) {
    lines.push('', 'PROFESSIONAL SUMMARY', '--------------------', personal.bio);
  }

  if (skillCategories.length > 0) {
    lines.push('', 'TECHNICAL SKILLS', '----------------');
    skillCategories.forEach((cat) => {
      const items = (cat.skills || []).map((s) => s.name).filter(Boolean).join(', ');
      if (items) lines.push(`${cat.name}: ${items}`);
    });
  }

  if (experience.length > 0) {
    lines.push('', 'EXPERIENCE', '----------');
    experience.forEach((exp) => {
      lines.push(
        `${exp.role} - ${exp.company} (${exp.period || ''}${exp.status ? ` | ${exp.status}` : ''})`
      );
      if (exp.location) lines.push(`Location: ${exp.location}`);
      if (exp.description) lines.push(`- ${exp.description}`);
      if (exp.technologies?.length) lines.push(`Technologies: ${exp.technologies.join(', ')}`);
      lines.push('');
    });
  }

  if (projects.length > 0) {
    lines.push('', 'PROJECTS', '--------');
    projects.forEach((proj) => {
      lines.push(`${proj.title}${proj.type || proj.category ? ` (${proj.type || proj.category})` : ''}`);
      if (proj.tagline) lines.push(proj.tagline);
      if (proj.technologies?.length) lines.push(`Tech Stack: ${proj.technologies.join(', ')}`);
      if (proj.schemaTables?.length) {
        lines.push(`3NF Database Tables (${proj.schemaTables.length}): ${proj.schemaTables.join(', ')}`);
      }
      (proj.highlights || []).forEach((h) => lines.push(`- ${h}`));
      if (proj.github) lines.push(`Repository: ${proj.github}`);
      if (proj.liveUrl) lines.push(`Live URL: ${proj.liveUrl}`);
      lines.push('');
    });
  }

  if (education.length > 0) {
    lines.push('', 'EDUCATION', '---------');
    education.forEach((ed) => {
      lines.push(`${ed.degree} | ${ed.period || ''}${ed.status ? ` (${ed.status})` : ''}`);
      lines.push(
        `${ed.institution}${ed.university ? ` - ${ed.university}` : ''}${
          ed.location ? `, ${ed.location}` : ''
        }`
      );
      if (ed.coursework?.length) lines.push(`Coursework: ${ed.coursework.join(', ')}`);
      lines.push('');
    });
  }

  if (certifications.length > 0) {
    lines.push('', 'CERTIFICATIONS', '--------------');
    certifications.forEach((c) => {
      lines.push(`- ${c.title} | ${c.issuer} (${c.date || ''})`);
      if (c.credentialUrl) lines.push(`  Verify: ${c.credentialUrl}`);
    });
  }

  if (events.length > 0) {
    lines.push('', 'HACKATHONS & WORKSHOPS', '----------------------');
    events.forEach((ev) => {
      lines.push(`- ${ev.title} (${[ev.type, ev.tag].filter(Boolean).join(' | ')})`);
      if (ev.description) lines.push(`  ${ev.description}`);
    });
  }

  if (languages.length > 0) {
    lines.push('', 'LANGUAGES', '---------');
    languages.forEach((l) => {
      lines.push(`- ${l.name}: ${l.proficiency || l.level}`);
    });
  }

  return lines.join('\n').replace(/\n{3,}/g, '\n\n').trim() + '\n';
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

export function downloadAtsPdf(data = {}) {
  const personal = data.personal || {};
  const projects = data.projects || [];
  const skillCategories = data.skills?.categories || [];
  const certifications = data.certifications || [];
  const education = data.education || [];
  const experience = data.experience || [];
  const events = data.events || [];
  const languages = data.languages || [];

  const doc = new jsPDF({
    orientation: 'portrait',
    unit: 'pt',
    format: 'a4',
    compress: true,
  });

  const pageWidth = doc.internal.pageSize.getWidth();
  const pageHeight = doc.internal.pageSize.getHeight();
  const marginX = 42;
  const marginTop = 42;
  const marginBottom = 40;
  const maxWidth = pageWidth - marginX * 2;
  let y = marginTop;

  const ensureSpace = (needed = 24) => {
    if (y + needed > pageHeight - marginBottom) {
      doc.addPage();
      y = marginTop;
    }
  };

  const writeWrapped = (text, options = {}) => {
    const {
      size = 9.5,
      style = 'normal',
      color = [34, 37, 45],
      lineHeight = 13,
      indent = 0,
      after = 2,
      url = null,
    } = options;
    const clean = sanitizeText(text);
    if (!clean) return;
    doc.setFont('helvetica', style);
    doc.setFontSize(size);
    doc.setTextColor(...color);
    const wrapped = doc.splitTextToSize(clean, maxWidth - indent);
    wrapped.forEach((line, idx) => {
      ensureSpace(lineHeight + 2);
      doc.text(line, marginX + indent, y);
      if (url && idx === 0) {
        const w = doc.getTextWidth(line);
        doc.link(marginX + indent, y - size, w, lineHeight, { url });
      }
      y += lineHeight;
    });
    y += after;
  };

  const writeSectionHeading = (title) => {
    ensureSpace(28);
    y += 6;
    doc.setFont('helvetica', 'bold');
    doc.setFontSize(10.5);
    doc.setTextColor(15, 23, 42);
    doc.text(sanitizeText(title).toUpperCase(), marginX, y);
    y += 4;
    doc.setDrawColor(148, 163, 184);
    doc.setLineWidth(0.75);
    doc.line(marginX, y, pageWidth - marginX, y);
    y += 12;
  };

  // Document Header
  doc.setFont('helvetica', 'bold');
  doc.setFontSize(19);
  doc.setTextColor(9, 10, 15);
  doc.text(sanitizeText(personal.name || 'Alfin Sebastian'), marginX, y);
  y += 17;

  writeWrapped(
    [personal.title || 'AI-Native Full-Stack Developer', personal.subtitle]
      .filter(Boolean)
      .join(' | '),
    { size: 10, style: 'bold', color: [55, 75, 10], lineHeight: 13, after: 3 }
  );

  const contactLine = [
    personal.location
      ? `${personal.location}${personal.pincode ? ` - ${personal.pincode}` : ''}`
      : null,
    personal.phone,
    personal.email,
  ]
    .filter(Boolean)
    .join(' | ');
  writeWrapped(contactLine, { size: 9, color: [55, 65, 81], lineHeight: 12, after: 2 });

  const linksLine = [personal.github, personal.linkedin, 'https://alfin-sebastian.vercel.app']
    .filter(Boolean)
    .join(' | ');
  writeWrapped(linksLine, { size: 8.8, color: [30, 64, 175], lineHeight: 12, after: 4 });

  // Horizontal strong divider under header
  doc.setDrawColor(9, 10, 15);
  doc.setLineWidth(1.2);
  doc.line(marginX, y, pageWidth - marginX, y);
  y += 10;

  // 1. Professional Summary
  if (personal.bio) {
    writeSectionHeading('Professional Summary');
    writeWrapped(personal.bio, { size: 9.5, lineHeight: 13.5, after: 4 });
  }

  // 2. Technical Skills
  if (skillCategories.length > 0) {
    writeSectionHeading('Technical Skills');
    skillCategories.forEach((cat) => {
      const names = (cat.skills || []).map((s) => s.name).filter(Boolean).join(', ');
      if (!names) return;
      writeWrapped(`${cat.name}: ${names}`, { size: 9.2, lineHeight: 13, after: 2 });
    });
  }

  // 3. Experience
  if (experience.length > 0) {
    writeSectionHeading('Experience');
    experience.forEach((exp) => {
      ensureSpace(36);
      writeWrapped(
        `${exp.role} - ${exp.company} (${exp.period || ''}${exp.status ? ` | ${exp.status}` : ''})`,
        { size: 9.8, style: 'bold', color: [9, 10, 15], lineHeight: 13, after: 1 }
      );
      if (exp.location) {
        writeWrapped(exp.location, { size: 8.8, color: [75, 85, 99], lineHeight: 11.5, after: 2 });
      }
      if (exp.description) {
        writeWrapped(`- ${exp.description}`, { size: 9.2, lineHeight: 13, indent: 8, after: 2 });
      }
      if (exp.technologies?.length) {
        writeWrapped(`Technologies: ${exp.technologies.join(', ')}`, {
          size: 8.8,
          style: 'italic',
          color: [55, 65, 81],
          lineHeight: 12,
          indent: 8,
          after: 4,
        });
      }
    });
  }

  // 4. Projects
  if (projects.length > 0) {
    writeSectionHeading('Projects');
    projects.forEach((proj) => {
      ensureSpace(48);
      writeWrapped(
        `${proj.title}${proj.type || proj.category ? ` | ${proj.type || proj.category}` : ''}`,
        { size: 10, style: 'bold', color: [9, 10, 15], lineHeight: 13.5, after: 1 }
      );
      if (proj.tagline) {
        writeWrapped(proj.tagline, { size: 9.1, style: 'italic', color: [55, 65, 81], lineHeight: 12.5, after: 2 });
      }
      if (proj.technologies?.length) {
        writeWrapped(`Tech Stack: ${proj.technologies.join(', ')}`, {
          size: 9,
          style: 'bold',
          color: [55, 75, 10],
          lineHeight: 12.5,
          after: 2,
        });
      }
      if (proj.schemaTables?.length) {
        writeWrapped(
          `Database Schema (${proj.schemaTables.length} 3NF Tables): ${proj.schemaTables.join(', ')}`,
          { size: 8.8, color: [55, 65, 81], lineHeight: 12, after: 2 }
        );
      }
      (proj.highlights || []).forEach((h) => {
        writeWrapped(`- ${h}`, { size: 9.1, lineHeight: 12.8, indent: 8, after: 1.5 });
      });
      if (proj.github) {
        writeWrapped(`GitHub: ${proj.github}`, {
          size: 8.8,
          color: [30, 64, 175],
          lineHeight: 12,
          indent: 8,
          after: 1,
          url: proj.github,
        });
      }
      if (proj.liveUrl) {
        writeWrapped(`Live: ${proj.liveUrl}`, {
          size: 8.8,
          color: [30, 64, 175],
          lineHeight: 12,
          indent: 8,
          after: 4,
          url: proj.liveUrl,
        });
      }
      y += 3;
    });
  }

  // 5. Education
  if (education.length > 0) {
    writeSectionHeading('Education');
    education.forEach((ed) => {
      ensureSpace(34);
      writeWrapped(`${ed.degree} (${ed.period || ''}${ed.status ? ` | ${ed.status}` : ''})`, {
        size: 9.6,
        style: 'bold',
        color: [9, 10, 15],
        lineHeight: 13,
        after: 1,
      });
      writeWrapped(
        `${ed.institution}${ed.university ? ` (${ed.university})` : ''}${
          ed.location ? ` - ${ed.location}` : ''
        }`,
        { size: 9.1, color: [55, 65, 81], lineHeight: 12.5, after: 1 }
      );
      if (ed.coursework?.length) {
        writeWrapped(`Relevant Coursework: ${ed.coursework.join(', ')}`, {
          size: 8.8,
          color: [75, 85, 99],
          lineHeight: 12,
          after: 4,
        });
      }
    });
  }

  // 6. Certifications
  if (certifications.length > 0) {
    writeSectionHeading('Certifications');
    certifications.forEach((c) => {
      ensureSpace(24);
      writeWrapped(
        `- ${c.title} | ${c.issuer} (${c.date || ''})${c.badge ? ` - ${c.badge}` : ''}`,
        { size: 9.1, lineHeight: 12.5, indent: 4, after: c.credentialUrl ? 0.5 : 2 }
      );
      if (c.credentialUrl) {
        writeWrapped(`Verification URL: ${c.credentialUrl}`, {
          size: 8.2,
          color: [30, 64, 175],
          lineHeight: 11.5,
          indent: 14,
          after: 2.5,
          url: c.credentialUrl,
        });
      }
    });
  }

  // 7. Hackathons & Workshops
  if (events.length > 0) {
    writeSectionHeading('Hackathons & Workshops');
    events.forEach((ev) => {
      ensureSpace(26);
      writeWrapped(
        `- ${ev.title} (${[ev.type, ev.tag].filter(Boolean).join(' | ')})`,
        { size: 9.2, style: 'bold', color: [9, 10, 15], lineHeight: 12.5, indent: 4, after: 1 }
      );
      if (ev.description) {
        writeWrapped(ev.description, { size: 8.9, lineHeight: 12, indent: 14, after: 3 });
      }
    });
  }

  // 8. Languages
  if (languages.length > 0) {
    writeSectionHeading('Languages');
    writeWrapped(
      languages.map((l) => `${l.name} (${l.proficiency || l.level})`).join(' | '),
      { size: 9.2, lineHeight: 13, after: 4 }
    );
  }

  const safeName = (personal.name || 'Alfin_Sebastian').replace(/[^a-zA-Z0-9]+/g, '_');
  doc.save(`${safeName}_ATS_Resume.pdf`);
}
