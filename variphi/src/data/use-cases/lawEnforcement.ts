import type { UseCaseActivity, UseCaseIndustry, UseCaseStat } from "../../types/useCase";

export const stats: UseCaseStat[] = [
	{ number: "85%", label: "Faster Investigations" },
	{ number: "92%", label: "Suspect Identification" },
	{ number: "24/7", label: "Real-Time Monitoring" },
];

export const activities: UseCaseActivity[] = [
	{
		title: "Facial Recognition",
		desc: "Advanced facial recognition technology for suspect identification, watchlist matching, and person-of-interest tracking across multiple camera feeds.",
	},
	{
		title: "ANPR (License Plate Recognition)",
		desc: "Automatic Number Plate Recognition for vehicle tracking, stolen vehicle detection, and traffic violation enforcement with multi-country plate support.",
	},
	{
		title: "Advanced Vehicle Search",
		desc: "Search and track vehicles by make, model, color, type, and custom attributes across historical footage and live camera feeds.",
	},
	{
		title: "Investigation & Evidence Collection",
		desc: "Forensic video analysis, timeline reconstruction, evidence tagging, and automated report generation for criminal investigations.",
	},
	{
		title: "Suspect Tracking",
		desc: "Multi-camera person tracking, movement pattern analysis, and appearance-based search for suspect identification and location.",
	},
	{
		title: "Crime Scene Analysis",
		desc: "AI-powered analysis of crime scene footage, object detection, activity recognition, and behavioral pattern identification.",
	},
	{
		title: "Crowd Monitoring",
		desc: "Large-scale crowd analysis, protest monitoring, riot detection, and public safety management during events and gatherings.",
	},
	{
		title: "Missing Person Search",
		desc: "Rapid search across camera networks using facial features, clothing description, and last-known location for missing persons.",
	},
	{
		title: "Incident Response",
		desc: "Real-time alerts for suspicious activities, emergency situations, and critical incidents with automated dispatch integration.",
	},
	{
		title: "Forensic Video Enhancement",
		desc: "Video quality enhancement, de-blurring, super-resolution, and frame extraction for clearer evidence and identification.",
	},
	{
		title: "Traffic Violation Detection",
		desc: "Automated detection of speeding, red light violations, wrong-way driving, and illegal parking with evidence capture.",
	},
	{
		title: "Border & Checkpoint Security",
		desc: "Vehicle and person verification at checkpoints, border crossings, and restricted zones with watchlist screening.",
	},
];

export const industries: UseCaseIndustry[] = [
	{ name: "Government", link: "/industries/government" },
	{ name: "Smart City", link: "/industries/smart-city" },
	{ name: "Banking & Finance", link: "/industries/banking-finance" },
	{ name: "Retail", link: "/industries/retail" },
	{ name: "Commercial Real Estate", link: "/industries/commercial-real-estate" },
	{ name: "Education", link: "/industries/education" },
	{ name: "Healthcare", link: "/industries/healthcare" },
	{ name: "Logistics & Ports", link: "/industries/logistics-ports" },
];
