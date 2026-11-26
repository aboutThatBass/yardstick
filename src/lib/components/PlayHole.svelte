<script lang="ts">
    import type {
        Hole,
        HoleResult,
        ShotType
    } from '#lib/types/golf.js';
    import SpecialShots from '#lib/components/SpecialShots.svelte';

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

    let showSpecialShots = $state(false);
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
        {#if showSpecialShots}
            <SpecialShots
                onShot={onShot}
                onBack={() => showSpecialShots = false}
            />
        {:else}
            <button onclick={() => onShot('stroke')}>TAP</button>

            <button onclick={() => showSpecialShots = true}>
                More Shots
            </button>
        {/if}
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