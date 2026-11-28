<script lang="ts">
    import type { Course, RoundLength } from '#lib/types/golf.js';

    interface Props {
        course: Course;
        onStart: (tee: string, length: RoundLength) => void;
        onBack: () => void;
    }

    let { course, onStart, onBack }: Props = $props();

    let selectedTee = $state(
        Object.keys(course.courseRatings)[
            Math.floor(Object.keys(course.courseRatings).length / 2)
        ]
    );

    let roundLength = $state<RoundLength>('all');

    let tees = $derived(Object.keys(course.courseRatings));

    let selectedHoles = $derived(
        roundLength === 'front'
            ? course.holes.slice(0, 9)
            : roundLength === 'back'
                ? course.holes.slice(9, 18)
                : course.holes
    );

    function getYardage(tee: string) {
        return selectedHoles.reduce(
            (total, hole) => total + hole.tees[tee].yardage, 0
        );
    }

    let par = $derived(
        selectedHoles.reduce((total, hole) => total + hole.par, 0)
    );
    
    let rating = $derived(course.courseRatings[selectedTee]);
    let slope = $derived(course.slopes[selectedTee]);
</script>

<section class="round-setup">

    <button class="back" onclick={onBack}>
        ‹ Back
    </button>

    <div class="course-heading">
        <h1>{course.name}</h1>
        <p>{course.location}</p>
    </div>

    <div class="round-preview">
        <div>
            <small>Yardage</small>
            <strong>{getYardage(selectedTee).toLocaleString()}</strong>
        </div>

        <div>
            <small>Par</small>
            <strong>{par}</strong>
        </div>

        {#if roundLength === 'all'}
            <div>
                <small>Rating</small>
                <strong>{rating ?? '—'}</strong>
            </div>

            <div>
                <small>Slope</small>
                <strong>{slope ?? '—'}</strong>
            </div>
        {/if}
    </div>

    <fieldset>
        <legend>Select Tee</legend>

        <div class="segmented">
            {#each tees as tee}
                <label>
                    <input
                        type="radio"
                        bind:group={selectedTee}
                        value={tee}
                    />
                    <span>{tee}</span>
                </label>
            {/each}
        </div>
    </fieldset>

    <fieldset>
        <legend>Holes to Play</legend>

        <div class="segmented">
            <label>
                <input type="radio"
                    bind:group={roundLength} value="all" />
                <span>{course.holes.length} Holes</span>
            </label>

            {#if course.holes.length === 18}
                <label>
                    <input type="radio"
                        bind:group={roundLength} value="front" />
                    <span>Front 9</span>
                </label>

                <label>
                    <input type="radio"
                        bind:group={roundLength} value="back" />
                    <span>Back 9</span>
                </label>
            {/if}
        </div>
    </fieldset>

    <button class="primary"
        onclick={() => onStart(selectedTee, roundLength)}>
        Start Round
    </button>

</section>

<style>
    .round-setup {
        display: flex;
        flex-direction: column;
        gap: var(--space-xl);
        padding: var(--space-lg);
    }

    .back {
        align-self: flex-start;
        background: transparent;
        box-shadow: none;
        padding-inline: 0;
        font-size: var(--text-base);
    }

    h1 {
        margin: 0;
        font-size: var(--text-xl);
        letter-spacing: -0.03em;
    }

    p {
        margin: var(--space-xs) 0 0;
        color: var(--color-text-secondary);
    }

    .round-preview {
        display: grid;
        grid-template-columns: repeat(2, minmax(0, 1fr));
        gap: var(--space-lg);

        padding: var(--space-lg);
        background: var(--color-surface);
        border-radius: var(--radius-lg);
    }

    .round-preview > div {
        display: flex;
        flex-direction: column;
        gap: var(--space-xs);
    }

    .round-preview small {
        color: var(--color-text-secondary);
        font-size: var(--text-sm);
    }

    .round-preview strong {
        font-size: var(--text-xl);
        font-variant-numeric: tabular-nums;
        font-weight: 650;
    }

    .round-preview > div:nth-child(-n+2) strong {
        font-size: clamp(2rem, 6vw, 3rem);
        letter-spacing: -0.04em;
    }

    fieldset {
        min-width: 0;
        margin: 0;
        padding: 0;
        border: none;
    }

    legend {
        margin-bottom: var(--space-sm);
        font-weight: 600;
    }

    .primary {
        width: 100%;
    }
</style>