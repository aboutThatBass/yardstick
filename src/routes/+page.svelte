<script lang="ts">
    import CourseSelect from '#lib/components/CourseSelect.svelte';
    import RoundSetup from '#lib/components/RoundSetup.svelte';
    import PlayHole from '#lib/components/PlayHole.svelte'
    import HoleDetails from '#lib/components/HoleDetails.svelte';
    import RoundSummary from '#lib/components/RoundSummary.svelte';
    import {createRound} from '#lib/utils/createRound.ts'
    import type { Course, RoundLength, Round, ShotType, HoleResult }from '#lib/types/golf.js';

    type Screen = 'course' | 'setup' | 'hole' | 'details' | 'summary';

    let screen = $state<Screen>('course');
    let selectedCourse = $state<Course | null>(null);
    let activeRound = $state<Round | null>(null);

    //static course data
    let currentHole = $derived(
        selectedCourse?.holes.find(
            hole => hole.number === activeRound?.currentHole
        )
    );

    //player's performance
    let currentResult = $derived(
        activeRound?.holes.find(
            hole => hole.holeNumber === activeRound?.currentHole
        )
    );

    function selectCourse(course: Course) {
        selectedCourse = course;
        screen = 'setup';
    }

    function startRound(tee: string, length: RoundLength) {
        if (!selectedCourse) return;

        activeRound = createRound(selectedCourse, tee, length);
        screen = 'hole';

        console.log(activeRound);
    }

    function addShot(type: ShotType) {
        if (!currentResult) return;

        currentResult.shots.push({
            id: crypto.randomUUID(),
            type,
            timestamp: new Date().toISOString()
        });
    }

    function undoShot() {
        currentResult?.shots.pop();
    }

    function finishHole() {
        screen = 'details';
    }

    function updateHole(changes: Partial<HoleResult>) {
        if (!currentResult) return;

        Object.assign(currentResult, changes);
    }

    function nextHole() {
        if (!activeRound || !currentResult) return;

        currentResult.completed = true;

        const currentIndex = activeRound.holes.findIndex(
            hole => hole.holeNumber === activeRound?.currentHole
        );

        const next = activeRound.holes[currentIndex + 1];

        if (next) {
            activeRound.currentHole = next.holeNumber;
            screen = 'hole';
        } else {
            activeRound.completedAt = new Date().toISOString();
            screen = 'summary';
        }
    }

    function closeRound() {
        activeRound = null;
        selectedCourse = null;
        screen = 'course';
    }
</script>

{#if screen === 'course'}
    <CourseSelect onSelect={selectCourse} />

{:else if screen === 'setup' && selectedCourse}
    <RoundSetup
        course={selectedCourse}
        onStart={startRound}
        onBack={() => screen = 'course'}
    />
{:else if screen === 'hole' && currentHole && currentResult}
    <PlayHole
        hole={currentHole}
        result={currentResult}
        onShot={addShot}
        onUndo={undoShot}
        onFinish={finishHole}
    />
{:else if screen === 'details' && currentResult}
    <HoleDetails
        result={currentResult}
        onUpdate={updateHole}
        onNext={nextHole}
        onBack={() => screen = 'hole'}
    />
{:else if screen === 'summary' && activeRound && selectedCourse}
    <RoundSummary
        course={selectedCourse}
        round={activeRound}
        onDone={closeRound}
    />
{/if}