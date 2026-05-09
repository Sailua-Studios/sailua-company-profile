<script>
	import { onMount } from "svelte";
	import LogoPrimary from "$lib/assets/logo-primary.svg?raw";

	let scrolled = $state(false);
	let menuOpen = $state(false);

	onMount(() => {
		const handleScroll = () => {
			scrolled = window.scrollY > 20;
		};
		window.addEventListener("scroll", handleScroll);
		return () => window.removeEventListener("scroll", handleScroll);
	});

	function closeMenu() {
		menuOpen = false;
	}
</script>

<nav
	aria-label="Main navigation"
	class="fixed top-0 left-0 right-0 z-50 transition-all duration-300 {scrolled ||
	menuOpen
		? 'bg-white shadow-sm border-b border-gray-200'
		: 'bg-transparent border-b border-transparent'}"
>
	<div class="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
		<div class="flex items-center justify-between h-20">
			<!-- Logo -->
			<a
				href="/"
				aria-label="Sailua Studios home"
				class="logo-primary flex items-center h-7 w-auto md:h-8"
			>
				{@html LogoPrimary}
			</a>

			<!-- Desktop Nav -->
			<div class="hidden md:flex items-center gap-10">
				<ul class="flex items-center gap-8 list-none m-0 p-0">
					<li>
						<a
							href="#about"
							class="text-gray-800 font-medium text-sm hover:text-gray-900 transition-colors"
							>About</a
						>
					</li>
					<li>
						<a
							href="#works"
							class="text-gray-800 font-medium text-sm hover:text-gray-900 transition-colors"
							>Works</a
						>
					</li>
					<li>
						<a
							href="#blog"
							class="text-gray-800 font-medium text-sm hover:text-gray-900 transition-colors"
							>Blog</a
						>
					</li>
				</ul>
				<a
					href="https://calendly.com/sailuastudios"
					target="_blank"
					class="bg-blue-600 hover:bg-blue-700 text-white font-medium text-sm px-6 py-2.5 rounded transition-colors"
				>
					Book a Call
				</a>
			</div>

			<!-- Mobile Hamburger -->
			<button
				class="md:hidden p-2 text-gray-800 hover:text-gray-900"
				onclick={() => (menuOpen = !menuOpen)}
				aria-label="Toggle navigation menu"
				aria-expanded={menuOpen}
			>
				{#if menuOpen}
					<svg
						width="24"
						height="24"
						viewBox="0 0 24 24"
						fill="none"
						stroke="currentColor"
						stroke-width="2"
						stroke-linecap="round"
						aria-hidden="true"
					>
						<line x1="18" y1="6" x2="6" y2="18" />
						<line x1="6" y1="6" x2="18" y2="18" />
					</svg>
				{:else}
					<svg
						width="24"
						height="24"
						viewBox="0 0 24 24"
						fill="none"
						stroke="currentColor"
						stroke-width="2"
						stroke-linecap="round"
						aria-hidden="true"
					>
						<line x1="3" y1="6" x2="21" y2="6" />
						<line x1="3" y1="12" x2="21" y2="12" />
						<line x1="3" y1="18" x2="21" y2="18" />
					</svg>
				{/if}
			</button>
		</div>
	</div>

	<!-- Mobile Menu -->
	{#if menuOpen}
		<div
			class="md:hidden bg-white border-t border-gray-200 px-4 py-6 shadow-lg"
		>
			<ul class="list-none m-0 p-0 space-y-4">
				<li>
					<a
						href="#about"
						onclick={closeMenu}
						class="block text-gray-800 font-medium text-base hover:text-gray-900 transition-colors py-2"
						>About</a
					>
				</li>
				<li>
					<a
						href="#works"
						onclick={closeMenu}
						class="block text-gray-800 font-medium text-base hover:text-gray-900 transition-colors py-2"
						>Works</a
					>
				</li>
				<li>
					<a
						href="#blog"
						onclick={closeMenu}
						class="block text-gray-800 font-medium text-base hover:text-gray-900 transition-colors py-2"
						>Blog</a
					>
				</li>
				<li>
					<a
						href="https://calendly.com/sailuastudios"
						target="_blank"
						onclick={closeMenu}
						class="block bg-blue-600 hover:bg-blue-700 text-white font-medium text-base px-6 py-3 rounded transition-colors text-center mt-4"
					>
						Book a Call
					</a>
				</li>
			</ul>
		</div>
	{/if}
</nav>

<style>
	:global(.logo-primary svg) {
		height: 100%;
		width: auto;
		display: block;
	}
</style>
