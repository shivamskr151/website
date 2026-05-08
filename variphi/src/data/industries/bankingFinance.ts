import type { UseCaseActivity, UseCaseStat } from "../../types/useCase";

export const bullets: string[] = [
	"Branch security and vault protection monitoring",
	"ATM surveillance and fraud detection systems",
	"Customer queue management and service optimization",
	"Regulatory compliance and audit trail documentation",
];

export const stats: UseCaseStat[] = [
	{ number: "92%", label: "Fraud Detection Rate" },
	{ number: "58%", label: "Faster Response" },
	{ number: "3.8x", label: "ROI in 2 Years" },
];

export const useCases: UseCaseActivity[] = [
	{
		title: "Branch Security",
		desc: "Real-time monitoring of lobbies, teller areas, and vaults with automated threat detection and emergency alerts.",
	},
	{
		title: "ATM Surveillance",
		desc: "Detect card skimming, suspicious behavior, vandalism, and provide 24/7 monitoring of ATM locations.",
	},
	{
		title: "Fraud Detection",
		desc: "AI-powered detection of fraudulent transactions, money laundering patterns, and suspicious account activities.",
	},
	{
		title: "Queue Management",
		desc: "Monitor customer wait times, optimize staff allocation, and improve service levels in branches.",
	},
	{
		title: "Access Control",
		desc: "Secure server rooms, data centers, and restricted areas with biometric verification and access logs.",
	},
	{
		title: "Compliance Monitoring",
		desc: "Automated documentation for regulatory audits, including RBI, SEBI, and AML compliance requirements.",
	},
];

export const caseMetrics = [
	{ metric: "Zero", label: "ATM Incidents (12 mo)" },
	{ metric: "₹8.4 Cr", label: "Fraud Prevented" },
	{ metric: "4.2 hrs", label: "Fraud Detection Time" },
	{ metric: "100%", label: "Audit Compliance" },
];
