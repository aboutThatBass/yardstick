<script lang="ts">
    let { roundActive = false } = $props();
</script>



<header>
    <h1>Yardstick</h1>

    <details>
        <summary aria-label="Menu">⋮</summary>

        <button>Settings</button>

        {#if roundActive}
            <button>Finish round</button>
            <button>Cancel round</button>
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