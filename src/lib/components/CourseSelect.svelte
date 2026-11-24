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