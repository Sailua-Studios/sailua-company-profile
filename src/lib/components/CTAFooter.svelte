<script>
	import LogoInverse from "$lib/assets/logo-inverse.svg?raw";
</script>

<footer id="contact" class="bg-blue-600 pt-24 pb-12 px-6 md:px-16">
	<div class="max-w-6xl mx-auto">
		<!-- CTA Area -->
		<div class="text-center mb-32">
			<h2
				class="text-white text-4xl md:text-5xl font-medium tracking-tight mb-4"
			>
				Let's build something together
			</h2>
			<p class="text-white text-base mb-8">
				Tell us about your project and we'll get back to you within 24
				hours
			</p>
			<a
				href="https://calendly.com/sailuastudios"
				target="_blank"
				class="inline-block bg-white text-gray-900 font-medium px-6 py-2.5 rounded shadow-sm hover:bg-gray-50 transition-colors"
			>
				Book a Call
			</a>
		</div>

		<!-- Footer Columns Grid -->
		<div class="grid grid-cols-1 md:grid-cols-12 gap-10">
			<!-- Column 1: Contact -->
			<div class="md:col-span-7 lg:col-span-8">
				<a
					href="mailto:hello@sailuastudios.com"
					class="inline-block text-white font-medium text-2xl md:text-3xl border-b border-white pb-1 mb-8 hover:text-blue-100 hover:border-blue-100 transition-colors"
				>
					hello@sailuastudios.com
				</a>
				<p class="text-blue-200 text-sm mb-1">Office hours</p>
				<p class="text-white text-sm">
					Monday - Friday 9 AM - 5 PM WIB
				</p>
			</div>

			<!-- Column 2: Navigation -->
			<nav class="md:col-span-2" aria-label="Footer navigation">
				<h4 class="text-blue-200 text-sm mb-4">Navigation</h4>
				<ul class="list-none m-0 p-0">
					<li>
						<a
							href="#hero"
							class="text-white font-semibold text-base block mb-3 hover:text-blue-100 transition-colors"
							>Home</a
						>
					</li>
					<li>
						<a
							href="#works"
							class="text-white font-semibold text-base block mb-3 hover:text-blue-100 transition-colors"
							>Projects</a
						>
					</li>
					<li>
						<a
							href="#blog"
							class="text-white font-semibold text-base block mb-3 hover:text-blue-100 transition-colors"
							>Blog</a
						>
					</li>
				</ul>
			</nav>

			<!-- Column 3: Social -->
			<div class="md:col-span-3 lg:col-span-2">
				<h4 class="text-blue-200 text-sm mb-4">Social</h4>
				<a
					href="https://instagram.com/sailuastudios"
					target="_blank"
					rel="noopener noreferrer"
					class="text-white font-semibold text-base block mb-3 hover:text-blue-100 transition-colors"
					>Instagram ↗</a
				>
				<a
					href="https://linkedin.com/company/sailuastudios"
					target="_blank"
					rel="noopener noreferrer"
					class="text-white font-semibold text-base block mb-3 hover:text-blue-100 transition-colors"
					>Linkedin ↗</a
				>
				<a
					href="https://tiktok.com/@sailuastudios"
					target="_blank"
					rel="noopener noreferrer"
					class="text-white font-semibold text-base block mb-3 hover:text-blue-100 transition-colors"
					>Tiktok ↗</a
				>
			</div>
		</div>

		<!-- Bottom Bar -->
		<div
			class="flex flex-col-reverse md:flex-row items-start md:items-end justify-between mt-20 gap-8"
		>
			<p class="text-blue-100 text-[13px] md:text-sm">
				© 2026 Sailua Studios. All rights reserved.
			</p>

			<div class="logo-inverse w-48 md:w-72">
				{@html LogoInverse}
			</div>
		</div>
	</div>
</footer>

<style>
	:global(.logo-inverse svg) {
		width: 100%;
		height: auto;
		display: block;
	}
</style>
