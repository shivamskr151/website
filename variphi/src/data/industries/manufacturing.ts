import type { UseCaseActivity, UseCaseStat } from "../../types/useCase";

export const bullets: string[] = [
	"Real-time production line monitoring and bottleneck detection",
	"Predictive maintenance for critical machinery and equipment",
	"Automated quality control with computer vision inspection",
	"Worker safety monitoring and ergonomics compliance",
];

export const stats: UseCaseStat[] = [
	{ number: "28%", label: "OEE Improvement" },
	{ number: "73%", label: "Less Downtime" },
	{ number: "2.8x", label: "ROI in Year One" },
];

export const useCases: UseCaseActivity[] = [
	{
		title: "Production Line Monitoring",
		desc: "Real-time tracking of production metrics, cycle times, and throughput with AI-powered anomaly detection and bottleneck identification.",
	},
	{
		title: "Predictive Maintenance",
		desc: "Monitor equipment health with IoT sensors and ML models to predict failures before they occur, reducing unplanned downtime by 70%+.",
	},
	{
		title: "Quality Control Automation",
		desc: "Computer vision-based defect detection for components and finished goods, achieving 99%+ accuracy and reducing manual inspection time.",
	},
	{
		title: "Worker Safety & Ergonomics",
		desc: "PPE compliance monitoring, hazardous zone detection, and ergonomic posture analysis to prevent workplace injuries.",
	},
	{
		title: "Supply Chain Visibility",
		desc: "Track raw material movement, work-in-progress inventory, and finished goods across the factory floor with real-time location intelligence.",
	},
	{
		title: "Energy & Resource Optimization",
		desc: "Monitor energy consumption patterns, identify waste, and optimize resource utilization for sustainability and cost reduction.",
	},
];

export const industry4Sections = [
	{
		title: "IoT & Sensor Integration",
		features: [
			"Connect 10,000+ sensors and devices",
			"Real-time data ingestion at scale",
			"Edge computing for low-latency insights",
			"Support for industrial protocols (OPC-UA, Modbus, etc.)",
		],
	},
	{
		title: "AI & Machine Learning",
		features: [
			"Pre-trained models for manufacturing use cases",
			"Custom ML model training on your data",
			"Automated anomaly detection",
			"Predictive analytics and forecasting",
		],
	},
	{
		title: "Enterprise Integrations",
		features: [
			"SAP S/4HANA & ERP integration",
			"MES and SCADA connectivity",
			"PLM and quality management systems",
			"BI tools (Power BI, Tableau, Looker)",
		],
	},
	{
		title: "Digital Twin & Simulation",
		features: [
			"Virtual factory floor modeling",
			"What-if scenario analysis",
			"Process optimization simulations",
			"Continuous improvement workflows",
		],
	},
];

export const caseMetrics = [
	{ metric: "89%", label: "OEE Achieved" },
	{ metric: "₹18.5 Cr", label: "Annual Savings" },
	{ metric: "8 Weeks", label: "Full Deployment" },
	{ metric: "99.4%", label: "Quality Accuracy" },
];
