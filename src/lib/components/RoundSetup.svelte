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

    <button onclick={onBack}>Back</button>

    <h1>{course.name}</h1>
    <p>{course.location}</p>

    <div class="round-preview">
        <span>Par: {par}</span>
        <span>Yardage: {getYardage(selectedTee).toLocaleString()}</span>

        {#if roundLength === 'all'}
            <span>Rating: {rating ?? '—'}</span>
            <span>Slope: {slope ?? '—'}</span>
        {/if}
    </div>

    <label for="tee">Select Tee</label>

    <select id="tee" bind:value={selectedTee}>
        {#each tees as tee}
            <option value={tee}>{tee}</option>
        {/each}
    </select>

    <fieldset>
        <legend>Holes to Play</legend>

        <label>
            <input type="radio" bind:group={roundLength} value="all" />
            {course.holes.length} Holes
        </label>

        {#if course.holes.length === 18}
            <label>
                <input type="radio" bind:group={roundLength} value="front" />
                Front 9
            </label>

            <label>
                <input type="radio" bind:group={roundLength} value="back" />
                Back 9
            </label>
        {/if}
    </fieldset>

    <button onclick={() => onStart(selectedTee, roundLength)}>
        Start Round
    </button>

</section>