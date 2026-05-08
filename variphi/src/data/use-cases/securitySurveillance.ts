import type { UseCaseActivity, UseCaseIndustry, UseCaseStat } from "../../types/useCase";

export const stats: UseCaseStat[] = [
	{ number: "92%", label: "Threat Detection Rate" },
	{ number: "70%", label: "Faster Response" },
	{ number: "24/7", label: "Monitoring Coverage" },
];

export const activities: UseCaseActivity[] = [
	{
		title: "Perimeter Intrusion Detection",
		desc: "Detect fence climbing, wall breaching, and unauthorized entry attempts with automated alerts and camera tracking.",
	},
	{
		title: "Loitering Detection",
		desc: "Identify suspicious loitering behavior in parking lots, entrances, and restricted areas with configurable time thresholds.",
	},
	{
		title: "Abandoned Object Detection",
		desc: "Detect unattended bags, packages, and objects in public areas with automatic security team notifications.",
	},
	{
		title: "Facial Recognition",
		desc: "Identify known individuals, blacklisted persons, and VIPs with real-time matching against watchlists and databases.",
	},
	{
		title: "License Plate Recognition (LPR)",
		desc: "Automatic vehicle identification, access control, and parking management with multi-country plate support.",
	},
	{
		title: "Crowd Behavior Analysis",
		desc: "Detect aggressive behavior, fighting, running, and abnormal crowd movements for public safety.",
	},
	{
		title: "Weapon Detection",
		desc: "Identify visible weapons including guns, knives, and other dangerous objects with instant security alerts.",
	},
	{
		title: "Theft & Shoplifting Detection",
		desc: "Monitor suspicious activities like concealment, unusual movements, and coordinated theft attempts in retail environments.",
	},
	{
		title: "Vandalism Detection",
		desc: "Detect property damage, graffiti tagging, and destruction of assets with evidence capture and alerts.",
	},
	{
		title: "ATM Tampering Detection",
		desc: "Identify skimming devices, forced entry attempts, and suspicious activity around ATMs and cash machines.",
	},
	{
		title: "Tailgating Detection",
		desc: "Prevent unauthorized access by detecting multiple people entering through single-person access points.",
	},
	{
		title: "Camera Tampering Detection",
		desc: "Alert when cameras are covered, moved, defocused, or vandalized to maintain surveillance integrity.",
	},
];

export const industries: UseCaseIndustry[] = [
	{ name: "Banking & Finance", link: "/industries/banking-finance" },
	{ name: "Retail", link: "/industries/retail" },
	{ name: "Government", link: "/industries/government" },
	{ name: "Commercial Real Estate", link: "/industries/commercial-real-estate" },
	{ name: "Education", link: "/industries/education" },
	{ name: "Healthcare", link: "/industries/healthcare" },
	{ name: "Smart City", link: "/industries/smart-city" },
	{ name: "Oil & Gas", link: "/industries/oil-gas" },
];
