export type Project = {
	id: number;
	slug: string;
	category: string;
	title: string;
	description: string;
	overview: string;
	features: { name: string; desc: string }[];
	decisions: { decision: string; reasoning: string }[];
	images: string[];
};

export const projects: Project[] = [
	{
		id: 1,
		slug: 'printin-merchant-web-apps-1',
		category: 'Web Apps',
		title: 'Printin Merchant Web Apps',
		description: 'The operations dashboard for print shops handling high-volume student orders.',
		overview: "Most university students in Indonesia don't own a printer. They rely on print shops near campus — and during assignment season, the queues stack up fast.\nPrintin lets students order remotely: upload a document, choose print specs, and submit. On the merchant side, shops need a way to receive that volume, manage the queue, and keep operations running smoothly.\nWe built the merchant dashboard — one web app where print shops handle every incoming order, track earnings, and control their store.",
		features: [
			{ name: 'Real-Time Order Queue', desc: 'Orders appear the moment students place them. The dashboard sorts everything by status — new, in progress, ready for pickup, completed — so merchants always know what needs attention next.' },
			{ name: 'One-Tap Accept & Print', desc: 'Accept an order and send it straight to the printer. One action, two outcomes. No extra steps between queue and output.' },
			{ name: 'Temporary Store Pause', desc: 'Merchants can toggle their store off without changing operating hours. Prayer time, lunch break, ran out of paper — one toggle, no new orders come in. Toggle back when ready.' },
			{ name: 'In-Order Chat', desc: 'Every order has its own chat thread. If a merchant needs to clarify specs or flag a file issue, the conversation stays attached to that specific order. No context lost across separate apps.' },
			{ name: 'Finance & Withdrawals', desc: "Merchants see exactly what they've earned, with clear fee breakdowns and direct withdrawals. No ambiguity about what's been collected or what's owed." },
			{ name: 'Store Setup', desc: 'Store identity, location, service pricing, operating hours, and bank details — all configured in one session. Designed so a merchant sets up once and rarely revisits.' }
		],
		decisions: [
			{ decision: 'Real-time order delivery', reasoning: 'Printing is time-sensitive. Any delay means a late order or a frustrated student.' },
			{ decision: 'Store pause ≠ schedule change', reasoning: 'Real merchant behavior: they close for 20 minutes, not for the day.' },
			{ decision: 'One-tap accept + print', reasoning: 'Every extra step in a busy shop is a lost minute.' },
			{ decision: 'Chat inside orders', reasoning: 'Keeps context. Eliminates "which file was that?" across separate threads.' },
			{ decision: 'Admin review for new merchants', reasoning: 'Quality over growth — not every shop should be on the platform from day one.' }
		],
		images: []
	},
	{
		id: 2,
		slug: 'printin-merchant-web-apps-2',
		category: 'Web Apps',
		title: 'Printin Merchant Web Apps',
		description: 'Order management platform for campus print shops.',
		overview: 'Handling complex order variations and custom print settings.',
		features: [],
		decisions: [],
		images: []
	},
	{
		id: 3,
		slug: 'printin-merchant-web-apps-3',
		category: 'Web Apps',
		title: 'Printin Merchant Web Apps',
		description: 'Order management platform for campus print shops.',
		overview: 'Real-time order tracking was missing, causing student anxiety.',
		features: [],
		decisions: [],
		images: []
	},
	{
		id: 4,
		slug: 'mobile-project-alpha',
		category: 'Mobile Apps',
		title: 'Mobile Project Alpha',
		description: 'Cross-platform app for student productivity.',
		overview: 'Students struggle to manage their time across different courses and extracurriculars.',
		features: [],
		decisions: [],
		images: []
	},
	{
		id: 5,
		slug: 'conversion-landing-page',
		category: 'Landing Pages',
		title: 'Conversion Landing Page',
		description: 'High-converting page for a SaaS product.',
		overview: 'The client had a high bounce rate on their primary marketing page.',
		features: [],
		decisions: [],
		images: []
	},
	{
		id: 6,
		slug: 'social-campaign-kit',
		category: 'Social Media Design',
		title: 'Social Campaign Kit',
		description: 'Motion graphics and template pack.',
		overview: 'The marketing team needed to produce consistent social assets quickly.',
		features: [],
		decisions: [],
		images: []
	}
];
