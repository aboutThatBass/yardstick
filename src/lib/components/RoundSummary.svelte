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
        holes.filter(hole => hole.holeNumber <= 9)
    );

    let backNine = $derived(
        holes.filter(hole => hole.holeNumber > 9)
    );

    function getTotals(nine: Round['holes']) {
        const played = nine.filter(hole => hole.shots.length > 0);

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

    let out = $derived(getTotals(frontNine));
    let inward = $derived(getTotals(backNine));
</script>

<table class="scorecard">
    <thead>
        <tr>
            <th>Hole</th>

            {#each frontNine as hole}
                <th>{hole.holeNumber}</th>
            {/each}
            {#if frontNine.length}
                <th>OUT</th>
            {/if}

            {#each backNine as hole}
                <th>{hole.holeNumber}</th>
            {/each}
            {#if backNine.length}
                <th>IN</th>
            {/if}

            <th>TOT</th>
        </tr>
    </thead>

    <tbody>
        <tr>
            <th>Par</th>

            {#each frontNine as hole}
                <td>{hole.par}</td>
            {/each}
            {#if frontNine.length}
                <td>{out.par}</td>
            {/if}

            {#each backNine as hole}
                <td>{hole.par}</td>
            {/each}
            {#if backNine.length}
                <td>{inward.par}</td>
            {/if}

            <td>{par}</td>
        </tr>

        <tr>
            <th>Strokes</th>

            {#each frontNine as hole}
                <td>{hole.shots.length || '-'}</td>
            {/each}
            {#if frontNine.length}
                <td>{out.strokes}</td>
            {/if}

            {#each backNine as hole}
                <td>{hole.shots.length || '-'}</td>
            {/each}
            {#if backNine.length}
                <td>{inward.strokes}</td>
            {/if}

            <td>{strokes}</td>
        </tr>

        <tr>
            <th>Putts</th>

            {#each frontNine as hole}
                <td>
                    {hole.shots.length
                        ? (hole.putts ?? hole.shots.filter(s => s.type === 'putt').length)
                        : '–'}
                </td>
            {/each}
            {#if frontNine.length}
                <td>{out.putts}</td>
            {/if}

            {#each backNine as hole}
                <td>
                    {hole.shots.length
                        ? (hole.putts ?? hole.shots.filter(s => s.type === 'putt').length)
                        : '–'}
                </td>
            {/each}
            {#if backNine.length}
                <td>{inward.putts}</td>
            {/if}

            <td>{putts}</td>
        </tr>
    </tbody>
</table>

<p>Score: {score > 0 ? `+${score}` : score === 0 ? 'E' : score}</p>

<div class="round-stats">
    <p>Fairways: {fairwayPercentage ?? '—'}{fairwayPercentage !== null ? '%' : ''}</p>
    <p>GIR: {girPercentage ?? '—'}{girPercentage !== null ? '%' : ''}</p>
    <p>Putts: {putts}</p>
    <p>Chips: {chips}</p>
    <p>Sand Shots: {sandShots}</p>
    <p>Penalties: {penalties}</p>
</div>

<button onclick={onDone}>Done</button>