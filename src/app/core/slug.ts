// URL slug from a title: "Quick Changeover (SMED+)" -> "quick-changeover-smed".
// Shared by the course pages, the prerender list and the sitemap so they always agree.
export function slugify(text: string): string {
  return (text || '')
    .normalize('NFD').replace(/[̀-ͯ]/g, '')
    .toLowerCase()
    .replace(/&/g, ' ')
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-+|-+$/g, '');
}

/** Public path of a course. Courses have no slug column, so it comes from the title. */
export function coursePath(course: { id: string; title: string }): string {
  return '/academy/' + (slugify(course.title) || course.id);
}
