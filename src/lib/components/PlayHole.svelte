<!--
    TODO: Shot Events Panel

    Add a small button/tab on the right edge of the screen.
    Pressing it reveals a secondary panel, eventually with
    a horizontal swipe/slide animation.

    Create a separate ShotEvents.svelte component containing:
        - Water hazard
        - Out of bounds
        - Sand shot
        - Drop / relief

    The purpose is to record exceptions to normal shot
    progression without cluttering the primary play screen.

    Not all events increment the stroke count:
        - Water and OB may incur penalty strokes.
        - Sand shots classify a physical stroke.
        - Drops may be free or penalized.

    Future GPS integration must account for discontinuities
    in ball position caused by drops, penalties and relief
    so that relocation is not recorded as shot distance.

    Panel visibility should be managed locally in PlayHole.
    All round data mutations should use callbacks to the
    centralized round state in +page.svelte.

    Keep ordinary TAP and Putt interactions simple.
    Return to the primary play screen after recording an event.
-->

<script lang="ts">
    import type {
        Hole,
        HoleResult,
        ShotType
    } from '#lib/types/golf.js';

    interface Props {
        hole: Hole;
        result: HoleResult;
        onShot: (type: ShotType) => void;
        onUndo: () => void;
        onFinish: () => void;
    }

    let {
        hole,
        result,
        onShot,
        onUndo,
        onFinish
    }: Props = $props();

    let strokes = $derived(result.shots.length);

    let putts = $derived(
        result.shots.filter(shot => shot.type === 'putt').length
    );
</script>

<section class="play-hole">

    <div class="hole-info">
        <h1>Hole {hole.number}</h1>
        <span>Par {result.par}</span>
        <span>{result.yardage} yds</span>
    </div>

    <div class="hole-map">
        {#if hole.image}
            <img src={hole.image} alt={`Hole ${hole.number} map`} />
        {:else}
            <p>Hole Map</p>
        {/if}
    </div>

    <div class="shot-controls">
        <button onclick={() => onShot('stroke')}>
            TAP
        </button>

        <button onclick={() => onShot('putt')}>
            Putt
        </button>
    </div>

    <div class="hole-status">
        <span>Strokes: {strokes}</span>
        <span>Putts: {putts}</span>

        <button onclick={onUndo} disabled={strokes === 0}>
            Undo
        </button>

        <button onclick={onFinish}>
            Finish Hole
        </button>
    </div>

</section>