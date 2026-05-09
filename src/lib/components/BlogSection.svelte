<script>
	const posts = [
		{ title: 'AI & Vibe Coding', desc: 'How we use AI to write code faster without losing control of the output' },
		{ title: 'Printin Merchant Web Apps', desc: 'Merchant web app to manage print orders and pricing' },
		{ title: 'Printin Merchant Web Apps', desc: 'Merchant web app to manage print orders and pricing' },
	];
</script>

<section id="blog" class="py-24 px-4">
	<div class="max-w-5xl mx-auto">
		<!-- Section Header -->
		<div class="text-center mb-14">
			<span class="inline-block border border-gray-200 bg-white text-gray-600 text-xs font-medium px-3 py-1.5 rounded mb-5">
				Blog
			</span>
			<h2 class="text-4xl md:text-5xl font-medium tracking-tight text-gray-900 leading-tight mb-4">
				Stuff we're learning<br />and sharing.
			</h2>
			<p class="text-gray-500 text-[15px] md:text-base max-w-2xl mx-auto">
				Tutorials, tools, and honest takes on design and development — written by the people actually doing the work.
			</p>
		</div>

		<!-- Blog Cards Grid -->
		<div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
			{#each posts as post}
				<article class="bg-white rounded shadow-sm hover:shadow-md transition-shadow cursor-pointer p-3">
					<!-- Image Placeholder Area -->
					<div class="bg-slate-100 w-full h-56 rounded"></div>
					
					<!-- Card Body -->
					<div class="pt-4 pb-2 px-1">
						<h3 class="font-semibold text-gray-900 text-base mb-1.5">{post.title}</h3>
						<p class="text-gray-500 text-sm leading-relaxed">{post.desc}</p>
					</div>
				</article>
			{/each}
		</div>

		<!-- View All Button -->
		<div class="text-center mt-12">
			<a href="#blog" class="inline-flex items-center gap-2 bg-white border border-gray-200 text-gray-900 hover:bg-gray-50 px-5 py-2 rounded text-sm font-medium transition-colors shadow-sm">
				View all
				<svg width="16" height="16" viewBox="0 0 16 16" fill="none" xmlns="http://www.w3.org/2000/svg">
					<path d="M3.33331 8H12.6666" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"/>
					<path d="M8 3.33337L12.6667 8.00004L8 12.6667" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"/>
				</svg>
			</a>
		</div>
	</div>
</section>
