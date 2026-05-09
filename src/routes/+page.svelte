<script>
	import Navbar from '$lib/components/Navbar.svelte';
	import HeroSection from '$lib/components/HeroSection.svelte';
	import AboutSection from '$lib/components/AboutSection.svelte';
	import WorksSection from '$lib/components/WorksSection.svelte';
	import ProcessSection from '$lib/components/ProcessSection.svelte';
	import CTAFooter from '$lib/components/CTAFooter.svelte';

	const siteUrl = 'https://sailuastudios.com';
	const siteName = 'Sailua Studios';
	const siteTitle = 'Sailua Studios — Creative Technology Studio | Web & Mobile Development';
	const siteDescription = 'Sailua Studios is a creative technology studio based in Bandung, Indonesia, working with clients worldwide. We design and build web apps, mobile apps, and software products. Hire a remote design & development team from Asia.';
	const siteKeywords = 'creative technology studio, web development agency, mobile app development, UI UX design, Bandung Indonesia, offshore web development, hire design agency Indonesia, affordable UI UX studio, remote web development team, web design agency Asia, software development, SvelteKit, landing page design';

	// JSON-LD Structured Data
	const organizationSchema = {
		'@context': 'https://schema.org',
		'@type': 'Organization',
		name: 'Sailua Studios',
		url: siteUrl,
		logo: `${siteUrl}/favicon.svg`,
		email: 'hello@sailuastudios.com',
		description: siteDescription,
		areaServed: 'Worldwide',
		sameAs: [
			'https://instagram.com/sailuastudios',
			'https://linkedin.com/company/sailuastudios',
			'https://tiktok.com/@sailuastudios'
		]
	};

	const localBusinessSchema = {
		'@context': 'https://schema.org',
		'@type': 'LocalBusiness',
		'@id': `${siteUrl}/#localbusiness`,
		name: 'Sailua Studios',
		url: siteUrl,
		email: 'hello@sailuastudios.com',
		description: 'Creative technology studio specializing in web, mobile, and software development. Based in Bandung, serving clients globally.',
		image: `${siteUrl}/favicon.svg`,
		address: {
			'@type': 'PostalAddress',
			addressLocality: 'Bandung',
			addressRegion: 'West Java',
			addressCountry: 'ID'
		},
		geo: {
			'@type': 'GeoCoordinates',
			latitude: -6.9175,
			longitude: 107.6191
		},
		openingHoursSpecification: {
			'@type': 'OpeningHoursSpecification',
			dayOfWeek: ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday'],
			opens: '09:00',
			closes: '17:00'
		},
		areaServed: {
			'@type': 'Place',
			name: 'Worldwide'
		},
		priceRange: '$$',
		sameAs: [
			'https://instagram.com/sailuastudios',
			'https://linkedin.com/company/sailuastudios',
			'https://tiktok.com/@sailuastudios'
		]
	};

	const webSiteSchema = {
		'@context': 'https://schema.org',
		'@type': 'WebSite',
		name: 'Sailua Studios',
		url: siteUrl,
		description: siteDescription,
		publisher: {
			'@type': 'Organization',
			name: 'Sailua Studios'
		}
	};
</script>

<svelte:head>
	<!-- Primary Meta Tags -->
	<title>{siteTitle}</title>
	<meta name="title" content={siteTitle} />
	<meta name="description" content={siteDescription} />
	<meta name="keywords" content={siteKeywords} />
	<meta name="robots" content="index, follow" />
	<link rel="canonical" href={siteUrl} />

	<!-- Geo Targeting -->
	<meta name="geo.region" content="ID-JB" />
	<meta name="geo.placename" content="Bandung, West Java, Indonesia" />
	<meta name="geo.position" content="-6.9175;107.6191" />
	<meta name="ICBM" content="-6.9175, 107.6191" />

	<!-- Open Graph / Facebook / WhatsApp / LinkedIn -->
	<meta property="og:type" content="website" />
	<meta property="og:url" content={siteUrl} />
	<meta property="og:title" content={siteTitle} />
	<meta property="og:description" content={siteDescription} />
	<meta property="og:site_name" content={siteName} />
	<meta property="og:locale" content="en_US" />
	<meta property="og:image" content="{siteUrl}/og-image.png" />
	<meta property="og:image:width" content="1200" />
	<meta property="og:image:height" content="630" />
	<meta property="og:image:alt" content="Sailua Studios — Creative Technology Studio" />

	<!-- Twitter Card -->
	<meta name="twitter:card" content="summary_large_image" />
	<meta name="twitter:url" content={siteUrl} />
	<meta name="twitter:title" content={siteTitle} />
	<meta name="twitter:description" content={siteDescription} />
	<meta name="twitter:image" content="{siteUrl}/og-image.png" />
	<meta name="twitter:image:alt" content="Sailua Studios — Creative Technology Studio" />

	<!-- JSON-LD Structured Data -->
	{@html `<script type="application/ld+json">${JSON.stringify(organizationSchema)}</script>`}
	{@html `<script type="application/ld+json">${JSON.stringify(localBusinessSchema)}</script>`}
	{@html `<script type="application/ld+json">${JSON.stringify(webSiteSchema)}</script>`}
</svelte:head>

<Navbar />
<main>
	<HeroSection />
	<AboutSection />
	<WorksSection />
	<ProcessSection />
	<!-- Blog coming soon -->
	<!-- <BlogSection /> -->
</main>
<CTAFooter />
