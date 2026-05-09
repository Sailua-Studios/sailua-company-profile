<script>
	import Navbar from '$lib/components/Navbar.svelte';
	import CTAFooter from '$lib/components/CTAFooter.svelte';
	
	let { data } = $props();
	let project = $derived(data.project);
</script>

<svelte:head>
	<title>{project.title} — Sailua Studios</title>
	<meta name="description" content={project.description} />
	<meta name="robots" content="index, follow" />
	<link rel="canonical" href="https://sailuastudios.com/projects/{project.slug}" />
	<meta property="og:type" content="article" />
	<meta property="og:title" content="{project.title} — Sailua Studios" />
	<meta property="og:description" content={project.description} />
	<meta property="og:url" content="https://sailuastudios.com/projects/{project.slug}" />
</svelte:head>

<Navbar />

<main class="pt-32 pb-16 md:pt-40 md:pb-24">
	<section class="max-w-[1200px] mx-auto px-6 lg:px-8">
		<div class="grid grid-cols-1 md:grid-cols-[1fr_1.1fr] gap-12 md:gap-16 items-center">
			<!-- Left Column: Text Content -->
			<div class="max-w-xl">
				<span class="inline-flex px-3 py-1.5 bg-white border border-gray-200 rounded-md text-sm font-medium text-slate-600 shadow-sm">
					{project.category}
				</span>
				
				<h1 class="mt-6 text-[44px] md:text-5xl lg:text-[64px] font-semibold text-slate-900 leading-[1.05] tracking-tight">
					{#if project.title === 'Printin Merchant Web Apps'}
						PrintIn Merchant<br />Web Apps
					{:else}
						{project.title}
					{/if}
				</h1>
				
				<p class="mt-6 text-lg text-slate-500 leading-relaxed max-w-[420px]">
					{project.description}
				</p>
			</div>

			<!-- Right Column: Mockup Image -->
			<div class="bg-slate-100/80 rounded-2xl p-6 md:p-10 lg:p-12 flex items-center justify-center">
				{#if project.images && project.images.length > 0}
					<img src={project.images[0]} alt="{project.title} interface" class="w-full h-auto drop-shadow-2xl rounded-lg" />
				{:else}
					<!-- SVG Placeholder Mockup resembling the reference -->
					<div class="relative w-full max-w-2xl">
						<svg viewBox="0 0 800 500" class="w-full h-auto drop-shadow-2xl" xmlns="http://www.w3.org/2000/svg">
							<!-- Laptop Screen Frame -->
							<rect x="40" y="20" width="720" height="440" rx="16" fill="#111827" />
							<rect x="46" y="26" width="708" height="414" rx="10" fill="#FFFFFF" />
							
							<!-- Top Camera Notch -->
							<path d="M 340 26 L 460 26 Q 465 26 465 30 L 465 40 Q 465 45 460 45 L 340 45 Q 335 45 335 40 L 335 30 Q 335 26 340 26 Z" fill="#111827" />
							<circle cx="400" cy="35.5" r="3" fill="#374151" />
							
							<!-- UI Mockup inside screen -->
							<!-- Top Nav -->
							<circle cx="80" cy="60" r="10" fill="#F97316" />
							<rect x="100" y="56" width="40" height="8" rx="2" fill="#E5E7EB" />
							
							<rect x="360" y="56" width="24" height="6" rx="3" fill="#9CA3AF" />
							<rect x="400" y="56" width="24" height="6" rx="3" fill="#D1D5DB" />
							<rect x="440" y="56" width="24" height="6" rx="3" fill="#D1D5DB" />
							
							<circle cx="680" cy="60" r="12" fill="#A855F7" />
							<rect x="700" y="54" width="24" height="4" rx="2" fill="#9CA3AF" />
							<rect x="700" y="62" width="36" height="4" rx="2" fill="#D1D5DB" />
							
							<line x1="46" y1="84" x2="754" y2="84" stroke="#F3F4F6" stroke-width="1.5" />
							
							<!-- Main Content Area -->
							<rect x="80" y="110" width="100" height="12" rx="3" fill="#374151" />
							<rect x="80" y="130" width="140" height="6" rx="3" fill="#9CA3AF" />
							<rect x="80" y="142" width="120" height="6" rx="3" fill="#9CA3AF" />
							
							<!-- Orange Banner -->
							<rect x="260" y="110" width="454" height="76" rx="4" fill="#F97316" />
							<rect x="280" y="130" width="180" height="8" rx="3" fill="#FFFFFF" opacity="0.9" />
							<rect x="280" y="144" width="140" height="6" rx="3" fill="#FFFFFF" opacity="0.7" />
							<rect x="280" y="158" width="60" height="12" rx="3" fill="#FFFFFF" />
							<circle cx="650" cy="148" r="24" fill="#FFFFFF" opacity="0.2" />
							<rect x="635" y="144" width="30" height="8" rx="2" fill="#FFFFFF" />
							
							<!-- Stats row -->
							<rect x="80" y="210" width="160" height="50" rx="4" fill="#FFFFFF" stroke="#F3F4F6" stroke-width="1.5" />
							<rect x="95" y="225" width="40" height="6" rx="3" fill="#D1D5DB" />
							<rect x="95" y="240" width="60" height="8" rx="3" fill="#4B5563" />
							
							<rect x="260" y="210" width="140" height="50" rx="4" fill="#FFFFFF" stroke="#F3F4F6" stroke-width="1.5" />
							<rect x="420" y="210" width="140" height="50" rx="4" fill="#FFFFFF" stroke="#F3F4F6" stroke-width="1.5" />
							<rect x="580" y="210" width="134" height="50" rx="4" fill="#FFFFFF" stroke="#F3F4F6" stroke-width="1.5" />
							
							<line x1="80" y1="280" x2="714" y2="280" stroke="#E5E7EB" stroke-width="1.5" stroke-dasharray="4 4" />
							
							<!-- Bottom lists -->
							<rect x="80" y="300" width="220" height="60" rx="4" fill="#FFFFFF" stroke="#F97316" stroke-width="1" />
							<rect x="320" y="300" width="180" height="80" rx="4" fill="#F9FAFB" />
							<rect x="520" y="300" width="194" height="120" rx="4" fill="#FFFFFF" stroke="#F3F4F6" stroke-width="1.5" />
							
							<rect x="80" y="376" width="220" height="64" rx="4" fill="#FFFFFF" stroke="#F3F4F6" stroke-width="1" />

							<!-- Laptop Base -->
							<path d="M 10 460 L 790 460 Q 800 460 800 470 L 800 480 Q 800 490 790 490 L 10 490 Q 0 490 0 480 L 0 470 Q 0 460 10 460 Z" fill="#4B5563" />
							<rect x="340" y="460" width="120" height="6" fill="#374151" />
							<path d="M 16 490 L 784 490 Q 790 490 790 494 L 790 496 Q 790 500 784 500 L 16 500 Q 10 500 10 496 L 10 494 Q 10 490 16 490 Z" fill="#1F2937" />
						</svg>
					</div>
				{/if}
			</div>
		</div>
	</section>

	<!-- Media & Overview Section -->
	<section class="max-w-[1200px] mx-auto px-6 lg:px-8 mt-24 md:mt-32">
		<!-- Media Block -->
		<div class="w-full aspect-video md:h-[480px] lg:h-[560px] bg-slate-200/60 rounded-2xl md:rounded-[24px]"></div>
		
		<!-- Overview -->
		<div class="mt-12 md:mt-20 max-w-4xl">
			<h2 class="text-3xl md:text-[40px] font-semibold text-slate-900 tracking-tight leading-tight">
				Overview
			</h2>
			<div class="mt-6 md:mt-8 space-y-6 text-lg text-slate-600 leading-relaxed">
				{#each project.overview.split('\n') as paragraph}
					{#if paragraph.trim()}
						<p>{paragraph}</p>
					{/if}
				{/each}
			</div>
		</div>
	</section>

	<!-- What We Built Section -->
	{#if project.features && project.features.length > 0}
		<section class="max-w-[1200px] mx-auto px-6 lg:px-8 mt-24 md:mt-32">
			<div class="max-w-4xl">
				<h2 class="text-3xl md:text-[40px] font-semibold text-slate-900 tracking-tight leading-tight">
					What We Built
				</h2>
				
				<div class="mt-10 md:mt-12 space-y-10 md:space-y-12">
					{#each project.features as feature}
						<div>
							<h3 class="font-semibold text-slate-700 text-lg">
								{feature.name}
							</h3>
							<div class="mt-2 text-slate-500 text-lg leading-relaxed space-y-4">
								{#each feature.desc.split('\n') as paragraph}
									{#if paragraph.trim()}
										<p>{paragraph}</p>
									{/if}
								{/each}
							</div>
						</div>
					{/each}
				</div>
			</div>
		</section>
	{/if}

	<!-- Key Decisions Section -->
	{#if project.decisions && project.decisions.length > 0}
		<section class="max-w-[1200px] mx-auto px-6 lg:px-8 mt-24 md:mt-32 pb-8 md:pb-16">
			<div class="max-w-4xl">
				<h2 class="text-3xl md:text-[40px] font-semibold text-slate-900 tracking-tight leading-tight mb-10 md:mb-12">
					Key Decisions
				</h2>
				
				<div class="w-full overflow-x-auto">
					<div class="inline-block min-w-full overflow-hidden rounded-xl">
						<table class="w-full text-left border-collapse">
							<thead>
								<tr class="bg-slate-200/60">
									<th class="py-4 px-5 md:px-6 font-semibold text-slate-700 w-1/3 text-[15px] md:text-base whitespace-nowrap">Decision</th>
									<th class="py-4 px-5 md:px-6 font-semibold text-slate-700 w-2/3 text-[15px] md:text-base">Reasoning</th>
								</tr>
							</thead>
							<tbody class="divide-y divide-slate-200/60">
								{#each project.decisions as decision}
									<tr>
										<td class="py-5 px-5 md:px-6 font-medium text-slate-700 align-top text-[15px] md:text-base leading-snug">
											{decision.decision}
										</td>
										<td class="py-5 px-5 md:px-6 text-slate-500 align-top text-[15px] md:text-base leading-relaxed">
											{decision.reasoning}
										</td>
									</tr>
								{/each}
							</tbody>
						</table>
					</div>
				</div>
			</div>
		</section>
	{/if}
</main>
<CTAFooter />
