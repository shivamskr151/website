import type { UseCaseActivity, UseCaseStat } from "../../types/useCase";

export const bullets: string[] = [
	"Public space monitoring and crowd management",
	"Critical infrastructure protection and surveillance",
	"Traffic management and violation detection",
	"Government facility access control and security",
];

export const stats: UseCaseStat[] = [
	{ number: "75%", label: "Faster Incident Response" },
	{ number: "88%", label: "Coverage Efficiency" },
	{ number: "4.1x", label: "ROI in 3 Years" },
];

export const useCases: UseCaseActivity[] = [
	{
		title: "Public Safety Monitoring",
		desc: "Real-time surveillance of public spaces, parks, and transit hubs with automated threat detection and emergency response.",
	},
	{
		title: "Traffic Management",
		desc: "Automated traffic violation detection, congestion monitoring, and adaptive signal control for urban areas.",
	},
	{
		title: "Critical Infrastructure",
		desc: "Protect power plants, water treatment facilities, and government buildings with perimeter security and access control.",
	},
	{
		title: "Crowd Management",
		desc: "Monitor large gatherings, detect overcrowding, and manage crowd flow during public events and festivals.",
	},
	{
		title: "Illegal Dumping Detection",
		desc: "Automated detection of illegal waste dumping in public areas with license plate capture for enforcement.",
	},
	{
		title: "Building Compliance",
		desc: "Monitor construction sites for safety compliance, unauthorized construction, and building code violations.",
	},
];

export const caseMetrics = [
	{ metric: "6.5 min", label: "Avg Response Time" },
	{ metric: "45%", label: "Crime Reduction" },
	{ metric: "2,400", label: "Cameras Monitored" },
	{ metric: "99.4%", label: "Uptime" },
];
