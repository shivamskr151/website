import type { UseCaseActivity, UseCaseStat } from "../../types/useCase";

export const bullets: string[] = [
	"Real-time worker safety monitoring in hazardous zones",
	"Predictive maintenance for heavy mining equipment",
	"Haul road optimization and traffic management",
	"Environmental compliance and dust suppression monitoring",
];

export const stats: UseCaseStat[] = [
	{ number: "78%", label: "Fewer Safety Incidents" },
	{ number: "45%", label: "More Equipment Uptime" },
	{ number: "3.5x", label: "ROI in 2 Years" },
];

export const useCases: UseCaseActivity[] = [
	{
		title: "Mine Site Safety",
		desc: "AI-powered monitoring of PPE compliance, proximity detection near heavy equipment, and real-time alerts for workers in restricted zones.",
	},
	{
		title: "Heavy Equipment Health",
		desc: "Predictive maintenance for haul trucks, excavators, draglines, and loaders with vibration analysis and thermal imaging integration.",
	},
	{
		title: "Haul Road Optimization",
		desc: "Monitor road conditions, traffic patterns, and optimize routes for maximum efficiency while reducing fuel consumption and wear.",
	},
	{
		title: "Ore Processing Monitoring",
		desc: "Real-time monitoring of crushing, grinding, and concentration processes with quality control and throughput optimization.",
	},
	{
		title: "Environmental Compliance",
		desc: "Automated monitoring of dust emissions, water discharge, and land rehabilitation with regulatory reporting capabilities.",
	},
	{
		title: "Asset Utilization Tracking",
		desc: "Track equipment location, usage hours, idle time, and operator performance to maximize ROI on capital-intensive assets.",
	},
];

export const safetySections = [
	{
		title: "Worker Proximity Detection",
		features: [
			"Real-time alerts when workers approach heavy equipment",
			"Geofencing for restricted blast zones",
			"Automatic equipment shutdown in danger scenarios",
			"Integration with wearable safety devices",
		],
	},
	{
		title: "PPE & Compliance Monitoring",
		features: [
			"Automated hard hat, vest, and safety glasses detection",
			"Confined space entry monitoring",
			"Fatigue detection for equipment operators",
			"Slip, trip, and fall hazard identification",
		],
	},
	{
		title: "Incident Investigation",
		features: [
			"Natural language video search across all cameras",
			"Automated incident report generation",
			"Root cause analysis with AI recommendations",
			"Near-miss tracking and prevention",
		],
	},
	{
		title: "Emergency Response",
		features: [
			"Rapid worker location identification",
			"Evacuation route optimization",
			"Integration with alarm and PA systems",
			"Real-time headcount and accountability",
		],
	},
];

export const caseMetrics = [
	{ metric: "89%", label: "Fewer LTIs" },
	{ metric: "₹24.2 Cr", label: "Annual Savings" },
	{ metric: "91%", label: "Equipment Uptime" },
	{ metric: "22%", label: "More Throughput" },
];
