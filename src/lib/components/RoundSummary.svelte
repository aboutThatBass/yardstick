<script lang="ts">
    import type { Course, Round } from '#lib/types/golf.js';

    interface Props {
        course: Course;
        round: Round;
        onDone: () => void;
    }

    let { course, round, onDone }: Props = $props();

    let holes = $derived(
        round.holes.filter(hole => hole.completed)
    );

    let playedHoles = $derived(
        holes.filter(hole => hole.shots.length > 0)
    );

    let par = $derived(
        playedHoles.reduce((total, hole) => total + hole.par, 0)
    );

    let strokes = $derived(
        playedHoles.reduce((total, hole) => total + hole.shots.length, 0)
    );

    let score = $derived(strokes - par);

    let fairways = $derived(
        playedHoles.filter(hole => hole.par > 3)
    );

    let fairwayPercentage = $derived(
        fairways.length
            ? Math.round(
                fairways.filter(hole => hole.fairway === 'hit').length
                / fairways.length * 100
            )
            : null
    );

    let greens = $derived(playedHoles);

    let girPercentage = $derived(
        greens.length
            ? Math.round(
                greens.filter(hole => hole.gir === 'hit').length
                / greens.length * 100
            )
            : null
    );

    let putts = $derived(
        holes.reduce((sum, hole) =>
            sum + (hole.putts ??
                hole.shots.filter(shot => shot.type === 'putt').length),
            0
        )
    );

    let penalties = $derived(
        holes.reduce((sum, hole) =>
            sum + (hole.penalties ??
                hole.shots.filter(shot => shot.type === 'penalty').length),
            0
        )
    );

    let chips = $derived(
        holes.reduce((total, hole) => total + (hole.chips ?? 0), 0)
    );

    let sandShots = $derived(
        holes.reduce((total, hole) => total + (hole.sandShots ?? 0), 0)
    );

    let frontNine = $derived(
        round.holes.filter(hole => hole.holeNumber <= 9)
    );

    let backNine = $derived(
        round.holes.filter(hole => hole.holeNumber > 9)
    );

    function getTotals(nine: Round['holes']) {
        const played = nine.filter(
            hole => hole.completed && hole.shots.length > 0
        );

        return {
            par: played.reduce((sum, hole) => sum + hole.par, 0),
            strokes: played.reduce((sum, hole) => sum + hole.shots.length, 0),
            putts: played.reduce((sum, hole) =>
                sum + (hole.putts ??
                    hole.shots.filter(shot => shot.type === 'putt').length),
                0
            )
        };
    }

    function getScoreClass(hole: Round['holes'][number]): string {
        if (!hole.shots.length) return '';

        const relative = hole.shots.length - hole.par;

        if (relative <= -2) return 'eagle';
        if (relative === -1) return 'birdie';
        if (relative === 1) return 'bogey';
        if (relative >= 2) return 'double-bogey';

        return '';
    }

    let out = $derived(getTotals(frontNine));
    let inward = $derived(getTotals(backNine));
</script>

<section class="round-summary">   
    <div class="round-result">
        <span class="eyebrow">Round Complete</span>
        <h2>{course.name}</h2>

        <div class="final-score">
            <strong>{strokes}</strong>
            <span>{score > 0 ? `+${score}` : score === 0 ? 'E' : score}</span>
        </div>

        <span class="round-meta">
            {playedHoles.length} holes · Par {par}
        </span>
    </div>
    
    {#each [
        { holes: frontNine, totals: out, label: 'OUT' },
        { holes: backNine, totals: inward, label: 'IN' }
    ] as nine}
        {#if nine.holes.length}
            <div class="scorecard-container">
                <table class="scorecard">
                    <thead>
                        <tr>
                            <th>Hole</th>

                            {#each nine.holes as hole}
                                <th>{hole.holeNumber}</th>
                            {/each}

                            <th>{nine.label}</th>
                        </tr>
                    </thead>

                    <tbody>
                        <tr>
                            <th>Par</th>

                            {#each nine.holes as hole}
                                <td>{hole.par}</td>
                            {/each}

                            <td>{nine.totals.par}</td>
                        </tr>

                        <tr>
                            <th>Strokes</th>

                            {#each nine.holes as hole}
                                <td>
                                    {#if hole.completed && hole.shots.length}
                                        <span class="hole-score {getScoreClass(hole)}">
                                            {hole.shots.length}
                                        </span>
                                    {:else}
                                        –
                                    {/if}
                                </td>
                            {/each}

                            <td>{nine.totals.strokes}</td>
                        </tr>

                        <tr>
                            <th>Putts</th>

                            {#each nine.holes as hole}
                                <td>
                                    {#if hole.completed && hole.shots.length}
                                        {hole.putts ?? hole.shots.filter(s => s.type === 'putt').length}
                                    {:else}
                                        –
                                    {/if}
                                </td>
                            {/each}

                            <td>{nine.totals.putts}</td>
                        </tr>
                    </tbody>
                </table>
            </div>
        {/if}
    {/each}

    <h2 class="section-title">Round Statistics</h2>

    <div class="round-stats">
        <div class="stat">
            <strong>{fairwayPercentage ?? '—'}{fairwayPercentage !== null ? '%' : ''}</strong>
            <span>Fairways</span>
        </div>

        <div class="stat">
            <strong>{girPercentage ?? '—'}{girPercentage !== null ? '%' : ''}</strong>
            <span>GIR</span>
        </div>

        <div class="stat">
            <strong>{putts}</strong>
            <span>Putts</span>
        </div>

        <div class="stat">
            <strong>{chips}</strong>
            <span>Chips</span>
        </div>

        <div class="stat">
            <strong>{sandShots}</strong>
            <span>Sand Shots</span>
        </div>

        <div class="stat">
            <strong>{penalties}</strong>
            <span>Penalties</span>
        </div>
    </div>

    <button class="done" onclick={onDone}>Done</button>
</section>

<style>
    .round-summary {
        display: flex;
        flex-direction: column;
        gap: var(--space-lg);
        padding: 0 var(--space-sm);
    }

    .round-result {
        display: flex;
        flex-direction: column;
        align-items: center;
        gap: var(--space-xs);
        padding-block: var(--space-sm);
    }

    .round-result h2 {
        margin: 0;
        font-size: var(--text-lg);
        text-align: center;
    }

    .eyebrow {
        color: var(--color-text-secondary);
        font-size: var(--text-sm);
        text-transform: uppercase;
        letter-spacing: 0.12em;
    }

    .final-score {
        display: flex;
        align-items: baseline;
        gap: var(--space-md);
        font-variant-numeric: tabular-nums;
    }

    .final-score strong {
        font-size: 4rem;;
        line-height: 1;
        letter-spacing: -0.05em;
    }

    .final-score span {
        font-size: var(--text-xl);
        color: var(--color-text-secondary);
    }

    .round-meta {
        color: var(--color-text-secondary);
    }

    .scorecard-container {
        overflow-x: auto;
        background: var(--color-surface);
        border-radius: var(--radius-md);
    }

    .scorecard {
        width: 100%;
        border-collapse: collapse;
        font-size: var(--text-lg);
        font-variant-numeric: tabular-nums;
    }

    .scorecard th,
    .scorecard td {
        padding: var(--space-sm);
        text-align: center;
        white-space: nowrap;
    }

    .scorecard th {
        color: var(--color-text-secondary);
        font-weight: 500;
    }

    .scorecard tr:not(:last-child) {
        border-bottom: 1px solid #38383b;
    }

    .scorecard tr > :first-child {
        position: sticky;
        left: 0;
        background: var(--color-surface);
        text-align: left;
    }

    .scorecard tr > :last-child {
        font-weight: 700;
        border-left: 1px solid #38383b;
    }

    .hole-score {
        display: inline-grid;
        place-items: center;

        width: 1.75rem;
        aspect-ratio: 1;

        border: 3px solid transparent;
        font-weight: 600;
    }

    .hole-score.birdie {
        border: 1px solid currentColor;
        border-radius: 50%;
    }

    .hole-score.eagle {
        border: 3px double currentColor;
        border-radius: 50%;
    }

    .hole-score.bogey {
        border: 1px solid currentColor;
    }

    .hole-score.double-bogey {
        border: 3px double currentColor;
    }

    .section-title {
        margin: 0;
        font-size: var(--text-lg);
    }

    .round-stats {
        display: grid;
        grid-template-columns: repeat(3, minmax(0, 1fr));
        gap: var(--space-sm);
    }

    .stat {
        display: flex;
        flex-direction: column;
        align-items: center;
        gap: var(--space-xs);

        background: var(--color-surface);
        border-radius: var(--radius-md);
        padding: var(--space-md);
    }

    .stat strong {
        font-size: 2rem;
        font-weight: 650;
        font-variant-numeric: tabular-nums;
    }

    .stat span {
        color: var(--color-text-secondary);
        font-size: var(--text-sm);
    }

    .done {
        background: linear-gradient(180deg, #3478d6, #2059ad);
        min-height: 3.5rem;
    }
</style>