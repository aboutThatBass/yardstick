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
    </details>
</header>

<style>
    header {
        display: flex;
        justify-content: space-between;
        align-items: center;
    }

    details {
        position: relative;
    }

    summary {
        list-style: none;
        cursor: pointer;
        font-size: 2rem;
    }

    .menu {
        position: absolute;
        top: 100%;
        left: 2;
        z-index: 10;
        background: white;
        display: flex;
        flex-direction: column;
        white-space: nowrap;
    }

    h1 {
        margin: 0;
    }
</style>