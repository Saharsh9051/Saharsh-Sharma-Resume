import test from 'node:test';
import assert from 'node:assert/strict';
import {
  CHAPTERS,
  CERTIFICATIONS,
  EDUCATION,
  PROFILE,
  PROJECTS,
  SKILL_GROUPS,
  WORK_EXPERIENCE,
} from '../data/resumeData';
import {
  countUniqueSkills,
  filterSkillGroups,
  getJourneyVisibility,
  resolveActiveChapterId,
} from './resumeHelpers';

test('filterSkillGroups returns all groups when discipline is all and query is empty', () => {
  const result = filterSkillGroups(SKILL_GROUPS, 'all', '');
  assert.equal(result.length, SKILL_GROUPS.length);
});

test('filterSkillGroups isolates creative & media groups accurately', () => {
  const result = filterSkillGroups(SKILL_GROUPS, 'creative', '');
  assert.equal(result.length, 3);
  assert.deepEqual(
    result.map((g) => g.id),
    ['video-production', 'design-ai-creatives', 'social-media']
  );
});

test('filterSkillGroups searches case-insensitively across nested skill names', () => {
  const result = filterSkillGroups(SKILL_GROUPS, 'all', 'gemini');
  assert.equal(result.length, 1);
  assert.equal(result[0].id, 'ai-llm');
  assert.ok(result[0].skills.includes('Google Gemini API'));
});

test('filterSkillGroups returns empty array when no skill matches query', () => {
  const result = filterSkillGroups(SKILL_GROUPS, 'cloud', 'nonexistent-tech-xyz');
  assert.equal(result.length, 0);
});

test('countUniqueSkills deduplicates shared skills like Firebase across groups', () => {
  const totalRaw = SKILL_GROUPS.reduce((sum, g) => sum + g.skills.length, 0);
  const uniqueCount = countUniqueSkills(SKILL_GROUPS);
  assert.ok(uniqueCount < totalRaw, 'Firebase appears in both Full-Stack and Databases');
  assert.ok(uniqueCount > 40);
});

test('resolveActiveChapterId picks the latest chapter above the scroll probe line', () => {
  const positions = [
    { id: 'opening', top: 0 },
    { id: 'story', top: 900 },
    { id: 'journey', top: 1800 },
    { id: 'craft', top: 3000 },
    { id: 'showcase', top: 4100 },
    { id: 'contact', top: 5300 },
  ];

  assert.equal(resolveActiveChapterId(CHAPTERS, positions, 0, 220), 'opening');
  assert.equal(resolveActiveChapterId(CHAPTERS, positions, 750, 220), 'story');
  assert.equal(resolveActiveChapterId(CHAPTERS, positions, 2850, 220), 'craft');
  assert.equal(resolveActiveChapterId(CHAPTERS, positions, 5200, 220), 'contact');
});

test('getJourneyVisibility maps filter modes cleanly', () => {
  assert.deepEqual(getJourneyVisibility('all'), {
    showExperience: true,
    showEducation: true,
  });
  assert.deepEqual(getJourneyVisibility('experience'), {
    showExperience: true,
    showEducation: false,
  });
  assert.deepEqual(getJourneyVisibility('education'), {
    showExperience: false,
    showEducation: true,
  });
});

test('resume dataset integrity preserves latest primary resume and merged supplementary highlights', () => {
  assert.equal(PROFILE.name, 'Saharsh Sharma');
  assert.equal(PROFILE.email, 'mithuhno3@gmail.com');
  assert.equal(PROFILE.phone, '+91-9051589751');
  assert.equal(
    PROFILE.resumePdfPath,
    '/assets/aistudio/Saharsh_Sharma_ISV_-_Updated_Resume_f4abb646.pdf'
  );
  assert.equal(WORK_EXPERIENCE.streams.length, 7);
  assert.equal(EDUCATION.length, 3);
  assert.equal(CERTIFICATIONS.length, 3);
  assert.equal(SKILL_GROUPS.length, 10);
  assert.equal(PROJECTS.length, 5);
  assert.ok(PROJECTS.some((p) => p.id === 'password-manager'));
  assert.ok(PROJECTS.some((p) => p.id === 'helmet-iot'));
  assert.equal(filterSkillGroups(SKILL_GROUPS, 'engineering', 'esp32').length, 1);
});
