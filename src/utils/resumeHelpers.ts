import type { ChapterMeta, SkillDiscipline, SkillGroup } from '../data/resumeData';

export type SkillFilter = 'all' | SkillDiscipline;
export type JourneyFilter = 'all' | 'experience' | 'education';

export interface SectionPosition {
  id: string;
  top: number;
}

/**
 * Filters skill groups by discipline lens and optional free-text search query.
 * When a query is present, groups match if their title, summary, or any individual skill matches,
 * and individual skills within a matched group are narrowed if specific skills match.
 */
export function filterSkillGroups(
  groups: SkillGroup[],
  discipline: SkillFilter,
  rawQuery: string
): SkillGroup[] {
  const query = rawQuery.trim().toLowerCase();

  return groups
    .filter((group) => discipline === 'all' || group.discipline === discipline)
    .reduce<SkillGroup[]>((acc, group) => {
      if (!query) {
        acc.push(group);
        return acc;
      }

      const titleOrSummaryMatches =
        group.title.toLowerCase().includes(query) ||
        group.summary.toLowerCase().includes(query) ||
        group.disciplineLabel.toLowerCase().includes(query);

      const matchingSkills = group.skills.filter((skill) =>
        skill.toLowerCase().includes(query)
      );

      if (matchingSkills.length > 0) {
        acc.push({
          ...group,
          skills: titleOrSummaryMatches ? group.skills : matchingSkills,
        });
      } else if (titleOrSummaryMatches) {
        acc.push(group);
      }

      return acc;
    }, []);
}

/**
 * Counts unique skills across a list of skill groups.
 */
export function countUniqueSkills(groups: SkillGroup[]): number {
  const seen = new Set<string>();
  for (const group of groups) {
    for (const skill of group.skills) {
      seen.add(skill.trim().toLowerCase());
    }
  }
  return seen.size;
}

/**
 * Determines which chapter is currently active given viewport scrollY,
 * section top positions, and an activation threshold offset.
 */
export function resolveActiveChapterId(
  chapters: ChapterMeta[],
  sectionPositions: SectionPosition[],
  scrollY: number,
  viewportOffset = 220
): string {
  if (chapters.length === 0) {
    return '';
  }

  const positionMap = new Map(sectionPositions.map((item) => [item.id, item.top]));
  const probeY = scrollY + viewportOffset;
  let activeId = chapters[0].id;

  for (const chapter of chapters) {
    const top = positionMap.get(chapter.id);
    if (typeof top === 'number' && top <= probeY) {
      activeId = chapter.id;
    }
  }

  return activeId;
}

/**
 * Determines which panels are visible in The Journey chapter based on filter selection.
 */
export function getJourneyVisibility(filter: JourneyFilter): {
  showExperience: boolean;
  showEducation: boolean;
} {
  return {
    showExperience: filter === 'all' || filter === 'experience',
    showEducation: filter === 'all' || filter === 'education',
  };
}
