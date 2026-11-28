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
            <div class="round-info">
                <h2>{course?.name ?? 'Unknown Course'}</h2>
                <p>{new Date(round.startedAt).toLocaleDateString()}</p>
                <p>{holes.length} holes · {round.selectedTee} tees</p>
            </div>

            <div class="round-score">
                <strong>{strokes}</strong>
                <span>{score > 0 ? `+${score}` : score === 0 ? 'E' : score}</span>
            </div>

            <span class="chevron" aria-hidden="true">›</span>
        </button>
    {:else}
        <p class="empty-state">No completed rounds yet.</p>
    {/each}

    <button onclick={onBack}>Back</button>
</section>

<style>
    .round-history {
    display: flex;
    flex-direction: column;
    gap: var(--space-md);
    padding: var(--space-lg);
}

h1 {
    margin: 0;
    font-size: var(--text-xl);
}

.history-card {
    display: grid;
    grid-template-columns: minmax(0, 1fr) auto auto;
    align-items: center;
    gap: var(--space-md);

    width: 100%;
    padding: var(--space-lg);
    text-align: left;
    background: var(--color-surface);
    border-radius: var(--radius-md);
}

.round-info {
    display: flex;
    flex-direction: column;
    gap: var(--space-xs);
}

.round-info h2 {
    margin: 0;
    font-size: var(--text-xl);
    font-weight: 600;
}

.round-info p {
    margin: 0;
    font-size: var(--text-md);
    font-weight: 400;
    color: var(--color-text-secondary);
}

.round-info p:last-child {
    text-transform: capitalize;
}

.round-score {
    display: flex;
    flex-direction: column;
    align-items: center;
    font-variant-numeric: tabular-nums;
}

.round-score strong {
    font-size: 2rem;
    font-weight: 650;
    line-height: 1;
}

.round-score span {
    font-size: var(--text-base);
    color: var(--color-text-secondary);
}

.chevron {
    font-size: 2rem;
    font-weight: 400;
    color: var(--color-text-secondary);
}

.empty-state {
    padding-block: var(--space-2xl);
    text-align: center;
    color: var(--color-text-secondary);
    font-size: var(--text-base);
}
</style>