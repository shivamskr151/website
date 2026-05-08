import type { UseCaseActivity, UseCaseIndustry, UseCaseStat } from "../../types/useCase";

export const stats: UseCaseStat[] = [
	{ number: "95%", label: "Asset Visibility" },
	{ number: "78%", label: "Less Search Time" },
	{ number: "₹4.2 Cr", label: "Annual Savings" },
];

export const activities: UseCaseActivity[] = [
	{
		title: "Equipment Location Tracking",
		desc: "Real-time location monitoring of forklifts, trolleys, wheelchairs, and mobile equipment across facilities.",
	},
	{
		title: "Tool & Equipment Checkout",
		desc: "Automated tracking of tool crib operations, equipment check-out/check-in, and usage logging for accountability.",
	},
	{
		title: "Container & Pallet Tracking",
		desc: "Monitor movement of containers, pallets, crates, and bins with real-time location updates and dwell time alerts.",
	},
	{
		title: "Stock Level Monitoring",
		desc: "Automated shelf scanning for out-of-stock detection, overstock identification, and planogram compliance verification.",
	},
	{
		title: "Inventory Cycle Counting",
		desc: "Visual verification of inventory counts, discrepancy detection, and automated reconciliation with ERP systems.",
	},
	{
		title: "Missing Asset Detection",
		desc: "Identify when high-value assets leave designated zones or go missing with automated alert generation.",
	},
	{
		title: "Medical Equipment Tracking",
		desc: "Track wheelchairs, IV pumps, ventilators, and critical medical equipment location and availability in healthcare facilities.",
	},
	{
		title: "Vehicle Fleet Monitoring",
		desc: "Monitor company vehicles, delivery trucks, and fleet assets with location tracking and usage analytics.",
	},
	{
		title: "Returnable Asset Management",
		desc: "Track returnable containers, pallets, and packaging materials to minimize loss and optimize reverse logistics.",
	},
	{
		title: "High-Value Asset Protection",
		desc: "Monitor expensive equipment, machinery, and critical assets with geofencing and unauthorized movement alerts.",
	},
	{
		title: "Parts & Components Tracking",
		desc: "Monitor spare parts inventory, component locations, and work-in-progress materials across production areas.",
	},
	{
		title: "Asset Utilization Analytics",
		desc: "Analyze equipment usage patterns, idle time, and utilization rates for optimization and ROI calculation.",
	},
];

export const industries: UseCaseIndustry[] = [
	{ name: "Healthcare", link: "/industries/healthcare" },
	{ name: "Manufacturing", link: "/industries/manufacturing" },
	{ name: "Logistics & Ports", link: "/industries/logistics-ports" },
	{ name: "Retail", link: "/industries/retail" },
	{ name: "Mining & Metals", link: "/industries/mining-metals" },
	{ name: "Oil & Gas", link: "/industries/oil-gas" },
	{ name: "Pharma & Chemicals", link: "/industries/pharma-chemicals" },
	{ name: "Commercial Real Estate", link: "/industries/commercial-real-estate" },
];
