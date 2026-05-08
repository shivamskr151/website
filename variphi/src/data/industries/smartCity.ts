import type { UseCaseActivity, UseCaseStat } from "../../types/useCase";

export const bullets: string[] = [
	"Intelligent traffic management and adaptive signals",
	"Smart parking and EV charging station optimization",
	"Waste management and environmental monitoring",
	"Street lighting automation and energy optimization",
];

export const stats: UseCaseStat[] = [
	{ number: "38%", label: "Energy Savings" },
	{ number: "52%", label: "Less Traffic Congestion" },
	{ number: "5.2x", label: "ROI in 4 Years" },
];

export const useCases: UseCaseActivity[] = [
	{
		title: "Intelligent Traffic Systems",
		desc: "AI-powered traffic signal optimization, congestion prediction, and automated incident detection to reduce travel times.",
	},
	{
		title: "Smart Parking",
		desc: "Real-time parking availability, automated guidance systems, and dynamic pricing for optimized urban parking management.",
	},
	{
		title: "Environmental Monitoring",
		desc: "Air quality sensors, noise pollution tracking, and predictive analytics for sustainable urban environments.",
	},
	{
		title: "Waste Management",
		desc: "Smart bin fill-level monitoring, route optimization for collection vehicles, and illegal dumping detection.",
	},
	{
		title: "Street Lighting",
		desc: "Adaptive lighting based on traffic patterns, motion detection, and weather conditions to save energy costs.",
	},
	{
		title: "Public Transport",
		desc: "Real-time bus/metro tracking, occupancy monitoring, and predictive maintenance for public transit systems.",
	},
];

export const caseMetrics = [
	{ metric: "42%", label: "Energy Savings" },
	{ metric: "₹5.8 Cr", label: "Annual Savings" },
	{ metric: "35%", label: "Less Congestion" },
	{ metric: "8,500", label: "IoT Devices" },
];
