<script lang="ts">
    import { courses, getCourse } from '#lib/data/courses/index.js';

    const northernHills = getCourse('northern-hills');
</script>

<h1>Yardstick</h1>

<h2>Available Courses</h2>

{#each courses as course}
    <div>
        <h3>{course.name}</h3>
        <p>{course.location}</p>
        <p>Holes: {course.holes.length}</p>
        <p>
            Par: {course.holes.reduce(
                (total, hole) => total + hole.par, 0
            )}
        </p>
    </div>
{/each}

{#if northernHills}
    <p>Successfully loaded Northern Hills!</p>
{/if}
