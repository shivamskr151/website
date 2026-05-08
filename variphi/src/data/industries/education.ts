import type { UseCaseActivity, UseCaseStat } from "../../types/useCase";

export const bullets: string[] = [
	"Automated attendance tracking and visitor management",
	"Real-time campus security and perimeter monitoring",
	"Unauthorized access detection and alert systems",
	"Student safety monitoring in restricted areas",
];

export const stats: UseCaseStat[] = [
	{ number: "85%", label: "Faster Attendance" },
	{ number: "92%", label: "Security Coverage" },
	{ number: "70%", label: "Incident Response Time" },
];

export const useCases: UseCaseActivity[] = [
	{
		title: "Smart Attendance System",
		desc: "Automated facial recognition-based attendance for students and staff, eliminating manual processes and reducing errors.",
	},
	{
		title: "Campus Security",
		desc: "Real-time monitoring of entry points, parking lots, and common areas with automated threat detection and alerts.",
	},
	{
		title: "Visitor Management",
		desc: "Digital visitor registration, background verification, and real-time tracking across campus facilities.",
	},
	{
		title: "Student Safety Monitoring",
		desc: "Track student movement in restricted areas, detect unusual behavior patterns, and ensure safe campus environments.",
	},
	{
		title: "Bus Fleet Tracking",
		desc: "Real-time GPS tracking of school buses, route optimization, and parent notification systems for student safety.",
	},
	{
		title: "Exam Hall Surveillance",
		desc: "AI-powered proctoring and monitoring to prevent malpractice during examinations with automated reporting.",
	},
];

export const caseMetrics = [
	{ metric: "95%", label: "Time Saved on Attendance" },
	{ metric: "Zero", label: "Security Breaches" },
	{ metric: "12,000+", label: "Students Tracked Daily" },
	{ metric: "99.8%", label: "Attendance Accuracy" },
];
