import React, { createContext, useContext, useState, useEffect, useCallback, useRef } from 'react';
import { portfolioData as defaultData } from '../data/portfolioData';
import {
  fetchPortfolioData,
  savePortfolioData,
  signInAdmin,
  logoutAdmin,
  subscribeToAuthState,
  changeAdminPassword,
  sendAdminPasswordReset
} from '../firebase';

const PortfolioContext = createContext(null);

function normalizeList(val) {
  if (Array.isArray(val)) return val.filter((item) => item !== null && item !== undefined);
  if (val && typeof val === 'object') {
    return Object.keys(val)
      .sort((a, b) => Number(a) - Number(b))
      .map((k) => val[k])
      .filter((item) => item !== null && item !== undefined);
  }
  return [];
}

function normalizeSkills(fbSkills, fallbackSkills) {
  if (!fbSkills) return { categories: [] };
  const cats = normalizeList(fbSkills.categories).map((cat) => ({
    ...cat,
    skills: normalizeList(cat.skills)
  }));
  return {
    ...fallbackSkills,
    ...fbSkills,
    categories: cats
  };
}

export function PortfolioProvider({ children }) {
  const [data, setData] = useState(defaultData);
  const dataRef = useRef(defaultData);
  const [loading, setLoading] = useState(true);
  const [saveStatus, setSaveStatus] = useState(null); // 'saving', 'saved', 'error'
  const [adminUser, setAdminUser] = useState(null);

  const isAdminLoggedIn = Boolean(adminUser);

  // Keep ref always up to date for sequential updates
  useEffect(() => {
    dataRef.current = data;
  }, [data]);

  // Listen to Firebase Authentication state
  useEffect(() => {
    const unsubscribe = subscribeToAuthState((user) => {
      setAdminUser(user || null);
    });
    return () => unsubscribe();
  }, []);

  // Load portfolio data from Firebase RTDB on mount
  useEffect(() => {
    async function loadData() {
      try {
        const firebaseData = await fetchPortfolioData();

        if (firebaseData) {
          // Firebase RTDB strips empty arrays ([]) on save, so if firebaseData exists,
          // omitted collection keys represent intentionally empty lists rather than missing defaults.
          const merged = {
            ...defaultData,
            ...firebaseData,
            personal: {
              ...defaultData.personal,
              ...(firebaseData.personal || {}),
              stats: firebaseData.personal?.stats !== undefined
                ? normalizeList(firebaseData.personal.stats)
                : defaultData.personal.stats
            },
            projects: normalizeList(firebaseData.projects),
            certifications: normalizeList(firebaseData.certifications),
            skills: normalizeSkills(firebaseData.skills, defaultData.skills),
            experience: normalizeList(firebaseData.experience),
            education: normalizeList(firebaseData.education),
            events: normalizeList(firebaseData.events),
            interests: normalizeList(firebaseData.interests),
            languages: normalizeList(firebaseData.languages)
          };
          dataRef.current = merged;
          setData(merged);
        }
      } catch (error) {
        console.error('Failed to load from Firebase, using defaults:', error);
      } finally {
        setLoading(false);
      }
    }

    loadData();
  }, []);

  // Persist updated data cleanly to state and Firebase
  const saveCustomData = useCallback(async (newData) => {
    dataRef.current = newData;
    setData(newData);
    setSaveStatus('saving');
    const result = await savePortfolioData(newData);
    setSaveStatus(result.ok ? 'saved' : 'error');
    setTimeout(() => setSaveStatus(null), 2500);
    return result.ok;
  }, []);

  const applyUpdate = useCallback((updater) => {
    const nextData = updater(dataRef.current);
    return saveCustomData(nextData);
  }, [saveCustomData]);

  // Firebase Email/Password Login handler
  const login = async (email, password) => {
    const res = await signInAdmin(email, password);
    if (res.success && res.user) {
      setAdminUser(res.user);
    }
    return res;
  };

  // Logout handler
  const logout = async () => {
    await logoutAdmin();
    setAdminUser(null);
  };

  // Update password for signed-in Firebase Admin user
  const updatePassword = async (newPass) => {
    return await changeAdminPassword(newPass);
  };

  // Send password reset email
  const resetPasswordEmail = async (email) => {
    return await sendAdminPasswordReset(email);
  };

  // Update personal information
  const updatePersonalInfo = (updatedFields) => {
    applyUpdate((prev) => ({
      ...prev,
      personal: {
        ...prev.personal,
        ...updatedFields
      }
    }));
  };

  // Update personal stats (Hero bento)
  const updateStats = (statsArray) => {
    applyUpdate((prev) => ({
      ...prev,
      personal: {
        ...prev.personal,
        stats: statsArray
      }
    }));
  };

  // Add new project
  const addProject = (project) => {
    const newProject = {
      id: project.title.toLowerCase().replace(/[^a-z0-9]/g, '-') + '-' + Date.now(),
      featured: false,
      ...project,
      highlights: project.highlights || [],
      technologies: project.technologies || []
    };
    applyUpdate((prev) => ({
      ...prev,
      projects: [newProject, ...(prev.projects || [])]
    }));
  };

  // Update existing project
  const updateProject = (projectId, updatedFields) => {
    applyUpdate((prev) => ({
      ...prev,
      projects: (prev.projects || []).map((p) => {
        if (p.id === projectId) {
          return {
            ...p,
            ...updatedFields,
            highlights: updatedFields.highlights || p.highlights || [],
            technologies: updatedFields.technologies || p.technologies || []
          };
        }
        return p;
      })
    }));
  };

  // Delete project
  const deleteProject = (projectId) => {
    applyUpdate((prev) => ({
      ...prev,
      projects: (prev.projects || []).filter((p) => p.id !== projectId)
    }));
  };

  // Add new certification
  const addCertification = (cert) => {
    const newCert = {
      id: cert.title.toLowerCase().replace(/[^a-z0-9]/g, '-') + '-' + Date.now(),
      badge: cert.badge || 'Verified Credential',
      icon: 'Award',
      color: 'from-cyan-500/20 via-blue-500/10 to-transparent',
      tags: cert.tags || [],
      credentialUrl: cert.credentialUrl || '',
      ...cert
    };
    applyUpdate((prev) => ({
      ...prev,
      certifications: [newCert, ...(prev.certifications || [])]
    }));
  };

  // Update existing certification
  const updateCertification = (certId, updatedFields) => {
    applyUpdate((prev) => ({
      ...prev,
      certifications: (prev.certifications || []).map((c) => {
        if (c.id === certId) {
          return {
            ...c,
            ...updatedFields,
            tags: updatedFields.tags || c.tags || [],
            credentialUrl: updatedFields.credentialUrl !== undefined ? updatedFields.credentialUrl : c.credentialUrl
          };
        }
        return c;
      })
    }));
  };

  // Delete certification
  const deleteCertification = (certId) => {
    applyUpdate((prev) => ({
      ...prev,
      certifications: (prev.certifications || []).filter((c) => c.id !== certId)
    }));
  };

  // Add skill to a category
  const addSkill = (categoryId, skill) => {
    applyUpdate((prev) => ({
      ...prev,
      skills: {
        ...prev.skills,
        categories: (prev.skills?.categories || []).map((cat) => {
          if (cat.id === categoryId) {
            return {
              ...cat,
              skills: [...(cat.skills || []), { ...skill, level: Number(skill.level) || 85 }]
            };
          }
          return cat;
        })
      }
    }));
  };

  // Delete skill from a category
  const deleteSkill = (categoryId, skillName) => {
    applyUpdate((prev) => ({
      ...prev,
      skills: {
        ...prev.skills,
        categories: (prev.skills?.categories || []).map((cat) => {
          if (cat.id === categoryId) {
            return {
              ...cat,
              skills: (cat.skills || []).filter((s) => s.name !== skillName)
            };
          }
          return cat;
        })
      }
    }));
  };

  // Add new interest / hobby
  const addInterest = (interest) => {
    const newInterest = {
      category: interest.category || 'New Interest',
      icon: interest.icon || 'Sparkles',
      description: interest.description || '',
      vibe: interest.vibe || 'Creative Focus'
    };
    applyUpdate((prev) => ({
      ...prev,
      interests: [...(prev.interests || []), newInterest]
    }));
  };

  // Update interest / hobby
  const updateInterest = (index, updatedFields) => {
    applyUpdate((prev) => ({
      ...prev,
      interests: (prev.interests || []).map((item, idx) =>
        idx === index ? { ...item, ...updatedFields } : item
      )
    }));
  };

  // Delete interest / hobby
  const deleteInterest = (index) => {
    applyUpdate((prev) => ({
      ...prev,
      interests: (prev.interests || []).filter((_, idx) => idx !== index)
    }));
  };

  // Timeline: Experience Handlers
  const addExperience = (exp) => {
    const newExp = {
      id: 'exp-' + Date.now(),
      role: exp.role || 'Software Developer',
      company: exp.company || 'Company',
      period: exp.period || '2026 – Present',
      status: exp.status || 'Active',
      location: exp.location || 'Kottayam, Kerala / Remote',
      description: exp.description || '',
      technologies: Array.isArray(exp.technologies)
        ? exp.technologies
        : (exp.technologies ? exp.technologies.split(',').map((s) => s.trim()).filter(Boolean) : [])
    };
    applyUpdate((prev) => ({
      ...prev,
      experience: [newExp, ...(prev.experience || [])]
    }));
  };

  const updateExperience = (index, updatedFields) => {
    applyUpdate((prev) => ({
      ...prev,
      experience: (prev.experience || []).map((item, idx) => {
        if (idx === index) {
          return {
            ...item,
            ...updatedFields,
            technologies: Array.isArray(updatedFields.technologies)
              ? updatedFields.technologies
              : (updatedFields.technologies
                  ? updatedFields.technologies.split(',').map((s) => s.trim()).filter(Boolean)
                  : item.technologies || [])
          };
        }
        return item;
      })
    }));
  };

  const deleteExperience = (index) => {
    applyUpdate((prev) => ({
      ...prev,
      experience: (prev.experience || []).filter((_, idx) => idx !== index)
    }));
  };

  // Timeline: Education Handlers
  const addEducation = (edu) => {
    const newEdu = {
      degree: edu.degree || 'Degree',
      institution: edu.institution || 'College / University',
      university: edu.university || '',
      period: edu.period || '2023 – 2026',
      status: edu.status || 'Completed',
      location: edu.location || 'Kerala, India',
      coursework: Array.isArray(edu.coursework)
        ? edu.coursework
        : (edu.coursework ? edu.coursework.split(',').map((s) => s.trim()).filter(Boolean) : [])
    };
    applyUpdate((prev) => ({
      ...prev,
      education: [newEdu, ...(prev.education || [])]
    }));
  };

  const updateEducation = (index, updatedFields) => {
    applyUpdate((prev) => ({
      ...prev,
      education: (prev.education || []).map((item, idx) => {
        if (idx === index) {
          return {
            ...item,
            ...updatedFields,
            coursework: Array.isArray(updatedFields.coursework)
              ? updatedFields.coursework
              : (updatedFields.coursework
                  ? updatedFields.coursework.split(',').map((s) => s.trim()).filter(Boolean)
                  : item.coursework || [])
          };
        }
        return item;
      })
    }));
  };

  const deleteEducation = (index) => {
    applyUpdate((prev) => ({
      ...prev,
      education: (prev.education || []).filter((_, idx) => idx !== index)
    }));
  };

  // Timeline: Events & Hackathons Handlers
  const addEvent = (event) => {
    const newEvent = {
      title: event.title || 'Hackathon / Event',
      type: event.type || 'State-Level Hackathon',
      description: event.description || '',
      tag: event.tag || 'Participant'
    };
    applyUpdate((prev) => ({
      ...prev,
      events: [...(prev.events || []), newEvent]
    }));
  };

  const updateEvent = (index, updatedFields) => {
    applyUpdate((prev) => ({
      ...prev,
      events: (prev.events || []).map((item, idx) =>
        idx === index ? { ...item, ...updatedFields } : item
      )
    }));
  };

  const deleteEvent = (index) => {
    applyUpdate((prev) => ({
      ...prev,
      events: (prev.events || []).filter((_, idx) => idx !== index)
    }));
  };

  // Timeline: Languages Handlers
  const addLanguage = (lang) => {
    applyUpdate((prev) => ({
      ...prev,
      languages: [...(prev.languages || []), lang]
    }));
  };

  const updateLanguage = (index, updatedFields) => {
    applyUpdate((prev) => ({
      ...prev,
      languages: (prev.languages || []).map((item, idx) =>
        idx === index ? { ...item, ...updatedFields } : item
      )
    }));
  };

  const deleteLanguage = (index) => {
    applyUpdate((prev) => ({
      ...prev,
      languages: (prev.languages || []).filter((_, idx) => idx !== index)
    }));
  };

  // Reset to original defaults (only triggered manually by admin)
  const resetToDefaults = () => {
    saveCustomData(defaultData);
  };

  return (
    <PortfolioContext.Provider
      value={{
        data,
        loading,
        saveStatus,
        isAdminLoggedIn,
        adminUser,
        login,
        logout,
        updatePassword,
        resetPasswordEmail,
        updatePersonalInfo,
        updateStats,
        addProject,
        updateProject,
        deleteProject,
        addCertification,
        updateCertification,
        deleteCertification,
        addSkill,
        deleteSkill,
        addInterest,
        updateInterest,
        deleteInterest,
        addExperience,
        updateExperience,
        deleteExperience,
        addEducation,
        updateEducation,
        deleteEducation,
        addEvent,
        updateEvent,
        deleteEvent,
        addLanguage,
        updateLanguage,
        deleteLanguage,
        resetToDefaults
      }}
    >
      {children}
    </PortfolioContext.Provider>
  );
}

export function usePortfolio() {
  const context = useContext(PortfolioContext);
  if (!context) {
    throw new Error('usePortfolio must be used within a PortfolioProvider');
  }
  return context;
}
