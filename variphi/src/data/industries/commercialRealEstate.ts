import type { UseCaseActivity, UseCaseStat } from "../../types/useCase";

export const bullets: string[] = [
	"Building access control and visitor management",
	"Parking occupancy monitoring and guidance systems",
	"Energy optimization and HVAC automation",
	"Tenant analytics and space utilization tracking",
];

export const stats: UseCaseStat[] = [
	{ number: "45%", label: "Energy Cost Savings" },
	{ number: "82%", label: "Tenant Satisfaction" },
	{ number: "3.4x", label: "ROI in 3 Years" },
];

export const useCases: UseCaseActivity[] = [
	{
		title: "Access Control",
		desc: "Smart building access with facial recognition, visitor pre-registration, and integration with tenant management systems.",
	},
	{
		title: "Parking Management",
		desc: "Real-time occupancy tracking, automated guidance, license plate recognition, and dynamic pricing for parking facilities.",
	},
	{
		title: "Space Utilization",
		desc: "Track conference room usage, desk occupancy, and common area utilization to optimize space allocation and planning.",
	},
	{
		title: "Energy Management",
		desc: "Integrate with BMS for occupancy-based HVAC control, lighting automation, and energy consumption analytics.",
	},
	{
		title: "Security & Surveillance",
		desc: "Comprehensive monitoring of lobbies, elevators, parking garages, and perimeter with automated threat detection.",
	},
	{
		title: "Tenant Experience",
		desc: "Queue management for elevators, amenity usage tracking, and service request automation for improved satisfaction.",
	},
];

export const caseMetrics = [
	{ metric: "48%", label: "Energy Savings" },
	{ metric: "₹4.2 Cr", label: "Annual Savings" },
	{ metric: "95%", label: "Tenant Satisfaction" },
	{ metric: "35%", label: "More Parking Revenue" },
];
