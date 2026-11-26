<script lang="ts">
    import CourseSelect from '#lib/components/CourseSelect.svelte';
    import RoundSetup from '#lib/components/RoundSetup.svelte';
    import PlayHole from '#lib/components/PlayHole.svelte'
    import HoleDetails from '#lib/components/HoleDetails.svelte';
    import RoundSummary from '#lib/components/RoundSummary.svelte';
    import RoundHistory from '#lib/components/RoundHistory.svelte';
    import {
        roundState,
        getCurrentHole,
        getCurrentResult,
        selectCourse,
        startRound,
        addShot,
        undoShot,
        updateHole,
        nextHole,
        closeRound,
        loadRounds,
        saveRounds,
        endRound,
        cancelRound
    } from '#lib/state/round.svelte.js';
    import type { Round } from '#lib/types/golf.js'
    import { getCourse } from '#lib/data/courses/index.js'
    import Header from '#lib/components/Header.svelte';
    import { onMount } from 'svelte';

    type Screen = 'course' | 'setup' | 'hole' | 'details' 
        | 'summary' | 'history' | 'history-summary';
    let currentHole = $derived(getCurrentHole());
    let currentResult = $derived(getCurrentResult());

    let screen = $state<Screen>('course');
    let loaded = $state(false);
   
    let roundInProgress = $derived(
        roundState.activeRound !== null &&
        !roundState.activeRound.completedAt
    );

    let selectedRound = $state<Round | null>(null);

    let historyCourse = $derived(
        selectedRound ? getCourse(selectedRound.courseId) : null
    );

    onMount(() => {
        loadRounds();

        if (roundState.activeRound) {
                screen = roundState.activeRound.completedAt
                    ? 'summary'
                    : 'hole';
        }

        loaded = true;
    });

    $effect(() => {
        if (loaded) {
            saveRounds();
        }
    });
</script>

<Header
    roundActive={roundInProgress}
    onEndRound={() => {
        if (confirm('Finish this round?')) {
            endRound();
            screen = roundState.activeRound ? 'summary' : 'course';
        }
    }}
    onCancelRound={() => {
        if (confirm('Discard this round?')) {
            cancelRound();
            screen = 'course';
        }
    }}
    onHistory={() => screen = 'history'}
/>

{#if screen === 'course'}
    <CourseSelect
        onSelect={(course) => {
            selectCourse(course);
            screen = 'setup';
        }}
    />

{:else if screen === 'setup' && roundState.selectedCourse}
    <RoundSetup
        course={roundState.selectedCourse}
        onStart={(tee, length) => {
            startRound(tee, length);
            screen = 'hole';
        }}
        onBack={() => screen = 'course'}
    />

{:else if screen === 'hole' && currentHole && currentResult}
    <PlayHole
        hole={currentHole}
        result={currentResult}
        onShot={addShot}
        onUndo={undoShot}
        onFinish={() => {
            if (currentResult?.shots.length === 0) {
                nextHole();
                screen = !roundState.activeRound
                    ? 'course'
                    : roundState.activeRound.completedAt
                        ? 'summary'
                        : 'hole';
            } else {
                screen = 'details';
            }
        }}
    />

{:else if screen === 'details' && currentResult}
    <HoleDetails
        result={currentResult}
        onUpdate={updateHole}
        onNext={() => {
            nextHole();
            screen = roundState.activeRound?.completedAt
                ? 'summary'
                : 'hole';
        }}
        onBack={() => screen = 'hole'}
    />

{:else if screen === 'summary' && roundState.activeRound && roundState.selectedCourse}
    <RoundSummary
        course={roundState.selectedCourse}
        round={roundState.activeRound}
        onDone={() => {
            closeRound();
            screen = 'course';
        }}
    />
{:else if screen === 'history'}
    <RoundHistory
        onSelect={(round) => {
            selectedRound = round;
            screen = 'history-summary';
        }}
        onBack={() => {
            screen = roundState.activeRound
                ? roundState.activeRound.completedAt
                    ? 'summary'
                    : 'hole'
                : 'course';
        }}
    />

{:else if screen === 'history-summary' && selectedRound && historyCourse}
    <RoundSummary
        course={historyCourse}
        round={selectedRound}
        onDone={() => {
            selectedRound = null;
            screen = 'history';
        }}
    />
{/if}