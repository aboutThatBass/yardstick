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
            <SpecialShots onShot={onShot} />
        {:else}
            <button class="primary tap" onclick={() => onShot('stroke')}>
                TAP
            </button>
        {/if}
    </div>

    <button
        class="shot-navigation"
        class:back={showSpecialShots}
        aria-label={showSpecialShots ? 'Back' : 'More shots'}
        onclick={() => showSpecialShots = !showSpecialShots}
    >
        {showSpecialShots ? '‹' : '›'}
    </button>

    <div class="hole-status">
        <div class="counter">
            <strong>{strokes}</strong>
            <span>Strokes</span>
        </div>

        <div class="counter">
            <strong>{putts}</strong>
            <span>Putts</span>
        </div>

        <button onclick={onUndo} disabled={strokes === 0}>
            Undo
        </button>

        <button class="finish-hole" onclick={onFinish}>
            Finish Hole
        </button>
    </div>
</section>

<style>
    .play-hole {
        display: flex;
        flex-direction: column;
        gap: var(--space-lg);
        padding: var(--space-lg);
    }

    .hole-info {
        display: grid;
        grid-template-columns: 1fr auto;
        align-items: center;
        gap: var(--space-xs) var(--space-md);
    }

    .hole-info h1 {
        margin: 0;
        font-size: var(--text-xl);
        letter-spacing: -0.03em;
    }

    .hole-info span:first-of-type {
        grid-column: 1;
        color: var(--color-text-secondary);
    }

    .hole-info span:last-of-type {
        grid-column: 2;
        grid-row: 1 / 3;
        font-size: var(--text-xl);
        font-weight: 650;
        font-variant-numeric: tabular-nums;
    }

    .hole-map {
        display: grid;
        place-items: center;
        background: var(--color-surface);
        border-radius: var(--radius-lg);
        overflow: hidden;
        width: 70%;
        align-self: center;
    }

    .hole-map img {
        display: block;
        width: 100%;
        max-height: 45dvh;
        max-width: 30dvh;
        object-fit: contain;
    }

    .shot-controls {
        position: relative;
        min-height: 8rem;

        display: flex;
        flex-direction: column;
        gap: var(--space-sm);
    }

    .tap {
        min-height: 8rem;
        font-size: var(--text-xl);
        font-weight: 750;
        letter-spacing: 0.04em;
        border-radius: var(--radius-lg);
    }

    .play-hole {
        position: relative;
    }

    .shot-navigation {
        position: absolute;
        right: 0;
        top: 40%;
        translate: 0 -50%;

        background: transparent;
        box-shadow: none;

        min-width: var(--touch-target);
        padding: var(--space-sm);
        font-size: 8rem;
    }

    .shot-navigation.back {
        right: auto;
        left: 0;
    }

    .hole-status {
        display: grid;
        grid-template-columns: repeat(2, minmax(0, 1fr));
        gap: var(--space-md);
    }

    .counter {
        display: flex;
        flex-direction: column;
        align-items: center;
        gap: var(--space-xs);
        padding-block: var(--space-sm);
    }

    .counter strong {
        font-size: var(--space-xl);
        font-weight: 650;
        font-variant-numeric: tabular-nums;
        letter-spacing: -0.04em;
        line-height: 1;
    }

    .counter span {
        color: var(--color-text-secondary);
        font-size: var(--text-base);
        font-weight: 500;
    }

    .hole-status button {
        padding-inline: var(--space-sm);
    }

    .finish-hole {
        background: linear-gradient(
            180deg,
            #3478d6,
            #2059ad
        );
    }
</style>