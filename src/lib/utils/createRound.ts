import type {
    Course,
    Round,
    RoundLength,
    HoleResult
} from '#lib/types/golf.js';

export function createRound(
    course: Course,
    tee: string,
    length: RoundLength
): Round {

    const selectedHoles =
        length === 'front'
            ? course.holes.slice(0, 9)
            : length === 'back'
                ? course.holes.slice(9, 18)
                : course.holes;

    const holes: HoleResult[] = selectedHoles.map(hole => ({
        holeNumber: hole.number,
        par: hole.par,
        yardage: hole.tees[tee].yardage,
        shots: [],
        chips: null,
        sandShots: null,
        putts: null,
        penalties: null,
        fairway: null,
        gir: null,
        completed: false
    }));

    return {
        id: crypto.randomUUID(),
        courseId: course.id,
        selectedTee: tee,
        startedAt: new Date().toISOString(),
        completedAt: null,
        currentHole: holes[0].holeNumber,
        holes
    };
}