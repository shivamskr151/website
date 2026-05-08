import type { UseCaseActivity, UseCaseStat } from "../../types/useCase";

export const bullets: string[] = [
	"Real-time theft detection and loss prevention",
	"Customer behavior analytics and heat mapping",
	"Queue management and checkout optimization",
	"Inventory tracking and shelf compliance monitoring",
];

export const stats: UseCaseStat[] = [
	{ number: "65%", label: "Reduction in Shrinkage" },
	{ number: "40%", label: "Faster Checkout" },
	{ number: "2.8x", label: "ROI in Year One" },
];

export const useCases: UseCaseActivity[] = [
	{
		title: "Loss Prevention",
		desc: "AI-powered detection of shoplifting, organized retail crime, and employee theft with real-time alerts to security teams.",
	},
	{
		title: "Customer Analytics",
		desc: "Heat maps, dwell time analysis, and traffic patterns to optimize store layout and product placement strategies.",
	},
	{
		title: "Queue Management",
		desc: "Real-time monitoring of checkout lines with automated staff alerts to reduce wait times and improve customer satisfaction.",
	},
	{
		title: "Shelf Compliance",
		desc: "Monitor stock levels, detect out-of-stock situations, and ensure planogram compliance across all aisles.",
	},
	{
		title: "Parking Management",
		desc: "Automated license plate recognition, occupancy tracking, and guidance systems for shopping center parking lots.",
	},
	{
		title: "People Counting",
		desc: "Accurate foot traffic measurement, conversion rate analysis, and occupancy compliance for COVID safety protocols.",
	},
];

export const caseMetrics = [
	{ metric: "1.1%", label: "Shrinkage Rate" },
	{ metric: "₹12.5 Cr", label: "Annual Savings" },
	{ metric: "45%", label: "Faster Checkout" },
	{ metric: "28%", label: "More Conversion" },
];
