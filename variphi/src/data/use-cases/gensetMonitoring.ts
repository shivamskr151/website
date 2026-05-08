import type { UseCaseActivity, UseCaseIndustry, UseCaseStat } from "../../types/useCase";

export const stats: UseCaseStat[] = [
	{ number: "95%", label: "Uptime Guarantee" },
	{ number: "40%", label: "Fuel Savings" },
	{ number: "6 weeks", label: "Early Fault Detection" },
];

export const activities: UseCaseActivity[] = [
	{
		title: "Real-Time Performance Monitoring",
		desc: "Track voltage, frequency, current, power factor, and load in real-time with instant alerts for parameter deviations and abnormal conditions.",
	},
	{
		title: "Fuel Consumption Analytics",
		desc: "Monitor fuel levels, consumption rates, and efficiency metrics. Detect fuel theft and optimize runtime for cost reduction.",
	},
	{
		title: "Battery Health Monitoring",
		desc: "Track battery voltage, charge levels, and health status. Predict battery failures and ensure reliable start-up capability.",
	},
	{
		title: "Engine Temperature Monitoring",
		desc: "Monitor coolant temperature, oil temperature, and exhaust temperature with overheating alerts and thermal trending.",
	},
	{
		title: "Oil Pressure & Level Tracking",
		desc: "Continuous monitoring of oil pressure and level with predictive alerts for maintenance requirements and leak detection.",
	},
	{
		title: "Run Hour Tracking",
		desc: "Automated run hour logging, service interval tracking, and maintenance scheduling based on actual usage patterns.",
	},
	{
		title: "Vibration Analysis",
		desc: "Detect bearing wear, misalignment, and mechanical issues through vibration pattern analysis and trending.",
	},
	{
		title: "Exhaust Emissions Monitoring",
		desc: "Track NOx, CO, and particulate emissions for environmental compliance and combustion efficiency optimization.",
	},
	{
		title: "Auto-Start/Stop Detection",
		desc: "Monitor automatic transfer switch operations, start failures, and load transfer events with detailed event logs.",
	},
	{
		title: "Load Bank Testing Automation",
		desc: "Automated scheduling and execution of load bank tests with performance validation and compliance reporting.",
	},
	{
		title: "Fuel Quality Monitoring",
		desc: "Track fuel quality degradation, contamination, and additives for optimal combustion and engine protection.",
	},
	{
		title: "Predictive Maintenance Alerts",
		desc: "AI-powered failure prediction for major components including alternator, engine, and control systems 4-6 weeks in advance.",
	},
];

export const industries: UseCaseIndustry[] = [
	{ name: "Healthcare", link: "/industries/healthcare" },
	{ name: "Manufacturing", link: "/industries/manufacturing" },
	{ name: "Commercial Real Estate", link: "/industries/commercial-real-estate" },
	{ name: "Banking & Finance", link: "/industries/banking-finance" },
	{ name: "Education", link: "/industries/education" },
	{ name: "Government", link: "/industries/government" },
	{ name: "Retail", link: "/industries/retail" },
	{ name: "Logistics & Ports", link: "/industries/logistics-ports" },
];
