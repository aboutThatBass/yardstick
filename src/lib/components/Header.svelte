<script lang="ts">
    interface Props {
        roundActive: boolean;
        onEndRound: () => void;
        onCancelRound: () => void;
        onHistory: () => void;
    }

    let {
        roundActive,
        onEndRound,
        onCancelRound,
        onHistory
    }: Props = $props();

    let menuOpen = $state(false);
</script>

<header>
    <h1>Yardstick</h1>

    <details bind:open={menuOpen}>
        <summary aria-label="Menu">⋮</summary>

        <div class="menu">    
            <button onclick={() => {
                menuOpen = false;
                onHistory();
            }}>Round History</button>

            <button onclick={() => menuOpen = false}>Settings</button>

            {#if roundActive}
                <button onclick={() => {
                    menuOpen = false;
                    onEndRound();
                }}>Finish round</button>

                <button onclick={() => {
                    menuOpen = false;
                    onCancelRound();
                }}>Cancel round</button>
            {/if}
        </div>    
    </details>
</header>

<style>
    header {
        display: flex;
        justify-content: space-between;
        align-items: center;
        padding: var(--space-lg);
    }

    h1 {
        margin: 0;
        color: var(--color-brand);
        font-size: var(--text-header);
        font-weight: 750;
        letter-spacing: -0.04em;
    }

    details {
        position: relative;
    }

    summary {
        display: grid;
        place-items: center;
        list-style: none;
        cursor: pointer;
        font-size: 2rem;
        min-width: var(--touch-target);
        min-height: var(--touch-target);
    }

    summary::-webkit-details-marker {
        display: none;
    }

    .menu {
        position: absolute;
        top: calc(100% + var(--space-sm));
        right: 0;
        z-index: 10;

        display: flex;
        flex-direction: column;
        padding: var(--space-sm);

        background: var(--color-surface);
        border-radius: var(--radius-md);
        white-space: nowrap;
    }

    .menu button {
        background: transparent;
        box-shadow: none;
        text-align: left;
        font-size: var(--text-base);
    }

    .menu button:active {
        background: rgb(255 255 255 / 10%);
    }
</style>