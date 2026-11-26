<script lang="ts">
    import type { Round } from '#lib/types/golf.js';
    import { roundHistory } from '#lib/state/round.svelte.js';
    import { getCourse } from '#lib/data/courses/index.js';

    interface Props {
        onSelect: (round: Round) => void;
        onBack: () => void;
    }

    let { onSelect, onBack }: Props = $props();
</script>

<section class="round-history">
    <h1>Round History</h1>

    {#each roundHistory as round (round.id)}
        {@const course = getCourse(round.courseId)}
        {@const holes = round.holes.filter(
            hole => hole.completed && hole.shots.length > 0
        )}
        {@const strokes = holes.reduce((sum, hole) => sum + hole.shots.length, 0)}
        {@const par = holes.reduce((sum, hole) => sum + hole.par, 0)}
        {@const score = strokes - par}

        <button class="history-card" onclick={() => onSelect(round)}>
            <h2>{course?.name ?? 'Unknown Course'}</h2>
            <p>{new Date(round.startedAt).toLocaleDateString()}</p>
            <p>{holes.length} holes | {round.selectedTee} tees</p>
            <p>{strokes} ({score > 0 ? `+${score}` : score === 0 ? 'E' : score})</p>
        </button>
    {:else}
        <p>No completed rounds yet.</p>
    {/each}

    <button onclick={onBack}>Back</button>
</section>