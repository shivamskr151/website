import type { UseCaseActivity, UseCaseIndustry, UseCaseStat } from "../../types/useCase";

export const stats: UseCaseStat[] = [
	{ number: "42%", label: "Efficiency Gain" },
	{ number: "65%", label: "Less Downtime" },
	{ number: "98%", label: "Process Accuracy" },
];

export const activities: UseCaseActivity[] = [
	{
		title: "Production Line Monitoring",
		desc: "Track production speed, output quality, and cycle times with real-time performance metrics and bottleneck identification.",
	},
	{
		title: "Quality Control Inspection",
		desc: "Automated visual inspection for defects, anomalies, and quality issues with 99%+ accuracy and instant rejection alerts.",
	},
	{
		title: "Process Compliance Verification",
		desc: "Ensure SOP adherence, validate process sequences, and detect deviation from standard operating procedures.",
	},
	{
		title: "Equipment Utilization Tracking",
		desc: "Monitor machine uptime, downtime, idle time, and utilization rates for OEE optimization and capacity planning.",
	},
	{
		title: "Yard & Dock Management",
		desc: "Track truck arrivals, loading/unloading operations, bay occupancy, and turnaround time optimization.",
	},
	{
		title: "Warehouse Operations",
		desc: "Monitor picking accuracy, pallet movements, forklift operations, and dock door utilization in real-time.",
	},
	{
		title: "Cleanliness & Housekeeping",
		desc: "Automated detection of spills, clutter, and cleanliness issues with maintenance task generation and tracking.",
	},
	{
		title: "Assembly Line Balancing",
		desc: "Analyze workstation cycle times, identify bottlenecks, and optimize worker allocation for balanced production flow.",
	},
	{
		title: "Material Flow Tracking",
		desc: "Monitor raw material movement, work-in-progress inventory, and finished goods flow through production stages.",
	},
	{
		title: "Shift Performance Analytics",
		desc: "Compare productivity across shifts, identify best practices, and highlight training opportunities for optimization.",
	},
	{
		title: "Energy Consumption Monitoring",
		desc: "Correlate production activities with energy usage patterns for cost optimization and sustainability initiatives.",
	},
	{
		title: "Predictive Maintenance Indicators",
		desc: "Detect early signs of equipment degradation, unusual vibrations, and performance anomalies before failures occur.",
	},
];

export const industries: UseCaseIndustry[] = [
	{ name: "Manufacturing", link: "/industries/manufacturing" },
	{ name: "Logistics & Ports", link: "/industries/logistics-ports" },
	{ name: "Pharma & Chemicals", link: "/industries/pharma-chemicals" },
	{ name: "Oil & Gas", link: "/industries/oil-gas" },
	{ name: "Mining & Metals", link: "/industries/mining-metals" },
	{ name: "Retail", link: "/industries/retail" },
	{ name: "Healthcare", link: "/industries/healthcare" },
	{ name: "Commercial Real Estate", link: "/industries/commercial-real-estate" },
];
