<script lang="ts">
    import type { HoleResult, ShotType } from '#lib/types/golf.js';

    interface Props {
        result: HoleResult;
        onUpdate: (changes: Partial<HoleResult>) => void;
        onNext: () => void;
        onBack: () => void;
    }

    let { result, onUpdate, onNext, onBack }: Props = $props();

    let strokes = $derived(result.shots.length);

    let putts = $derived(
        result.putts ?? result.shots.filter(shot => shot.type === 'putt').length
    );

    let chips = $derived(
        result.chips ?? result.shots.filter(shot => shot.type === 'chip').length
    );

    let sandShots = $derived(
        result.sandShots ?? result.shots.filter(shot => shot.type === 'sand').length
    );

   let penalties = $derived(
        result.penalties ?? result.shots.filter(shot => shot.type === 'penalty').length
    );

    //autofills green in regulation if the first putt is recorded <= par -2 strokes
    let inferredGir = $derived.by<HoleResult['gir']>(() => {
        const firstPutt = result.shots.findIndex(
            shot => shot.type === 'putt'
        );

        return firstPutt >= 0 && firstPutt <= result.par - 2
            ? 'hit'
            : null;
    });

    let gir = $derived(result.gir ?? inferredGir);
</script>

<section class="hole-details">
    <h1>Hole {result.holeNumber}</h1>

    <div class="hole-score">
        <span>Par: {result.par}</span>
        <span>Strokes: {strokes}</span>
    </div>

    {#if result.par > 3}
        <fieldset>
            <legend>Fairway</legend>

            {#each ['left', 'hit', 'right', 'short', 'long'] as option}
                <button
                    class:selected={result.fairway === option}
                    onclick={() => onUpdate({
                        fairway: option as HoleResult['fairway']
                    })}
                >
                    {option}
                </button>
            {/each}
        </fieldset>
    {/if}

    <fieldset>
        <legend>Green in Regulation</legend>

        {#each ['left', 'hit', 'right', 'short', 'long'] as option}
            <button
                class:selected={gir === option}
                onclick={() => onUpdate({
                    gir: option as HoleResult['gir']
                })}
            >
                {option}
            </button>
        {/each}
    </fieldset>

    <div class="counter">
        <span>Putts</span>

        <button onclick={() => onUpdate({
            putts: Math.max(0, putts - 1)
        })}>−</button>

        <span>{putts}</span>

        <button onclick={() => onUpdate({
            putts: putts + 1
        })} disabled={putts + penalties >= strokes}>+</button>
    </div>
    
    <div class="counter">
        <span>Chips</span>

        <button onclick={() => onUpdate({
            chips: Math.max(0, chips - 1)
        })}>−</button>

        <span>{chips}</span>

        <button onclick={() => onUpdate({
            chips: chips + 1
        })}>+</button>
    </div>

    <div class="counter">
        <span>Sand Shots</span>

        <button onclick={() => onUpdate({
            sandShots: Math.max(0, sandShots - 1)
        })}>−</button>

        <span>{sandShots}</span>

        <button onclick={() => onUpdate({
            sandShots: sandShots + 1
        })}>+</button>
    </div>

    <div class="counter">
        <span>Penalties</span>

        <button onclick={() => onUpdate({
            penalties: Math.max(0, penalties - 1)
        })}>−</button>

        <span>{penalties}</span>

        <button onclick={() => onUpdate({
            penalties: penalties + 1
        })} disabled={putts + penalties >= strokes}>+</button>
    </div>

    <div class="navigation">
        <button class="back" onclick={onBack}>Back</button>
        <button class="next-hole" onclick={() => {
            onUpdate({ gir, chips, sandShots });
            onNext();
        }}>
            Next Hole
        </button>
    </div>    
</section>

<style>
    .hole-details {
    position: relative;
    display: flex;
    flex-direction: column;
    gap: var(--space-lg);
    padding: var(--space-lg);
}

h1 {
    margin: 0;
    text-align: center;
    font-size: var(--text-header);
}

.hole-score {
    display: grid;
    grid-template-columns: repeat(2, minmax(0, 1fr));
    gap: var(--space-md);
    text-align: center;
}

.hole-score span {
    font-size: var(--text-xl);
    font-weight: 600;
    font-variant-numeric: tabular-nums;
}

fieldset {
    display: grid;
    grid-template-columns: repeat(5, minmax(0, 1fr));
    gap: var(--space-xs);

    border: none;
    margin: 0;
    padding: var(--space-xs);
    min-width: 0;

    background: var(--color-surface);
    border-radius: var(--radius-md);
}

legend {
    font-size: var(--space-md);
    font-weight: 600;
    margin-bottom: var(--space-sm);
    padding: 0;
}

fieldset button {
    background: transparent;
    box-shadow: none;
    padding: var(--space-sm) 0;

    font-size: var(--text-md);
    text-transform: capitalize;
    color: var(--color-text-secondary);
    border-radius: var(--radius-sm);
}

fieldset button.selected {
    background: #f5f5f7;
    color: #000;
}

.counter {
    display: grid;
    grid-template-columns: 1fr 3rem 2.5rem 3rem;
    align-items: center;
    gap: var(--space-sm);
}

.counter span:first-child {
    font-size: var(--text-lg);
    font-weight: 500;
}

.counter span:nth-child(3) {
    text-align: center;
    font-size: var(--text-lg);
    font-weight: 600;
    font-variant-numeric: tabular-nums;
}

.counter button {
    padding: 0;
    font-size: var(--text-lg);
    border-radius: var(--radius-sm);
}

.back {
    min-height: 3.5rem;
}

.next-hole {
    background: linear-gradient(
        180deg,
        #3478d6,
        #2059ad
    );
    min-height: 3.5rem;
}

.navigation {
    display: grid;
    grid-template-columns: 1fr 2fr;
    gap: var(--space-sm);
    margin-top: var(--space-sm);
}
</style>