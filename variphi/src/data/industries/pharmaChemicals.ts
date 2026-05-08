import type { UseCaseActivity, UseCaseStat } from "../../types/useCase";

export const bullets: string[] = [
	"Automated GMP compliance monitoring and documentation",
	"Cleanroom personnel and environmental monitoring",
	"Chemical storage area safety and hazard detection",
	"Real-time audit trail generation for regulatory inspections",
];

export const stats: UseCaseStat[] = [
	{ number: "100%", label: "Audit Readiness" },
	{ number: "85%", label: "Faster Documentation" },
	{ number: "4.2x", label: "ROI in 2 Years" },
];

export const useCases: UseCaseActivity[] = [
	{
		title: "GMP Compliance Monitoring",
		desc: "Automated monitoring of manufacturing practices, personnel hygiene, and environmental conditions with real-time compliance alerts and documentation.",
	},
	{
		title: "Cleanroom Management",
		desc: "Monitor personnel gowning procedures, particle counts, temperature/humidity levels, and access control in classified clean areas.",
	},
	{
		title: "Chemical Storage Safety",
		desc: "AI-powered hazard detection, spillage alerts, incompatible chemical proximity warnings, and emergency response coordination.",
	},
	{
		title: "Batch Traceability",
		desc: "End-to-end tracking of raw materials, intermediates, and finished products with complete audit trails for regulatory compliance.",
	},
	{
		title: "Equipment Integrity",
		desc: "Predictive maintenance for critical equipment like reactors, autoclaves, and mixing vessels with regulatory-compliant documentation.",
	},
	{
		title: "Regulatory Audit Trails",
		desc: "Automated generation of comprehensive audit trails for FDA, EMA, and other regulatory inspections with timestamped evidence.",
	},
];

export const standards = [
	{
		title: "FDA 21 CFR Part 11",
		desc: "Electronic records and signatures compliance with complete audit trails and access controls.",
	},
	{
		title: "EU GMP Annex 11",
		desc: "Computerized systems validation with documented change control and disaster recovery.",
	},
	{
		title: "ISO 13485",
		desc: "Quality management systems for medical device manufacturing with full traceability.",
	},
	{
		title: "ICH Q7 / Q10",
		desc: "Good manufacturing practices for active pharmaceutical ingredients and quality systems.",
	},
	{
		title: "OSHA PSM",
		desc: "Process safety management for highly hazardous chemicals with incident prevention.",
	},
	{
		title: "Data Integrity (ALCOA+)",
		desc: "Attributable, legible, contemporaneous, original, and accurate data management principles.",
	},
];

export const caseMetrics = [
	{ metric: "92%", label: "Less Documentation Time" },
	{ metric: "₹6.8 Cr", label: "Annual Savings" },
	{ metric: "Zero", label: "Audit Findings" },
	{ metric: "98.7%", label: "Compliance Score" },
];
