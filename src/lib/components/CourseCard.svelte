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
            <img src={course.image} alt="" />
        {:else}
            <span>Logo</span>
        {/if}
    </span>

    <span class="course-info">
        <strong>{course.name}</strong>
        <span>{course.location}</span>
    </span>

    <span class="course-stats">
        <span>Par: {par}</span>
        <span>Yardage: {yardage.toLocaleString()}</span>
        <span>Rating: {rating ?? '—'}</span>
        <span>Slope: {slope ?? '—'}</span>
    </span>

</button>