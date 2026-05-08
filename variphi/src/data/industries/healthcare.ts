import type { UseCaseActivity, UseCaseStat } from "../../types/useCase";

export const bullets: string[] = [
	"Patient fall detection and emergency response automation",
	"Hygiene compliance monitoring for infection control",
	"Restricted area access control and PPE verification",
	"Equipment utilization tracking and maintenance alerts",
];

export const stats: UseCaseStat[] = [
	{ number: "68%", label: "Faster Emergency Response" },
	{ number: "94%", label: "Hygiene Compliance" },
	{ number: "3.2x", label: "ROI in 2 Years" },
];

export const useCases: UseCaseActivity[] = [
	{
		title: "Patient Fall Detection",
		desc: "Real-time AI detection of patient falls in rooms and corridors with instant alerts to nursing staff for rapid response.",
	},
	{
		title: "Hygiene Compliance",
		desc: "Monitor hand hygiene protocols, PPE usage, and sanitization procedures to reduce hospital-acquired infections.",
	},
	{
		title: "Restricted Area Monitoring",
		desc: "Control access to ICU, operating rooms, pharmacy, and other sensitive areas with automated verification.",
	},
	{
		title: "Equipment Tracking",
		desc: "Real-time location tracking of wheelchairs, ventilators, infusion pumps, and other critical medical equipment.",
	},
	{
		title: "Visitor Management",
		desc: "Automated visitor registration, access control, and tracking to ensure patient privacy and security.",
	},
	{
		title: "Staff Safety Monitoring",
		desc: "Detect aggressive patient behavior, monitor staff in isolation wards, and ensure lone worker safety.",
	},
];

export const caseMetrics = [
	{ metric: "82%", label: "Reduction in Falls" },
	{ metric: "₹3.2 Cr", label: "Annual Savings" },
	{ metric: "97%", label: "Equipment Tracking" },
	{ metric: "99.1%", label: "Hygiene Compliance" },
];
