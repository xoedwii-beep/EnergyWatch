<script lang="ts">
	import Sidebar from "$lib/components/Sidebar.svelte";
	import "../app.css";
	let { children } = $props();
</script>

<div class="layout">
	<Sidebar />
	<main class="main-content">
		{@render children()}
	</main>
</div>

<style>
	.layout {
		display: flex;
		min-height: 100vh;
	}

	.main-content {
		flex: 1;
		margin-left: 260px;
		padding: 2rem;
		transition: margin-left 0.2s ease;
	}

	@media (max-width: 1024px) {
		.main-content {
			margin-left: 80px;
		}
	}

	@media (max-width: 640px) {
		.main-content {
			margin-left: 0;
			padding: 1rem;
			padding-bottom: 5rem; /* Space for mobile nav if added later */
		}
	}
</style>
