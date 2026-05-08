import type { UseCaseActivity, UseCaseIndustry, UseCaseStat } from "../../types/useCase";

export const stats: UseCaseStat[] = [
	{ number: "99.5%", label: "Counting Accuracy" },
	{ number: "35%", label: "Better Conversion" },
	{ number: "48%", label: "Staff Optimization" },
];

export const activities: UseCaseActivity[] = [
	{
		title: "People Counting",
		desc: "Accurate bidirectional counting of people entering and exiting facilities, stores, and zones with real-time occupancy tracking.",
	},
	{
		title: "Footfall Analytics",
		desc: "Track visitor traffic patterns by hour, day, and season with historical trending for business intelligence and planning.",
	},
	{
		title: "Queue Length Detection",
		desc: "Monitor checkout lines, service counters, and waiting areas with automatic alerts when queue thresholds are exceeded.",
	},
	{
		title: "Wait Time Estimation",
		desc: "Calculate average wait times in queues with predictive analytics for customer communication and staff allocation.",
	},
	{
		title: "Heat Mapping",
		desc: "Visualize high-traffic zones, popular areas, and customer movement patterns for layout optimization and product placement.",
	},
	{
		title: "Dwell Time Analysis",
		desc: "Measure time spent in specific areas, departments, or displays to evaluate engagement and optimize merchandising.",
	},
	{
		title: "Conversion Rate Tracking",
		desc: "Calculate store conversion rates by comparing footfall to transactions for performance measurement and improvement.",
	},
	{
		title: "Occupancy Compliance",
		desc: "Ensure maximum occupancy limits are not exceeded for fire safety, social distancing, and regulatory compliance.",
	},
	{
		title: "Demographics Analysis",
		desc: "Estimate visitor demographics including age groups and gender for targeted marketing and service personalization.",
	},
	{
		title: "Staff-to-Customer Ratio",
		desc: "Monitor staffing levels relative to customer traffic for optimal service delivery and labor cost management.",
	},
	{
		title: "Repeat Visitor Identification",
		desc: "Track loyal customers and frequent visitors to measure engagement and personalize experiences (privacy-compliant).",
	},
	{
		title: "Group Detection",
		desc: "Identify families, groups, and solo shoppers for better understanding of shopping behaviors and patterns.",
	},
];

export const industries: UseCaseIndustry[] = [
	{ name: "Retail", link: "/industries/retail" },
	{ name: "Commercial Real Estate", link: "/industries/commercial-real-estate" },
	{ name: "Smart City", link: "/industries/smart-city" },
	{ name: "Healthcare", link: "/industries/healthcare" },
	{ name: "Education", link: "/industries/education" },
	{ name: "Banking & Finance", link: "/industries/banking-finance" },
	{ name: "Government", link: "/industries/government" },
	{ name: "Logistics & Ports", link: "/industries/logistics-ports" },
];
