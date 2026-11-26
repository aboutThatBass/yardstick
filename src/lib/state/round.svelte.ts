import {createRound} from '#lib/utils/createRound.js'
import { getCourse } from '#lib/data/courses/index.js'
import type { 
    Course,
    RoundLength,
    Round, 
    ShotType, 
    HoleResult 
} from '#lib/types/golf.js';

export const roundState = $state<{
    activeRound: Round | null;
    selectedCourse: Course | null;
}>({
    activeRound: null,
    selectedCourse: null,
});

//static course data
let currentHole = $derived(
    roundState.selectedCourse?.holes.find(
        hole => hole.number === roundState.activeRound?.currentHole
    )
);

export function getCurrentHole() {
    return currentHole;
}

//player's performance
let currentResult = $derived(
    roundState.activeRound?.holes.find(
        hole => hole.holeNumber === roundState.activeRound?.currentHole
    )
);

export function getCurrentResult() {
    return currentResult;
}

export function addShot(type: ShotType) {
    if (!currentResult) return;

    currentResult.shots.push({
        id: crypto.randomUUID(),
        type,
        timestamp: new Date().toISOString()
    });
}

export function undoShot() {
    currentResult?.shots.pop();
}

export function updateHole(changes: Partial<HoleResult>) {
    if (!currentResult) return;

    Object.assign(currentResult, changes);
}


//Course selection and hole management
export function selectCourse(course: Course) {
    roundState.selectedCourse = course;
}

export function startRound(tee: string, length: RoundLength) {
    if (!roundState.selectedCourse) return;

    roundState.activeRound = createRound(
        roundState.selectedCourse, tee, length);

    console.log(roundState.activeRound);
}

export function nextHole() {
    if (!roundState.activeRound || !currentResult) return;

    currentResult.completed = true;

    const currentIndex = roundState.activeRound.holes.findIndex(
        hole => hole.holeNumber === roundState.activeRound?.currentHole
    );

    const next = roundState.activeRound.holes[currentIndex + 1];

    if (next) {
        roundState.activeRound.currentHole = next.holeNumber;
    } else {
        endRound();
    }
}

export function closeRound() {
    roundState.activeRound = null;
    roundState.selectedCourse = null;
}


export function cancelRound() {
    closeRound();
}

export function endRound() {
    if (!roundState.activeRound) return;
    if (roundState.activeRound.completedAt) return;

    if (!roundState.activeRound.holes.some(
        hole => hole.completed && hole.shots.length > 0
    )) {
        cancelRound();
        return;
    }


    roundState.activeRound.completedAt = new Date().toISOString();

    roundHistory.push($state.snapshot(roundState.activeRound));
}

//round history and local storage methods
export const roundHistory = $state<Round[]>([]);

export function saveRounds() {
    localStorage.setItem(
        'yardstick-active-round',
        JSON.stringify(roundState.activeRound)
    );

    localStorage.setItem(
        'yardstick-round-history',
        JSON.stringify(roundHistory)
    );
}

export function loadRounds() {
    const active = localStorage.getItem('yardstick-active-round');
    const history = localStorage.getItem('yardstick-round-history');

    if (active) {
        roundState.activeRound = JSON.parse(active);

        if (roundState.activeRound) {
            roundState.selectedCourse =
                getCourse(roundState.activeRound.courseId) ?? null;
        }
    }

    if (history) {
        roundHistory.splice(0, roundHistory.length, ...JSON.parse(history));
    }
}

