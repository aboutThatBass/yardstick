<script lang="ts">
    import type { ShotType } from '#lib/types/golf.js';

    interface Props {
        onShot: (type: ShotType) => void;
    }

    let { onShot }: Props = $props();
</script>

<section class="special-shots">
    <button class="water" onclick={() => onShot('penalty')}>Water</button>
    <button class="ob" onclick={() => onShot('penalty')}>OB</button>
    <button class="sand" onclick={() => onShot('sand')}>Sand</button>
    <button class="chip" onclick={() => onShot('chip')}>Chip</button>
    <button class="putt" onclick={() => onShot('putt')}>Putt</button>
</section>

<style>
    .special-shots {
        position: absolute;
        bottom: 0;
        inset-inline: 0;
        z-index: 1;

        display: grid;
        grid-template-columns: repeat(2, minmax(0, 1fr));
        gap: var(--space-sm);

        background: var(--color-background);
    }

    .special-shots button {
        min-height: 5rem;
    }

    .water {
        background: linear-gradient(180deg, #267fad, #185777);
    }

    .ob {
        background: linear-gradient(180deg, #b94c50, #873237);
    }

    .sand {
        background: linear-gradient(180deg, #c9af80, #a58a5e);
        color: #17130d;
    }

    .chip {
        background: linear-gradient(180deg, #7565b5, #51438b);
    }

    .putt {
        grid-column: 1 / -1;
        background: linear-gradient(180deg, #5c987b, #39694f);
    }

    .back {
        position: absolute;
        left: 0;
        top: 0;

        background: transparent;
        box-shadow: none;
        padding: var(--space-sm);
        min-width: var(--touch-target);
        font-size: 8rem;
    }
</style>