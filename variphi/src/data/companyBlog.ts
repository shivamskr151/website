export interface CompanyBlogPost {
	id: string;
	title: string;
	excerpt: string;
	category: string;
	categorySlug: string;
	readTime: string;
	date: string;
	author: string;
	image: string;
}

export const companyBlogPosts: CompanyBlogPost[] = [
	{
		id: "1",
		title: "How to Reduce Port Turnaround Time by 40%: A Complete Guide",
		excerpt:
			"Discover proven strategies for optimizing container port operations with AI-powered yard management, automated gate operations, and predictive scheduling.",
		category: "Logistics",
		categorySlug: "logistics",
		readTime: "8 min read",
		date: "March 15, 2026",
		author: "Amit Patel",
		image: "port-operations",
	},
	{
		id: "2",
		title: "Predictive Maintenance ROI: Real Cost Savings from Industrial AI",
		excerpt:
			"Learn how leading manufacturers are saving millions with predictive maintenance. Includes ROI calculator and implementation roadmap.",
		category: "Manufacturing",
		categorySlug: "manufacturing",
		readTime: "12 min read",
		date: "March 10, 2026",
		author: "Priya Sharma",
		image: "predictive-maintenance",
	},
	{
		id: "3",
		title: "GMP Compliance Automation: A Pharma Plant Manager Guide",
		excerpt:
			"Step-by-step guide to automating GMP compliance monitoring in pharmaceutical facilities. Achieve 100% audit readiness with AI.",
		category: "Pharma",
		categorySlug: "pharma",
		readTime: "10 min read",
		date: "March 5, 2026",
		author: "Dr. Anita Desai",
		image: "pharma-compliance",
	},
	{
		id: "4",
		title: "Industry 4.0 Implementation: 7 Steps to Smart Manufacturing",
		excerpt:
			"Transform your factory floor with Industry 4.0 technologies. Practical implementation guide with real-world case studies.",
		category: "Manufacturing",
		categorySlug: "manufacturing",
		readTime: "15 min read",
		date: "February 28, 2026",
		author: "Rajesh Kumar",
		image: "industry-4-0",
	},
	{
		id: "5",
		title: "Case Study: How a Leading Refinery Reduced Safety Incidents by 60%",
		excerpt:
			"Real-world success story of deploying AI-powered safety monitoring at a major Indian oil refinery. Results in under 3 months.",
		category: "Oil & Gas",
		categorySlug: "oil-gas",
		readTime: "7 min read",
		date: "February 20, 2026",
		author: "Michael Santos",
		image: "refinery-safety",
	},
	{
		id: "6",
		title: "Computer Vision for Industrial Operations: Use Cases & ROI",
		excerpt:
			"Comprehensive guide to computer vision applications in industrial settings. From quality control to safety monitoring.",
		category: "Technology",
		categorySlug: "technology",
		readTime: "11 min read",
		date: "February 15, 2026",
		author: "Amit Patel",
		image: "computer-vision",
	},
	{
		id: "7",
		title: "Mining Safety Technology: Preventing Accidents with AI",
		excerpt:
			"How AI-powered proximity detection, PPE monitoring, and predictive analytics are transforming mine site safety.",
		category: "Mining",
		categorySlug: "mining",
		readTime: "9 min read",
		date: "February 10, 2026",
		author: "Sarah Johnson",
		image: "mining-safety",
	},
	{
		id: "8",
		title: "Oil & Gas Safety Compliance: Automated HSSE Monitoring",
		excerpt:
			"Achieve continuous HSSE compliance with automated monitoring, real-time alerts, and audit-ready documentation.",
		category: "Oil & Gas",
		categorySlug: "oil-gas",
		readTime: "8 min read",
		date: "February 5, 2026",
		author: "Rajesh Kumar",
		image: "hsse-monitoring",
	},
];
