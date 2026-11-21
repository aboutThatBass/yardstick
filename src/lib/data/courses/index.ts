import type { Course } from '#lib/types/golf.js';
import northernHills from './northern-hills.json';

export const courses: Course[] = [
    northernHills
];

export function getCourse(id: string): Course | undefined {
    return courses.find(course => course.id === id);
}
