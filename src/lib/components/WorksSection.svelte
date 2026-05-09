<script>
	import { projects } from '$lib/data/projects';
	const tabs = ['Web Apps', 'Mobile Apps', 'Landing Pages', 'Social Media Design'];

	let activeTab = $state('Web Apps');

	let filteredProjects = $derived(projects.filter((p) => p.category === activeTab));

	// Device mockup colors per card for variety
	const mockupColors = [
		{ accent: '#F97316', secondary: '#3B82F6', tertiary: '#E5E7EB' },
		{ accent: '#3B82F6', secondary: '#F97316', tertiary: '#D1D5DB' },
		{ accent: '#8B5CF6', secondary: '#10B981', tertiary: '#E5E7EB' },
		{ accent: '#EC4899', secondary: '#F59E0B', tertiary: '#D1D5DB' },
		{ accent: '#14B8A6', secondary: '#6366F1', tertiary: '#E5E7EB' },
		{ accent: '#F59E0B', secondary: '#EF4444', tertiary: '#D1D5DB' },
	];
</script>

<section id="works" class="py-24 px-4">
	<div class="max-w-5xl mx-auto">
		<!-- Section Header -->
		<div class="text-center mb-10">
			<span class="inline-block border border-gray-200 bg-white text-gray-600 text-xs font-medium px-3 py-1.5 rounded mb-5">
				Works
			</span>
			<h2 class="text-4xl md:text-5xl font-medium tracking-tight text-gray-900 leading-tight">
				Selected projects<br />we've worked on
			</h2>
		</div>

		<!-- Filter Tabs -->
		<div class="flex justify-center mb-10">
			<div class="inline-flex flex-wrap bg-gray-100 rounded p-1">
				{#each tabs as tab}
					<button
						class="px-4 py-1.5 rounded text-sm font-medium cursor-pointer transition-all {activeTab === tab
							? 'bg-white text-gray-900 shadow-sm'
							: 'text-gray-500 hover:text-gray-800'}"
						onclick={() => (activeTab = tab)}
					>
						{tab}
					</button>
				{/each}
			</div>
		</div>

		<!-- Project Cards Grid -->
		<div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
			{#each filteredProjects as project, i}
				{@const colors = mockupColors[(project.id - 1) % mockupColors.length]}
				<article class="bg-white rounded shadow-sm hover:shadow-md transition-shadow p-3 group">
					<a href="/projects/{project.slug}" class="block">
						<!-- Device Mockup Area -->
						<div class="bg-gray-100 h-52 flex items-center justify-center overflow-hidden rounded group-hover:bg-gray-200 transition-colors">
							<svg viewBox="0 0 280 170" class="w-full max-w-[240px]" xmlns="http://www.w3.org/2000/svg">
								<!-- Laptop body -->
								<rect x="30" y="10" width="220" height="130" rx="8" fill="#1F2937" />
								<!-- Screen -->
								<rect x="38" y="18" width="204" height="114" rx="4" fill="white" />
								<!-- Screen content - sidebar -->
								<rect x="42" y="22" width="40" height="106" rx="2" fill="#F3F4F6" />
								<!-- Sidebar items -->
								<rect x="46" y="30" width="32" height="4" rx="1" fill="#D1D5DB" />
								<rect x="46" y="40" width="28" height="4" rx="1" fill={colors.accent} />
								<rect x="46" y="50" width="32" height="4" rx="1" fill="#D1D5DB" />
								<rect x="46" y="60" width="24" height="4" rx="1" fill="#D1D5DB" />
								<!-- Main content area -->
								<rect x="88" y="26" width="148" height="16" rx="2" fill="#F9FAFB" />
								<!-- Stats cards -->
								<rect x="88" y="48" width="45" height="28" rx="3" fill={colors.accent} opacity="0.15" />
								<rect x="92" y="54" width="24" height="4" rx="1" fill={colors.accent} />
								<rect x="92" y="62" width="16" height="6" rx="1" fill={colors.accent} />
								<rect x="139" y="48" width="45" height="28" rx="3" fill={colors.secondary} opacity="0.15" />
								<rect x="143" y="54" width="24" height="4" rx="1" fill={colors.secondary} />
								<rect x="143" y="62" width="16" height="6" rx="1" fill={colors.secondary} />
								<rect x="190" y="48" width="45" height="28" rx="3" fill="#E5E7EB" />
								<rect x="194" y="54" width="24" height="4" rx="1" fill="#9CA3AF" />
								<rect x="194" y="62" width="16" height="6" rx="1" fill="#6B7280" />
								<!-- Chart area -->
								<rect x="88" y="82" width="148" height="42" rx="3" fill="#F9FAFB" />
								<polyline points="96,114 110,105 124,110 138,98 152,102 166,92 180,96 194,88 208,94 222,86 230,90" fill="none" stroke={colors.accent} stroke-width="1.5" stroke-linecap="round" />
								<!-- Laptop base -->
								<rect x="20" y="140" width="240" height="8" rx="3" fill="#374151" />
								<rect x="110" y="140" width="60" height="3" rx="1.5" fill="#4B5563" />
							</svg>
						</div>

						<!-- Card Body -->
						<div class="pt-4 pb-2 px-1">
							<h3 class="font-semibold text-gray-900 text-base mb-1">{project.title}</h3>
							<p class="text-gray-500 text-sm leading-relaxed">{project.description}</p>
						</div>
					</a>
				</article>
			{/each}
		</div>
	</div>
</section>
