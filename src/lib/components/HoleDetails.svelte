<script lang="ts">
    import type { HoleResult } from '#lib/types/golf.js';

    interface Props {
        result: HoleResult;
        onUpdate: (changes: Partial<HoleResult>) => void;
        onNext: () => void;
        onBack: () => void;
    }

    let { result, onUpdate, onNext, onBack }: Props = $props();

    let strokes = $derived(result.shots.length);

    let putts = $derived(
        result.shots.filter(shot => shot.type === 'putt').length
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

    <button onclick={onBack}>Back</button>

    <h1>Hole {result.holeNumber}</h1>

    <div class="hole-score">
        <span>Par: {result.par}</span>
        <span>Strokes: {strokes}</span>
        <span>Putts: {putts}</span>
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
        <span>Chips</span>

        <button onclick={() => onUpdate({
            chips: Math.max(0, (result.chips ?? 0) - 1)
        })}>−</button>

        <span>{result.chips ?? 0}</span>

        <button onclick={() => onUpdate({
            chips: (result.chips ?? 0) + 1
        })}>+</button>
    </div>

    <div class="counter">
        <span>Sand Shots</span>

        <button onclick={() => onUpdate({
            sandShots: Math.max(0, (result.sandShots ?? 0) - 1)
        })}>−</button>

        <span>{result.sandShots ?? 0}</span>

        <button onclick={() => onUpdate({
            sandShots: (result.sandShots ?? 0) + 1
        })}>+</button>
    </div>

    <button onclick={() => {
        onUpdate({ gir });
        onNext();
    }}>
        Next Hole
    </button>

</section>