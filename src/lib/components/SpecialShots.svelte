<script lang="ts">
    import type { ShotType } from '#lib/types/golf.js';

    interface Props {
        onShot: (type: ShotType) => void;
        onBack: () => void;
    }

    let { onShot, onBack }: Props = $props();
</script>

<section class="special-shots">
    <h2>More Shots</h2>

    <button onclick={() => onShot('penalty')}>Water</button>
    <button onclick={() => onShot('penalty')}>OB</button>
    <button onclick={() => onShot('sand')}>Sand</button>
    <button onclick={() => onShot('chip')}>Chip</button>
    <button onclick={() => onShot('putt')}>Putt</button>

    <button onclick={onBack}>Back</button>
</section>