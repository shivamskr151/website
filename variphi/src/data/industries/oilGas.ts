import type { UseCaseActivity, UseCaseStat } from "../../types/useCase";

export const bullets: string[] = [
	"Automated HSSE compliance monitoring across plant zones",
	"Tanker TAT optimization at loading and unloading bays",
	"Predictive maintenance for rotating equipment and pipelines",
];

export const stats: UseCaseStat[] = [
	{ number: "60%", label: "Fewer Safety Incidents" },
	{ number: "35%", label: "Faster Tanker TAT" },
	{ number: "2.5x", label: "ROI in Year One" },
];

export const useCases: UseCaseActivity[] = [
	{
		title: "Refinery Yard Management",
		desc: "Real-time tracking of tanker movements, automated gate operations, and bay allocation for loading/unloading terminals.",
	},
	{
		title: "HSSE Compliance",
		desc: "Automated PPE detection, confined space monitoring, and real-time safety violation alerts across plant areas.",
	},
	{
		title: "Pipeline Integrity",
		desc: "Predictive maintenance for pipeline networks with ML-powered anomaly detection and corrosion monitoring.",
	},
	{
		title: "Equipment Health",
		desc: "Monitor rotating equipment like compressors, pumps, and turbines to predict failures before they occur.",
	},
	{
		title: "Loading Bay Optimization",
		desc: "Reduce truck/tanker turnaround time at loading terminals with AI-powered scheduling and coordination.",
	},
	{
		title: "Incident Investigation",
		desc: "Search across all camera feeds using natural language to investigate safety incidents and near-misses.",
	},
];

export const caseMetrics = [
	{ metric: "67%", label: "Reduction in TAT" },
	{ metric: "₹3.1 Cr", label: "Annual Savings" },
	{ metric: "4 Weeks", label: "Time to Go-Live" },
	{ metric: "92%", label: "Safety Compliance" },
];
