/**
 * Core Data Models
 *
 * Course data describes where golf is played.
 * Round data describes what happened during play.
 */

// ---------- COURSE DATA ----------

export interface Hole {
    number: number;
    par: number;
    tees: Record<string, {
        yardage: number;
        strokeIndex: number | null;
    }>;
    image?: string;
}

export interface Course {
    id: string;
    name: string;
    location: string;
    image?: string;
    courseRatings: Record<string, number | null>; //this is the official difficulty rating NOT user reviews
    slopes: Record<string, number | null>;
    holes: Hole[];
}

// ---------- SHOT TRACKING ----------

export type ShotType = 'stroke' | 'putt' | 'penalty' | 'chip' | 'sand';

export interface Shot {
    id: string;
    type: ShotType;
    timestamp: string;

    //variables for future tracking features
    clubId?: string;
    lat?: number;
    long?: number;
    distance?: number;
}

// ---------- HOLE RESULTS ----------
export type FairwayResult =
    | 'hit'
    | 'left'
    | 'right'
    | 'short'
    | 'long'
    | null;

export type GirResult =
    | 'hit'
    | 'left'
    | 'right'
    | 'short'
    | 'long'
    | null;

export interface HoleResult {
    holeNumber: number;

    // Snapshot of course data at round creation
    par: number;
    yardage: number;

    shots: Shot[];

    // Optional post-hole statistics
    chips: number | null;
    sandShots: number | null;
    putts: number | null;
    penalties: number | null;
    fairway: FairwayResult;
    gir: GirResult;

    completed: boolean;
}

// ---------- ROUND DATA ----------

export interface Round {
    id: string;
    courseId: string;
    selectedTee: string;

    startedAt: string;
    completedAt: string | null;

    currentHole: number;
    holes: HoleResult[];
}

export type RoundLength = 'all' | 'front' | 'back';