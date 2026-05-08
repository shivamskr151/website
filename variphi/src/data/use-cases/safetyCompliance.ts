import type { UseCaseActivity, UseCaseIndustry, UseCaseStat } from "../../types/useCase";

export const stats: UseCaseStat[] = [
	{ number: "85%", label: "Fewer Safety Incidents" },
	{ number: "99%", label: "Compliance Rate" },
	{ number: "60%", label: "Faster Response" },
];

export const activities: UseCaseActivity[] = [
	{
		title: "PPE Detection",
		desc: "Automated detection of hard hats, safety vests, goggles, gloves, and safety shoes. Real-time alerts for non-compliance with configurable zones.",
	},
	{
		title: "Restricted Zone Monitoring",
		desc: "Detect unauthorized entry into hazardous areas, confined spaces, and restricted zones with instant notifications to security teams.",
	},
	{
		title: "Slip, Trip & Fall Detection",
		desc: "AI-powered detection of slip, trip, and fall incidents with automatic emergency alerts and location tracking for rapid response.",
	},
	{
		title: "Fire & Smoke Detection",
		desc: "Early detection of fire, smoke, and flame with integration to alarm systems and emergency response protocols.",
	},
	{
		title: "Spill Detection",
		desc: "Identify chemical spills, oil leaks, and liquid hazards with automatic alerts to cleanup crews and safety teams.",
	},
	{
		title: "Proximity Detection",
		desc: "Monitor safe distances between workers and heavy equipment, machinery, and moving vehicles with collision prevention alerts.",
	},
	{
		title: "Ergonomic Posture Analysis",
		desc: "Detect unsafe lifting techniques, awkward postures, and repetitive strain risks to prevent musculoskeletal injuries.",
	},
	{
		title: "Gas Leak Detection",
		desc: "Visual detection of gas leaks, vapor clouds, and hazardous fume releases with integration to gas detection systems.",
	},
	{
		title: "Crowd Density Monitoring",
		desc: "Track occupancy levels in workspaces, ensure social distancing compliance, and prevent overcrowding in assembly areas.",
	},
	{
		title: "Vehicle Speed Monitoring",
		desc: "Detect overspeeding vehicles in yards, warehouses, and plant areas with automatic violation logging and alerts.",
	},
	{
		title: "Smoking Detection",
		desc: "Identify smoking in non-smoking zones, near flammable materials, and restricted areas with compliance enforcement.",
	},
	{
		title: "Emergency Exit Monitoring",
		desc: "Ensure emergency exits are unobstructed, properly marked, and accessible at all times with automated checks.",
	},
];

export const industries: UseCaseIndustry[] = [
	{ name: "Manufacturing", link: "/industries/manufacturing" },
	{ name: "Oil & Gas", link: "/industries/oil-gas" },
	{ name: "Mining & Metals", link: "/industries/mining-metals" },
	{ name: "Pharma & Chemicals", link: "/industries/pharma-chemicals" },
	{ name: "Logistics & Ports", link: "/industries/logistics-ports" },
	{ name: "Healthcare", link: "/industries/healthcare" },
	{ name: "Education", link: "/industries/education" },
	{ name: "Government", link: "/industries/government" },
];
