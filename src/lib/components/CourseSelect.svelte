<script lang="ts">
    import { courses } from '#lib/data/courses/index.js';
    import type { Course } from '#lib/types/golf.js';
    import CourseCard from './CourseCard.svelte';

    interface Props {
        onSelect: (course: Course) => void;
    }

    let { onSelect }: Props = $props();
</script>

<section class="course-select">

    <h1>Select Course</h1>

    <div class="course-list">
        {#each courses as course (course.id)}
            <CourseCard {course} {onSelect} />
        {/each}
    </div>

</section>

<style>
    .course-select {
        padding: var(--space-lg);
    }

    h1 {
        margin: 0 0 var(--space-xl);
        font-size: var(--text-xl);
        font-weight: 700;
        letter-spacing: -0.03em;
    }

    .course-list {
        display: flex;
        flex-direction: column;
        gap: var(--space-md);
    }
</style>