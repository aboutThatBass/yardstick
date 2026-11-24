import type { Course } from '#lib/types/golf.js';
import northernHills from './northern-hills.json';
import missionDelLago from './mission-del-lago.json';

export const courses: Course[] = [
    northernHills,
    missionDelLago
];

export function getCourse(id: string): Course | undefined {
    return courses.find(course => course.id === id);
}
