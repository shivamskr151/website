import type { UseCaseActivity, UseCaseStat } from "../../types/useCase";

export const bullets: string[] = [
	"Real-time container and cargo tracking across yard zones",
	"Automated gate entry/exit with OCR and license plate recognition",
	"Predictive loading bay scheduling to minimize vessel wait time",
	"AI-powered safety compliance for yard personnel and equipment",
];

export const stats: UseCaseStat[] = [
	{ number: "42%", label: "Faster Container TAT" },
	{ number: "₹8.2 Cr", label: "Annual Savings" },
	{ number: "3.1x", label: "ROI in 18 Months" },
];

export const useCases: UseCaseActivity[] = [
	{
		title: "Container Yard Management",
		desc: "Track container locations in real-time, optimize stacking strategies, and reduce search time with AI-powered yard orchestration.",
	},
	{
		title: "Automated Gate Operations",
		desc: "OCR-based truck registration, automatic weighbridge integration, and contactless check-in/out for faster gate throughput.",
	},
	{
		title: "Loading Bay Optimization",
		desc: "Predictive scheduling for loading/unloading operations, real-time queue management, and berth allocation optimization.",
	},
	{
		title: "Warehouse Monitoring",
		desc: "Monitor forklift operations, track inventory movement, and ensure safety compliance in high-density storage areas.",
	},
	{
		title: "Customs & Compliance",
		desc: "Digital documentation workflows, automated compliance checks, and audit-ready logs for customs clearance.",
	},
	{
		title: "Safety & Security",
		desc: "PPE detection for yard workers, restricted zone monitoring, and incident investigation with video search.",
	},
];

export const integrations: string[] = [
	"SAP Transportation Management",
	"Oracle Transportation Management",
	"Manhattan WMS",
	"Navis N4 TOS",
	"Microsoft Dynamics 365",
	"Blue Yonder WMS",
	"VMS & Camera Systems",
	"Custom API Integrations",
];

export const caseMetrics = [
	{ metric: "58%", label: "Reduction in TAT" },
	{ metric: "₹12.4 Cr", label: "Annual Savings" },
	{ metric: "6 Weeks", label: "Time to Deploy" },
	{ metric: "99.2%", label: "Gate Accuracy" },
];
