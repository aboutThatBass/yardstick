<script lang="ts">
    import type { Course } from '#lib/types/golf.js';

    interface Props {
        course: Course;
        onSelect: (course: Course) => void;
    }

    let { course, onSelect }: Props = $props();

    //assumes longest-first storage convention in dictionary
    let tee = $derived(Object.keys(course.courseRatings)[0]);

    let par = $derived(
        course.holes.reduce((total, hole) => total + hole.par, 0)
    );

    let yardage = $derived(
        course.holes.reduce(
            (total, hole) => total + hole.tees[tee].yardage, 0
        )
    );

    let rating = $derived(course.courseRatings[tee]);
    let slope = $derived(course.slopes[tee]);
</script>

<button class="course-card" onclick={() => onSelect(course)}>

    <span class="course-logo">
        {#if course.image}
            <img src={course.image} alt={course.name} />
        {:else}
            <span>Logo</span>
        {/if}
    </span>

    <span class="course-info">
        <strong>{course.name}</strong>
        <span>{course.location}</span>
    </span>

    <span class="course-stats">
        <span>
            <strong>{par}</strong>
            <small>Par</small>
        </span>

        <span>
            <strong>{yardage.toLocaleString()}</strong>
            <small>Yardage</small>
        </span>

        <span>
            <strong>{rating ?? '—'}</strong>
            <small>Rating</small>
        </span>

        <span>
            <strong>{slope ?? '—'}</strong>
            <small>Slope</small>
        </span>
    </span>
</button>

<style>
    .course-card {
        display: grid;
        grid-template-columns: auto minmax(0, 1fr);
        align-items: center;
        gap: var(--space-md);

        width: 100%;
        padding: var(--space-lg);

        background: var(--color-surface);
        border-radius: var(--radius-lg);
        text-align: left;
    }

    .course-logo {
        display: grid;
        place-items: center;

        width: 3.5rem;
        aspect-ratio: 1;

        background: rgb(255 255 255 / 8%);
        border-radius: var(--radius-sm);
        overflow: hidden;

        font-size: var(--text-sm);
        color: var(--color-text-secondary);
    }

    .course-logo img {
        width: 100%;
        height: 100%;
        object-fit: contain;
    }

    .course-info {
        display: flex;
        flex-direction: column;
        gap: var(--space-xs);
    }

    .course-info strong {
        font-size: var(--text-xl);
        font-weight: 650;
        letter-spacing: -0.02em;
    }

    .course-info > span {
        font-size: var(--text-sm);
        font-weight: 400;
        color: var(--color-text-secondary);
    }

    .course-stats {
        grid-column: 1 / -1;

        display: grid;
        grid-template-columns: repeat(4, minmax(0, 1fr));
        gap: var(--space-sm);

        padding-top: var(--space-md);
        border-top: 1px solid rgb(255 255 255 / 10%);
    }

    .course-stats > span {
        display: flex;
        flex-direction: column;
        gap: var(--space-xs);
    }

    .course-stats strong {
        font-size: var(--text-lg);
        font-weight: 600;
        font-variant-numeric: tabular-nums;
    }

    .course-stats small {
        font-size: var(--text-sm);
        font-weight: 400;
        color: var(--color-text-secondary);
    }
</style>