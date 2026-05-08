export type ProductSlug =
	| "vision-intelligence"
	| "asset-inspections"
	| "cloud-ai-services";

export type ProductMeta = {
	slug: ProductSlug;
	title: string;
	shortTitle: string;
	description: string;
};

export const products: ProductMeta[] = [
	{
		slug: "vision-intelligence",
		title: "Vision Intelligence",
		shortTitle: "Vision Intelligence",
		description:
			"Real-time yard monitoring, live operations, and AI-powered video intelligence.",
	},
	{
		slug: "asset-inspections",
		title: "Asset Inspections",
		shortTitle: "Asset Inspections",
		description:
			"Predictive maintenance, automated inspections, and asset health analytics.",
	},
	{
		slug: "cloud-ai-services",
		title: "Cloud & AI Services",
		shortTitle: "Cloud & AI Services",
		description:
			"GenAI, cloud migration, FinOps, and enterprise digital transformation.",
	},
];

export function getProduct(slug: string): ProductMeta | undefined {
	return products.find((p) => p.slug === slug);
}
