export type ResumeIcon =
	| "shield"
	| "globe"
	| "store"
	| "server"
	| "plane"
	| "graduation";

export type ResumeBullet = {
	text: string;
	href?: string;
	linkLabel?: string;
};

export type ResumeEntry = {
	id: string;
	role: string;
	organisation: string;
	dates: string;
	icon: ResumeIcon;
	featured?: boolean;
	badge?: string;
	bullets: ResumeBullet[];
	tags: string[];
};

export type Certification = {
	name: string;
	issuer: string;
	date: string;
};

export const resumeSummary =
	"Career timeline from mechanical systems engineering and frontend development into cybersecurity.";

export const resumeEntries: ResumeEntry[] = [
	{
		id: "cfci-cck",
		role: "Cybersecurity Career Kickstart+ (CCK+) Defence Course",
		organisation: "Centre for Cybersecurity Institute (CFCI)",
		dates: "Apr 2026 – Dec 2026",
		icon: "shield",
		featured: true,
		badge: "Cybersecurity Pivot",
		bullets: [
			{
				text: "Hands-on blue-team career-conversion programme under the SkillsFuture Career Transition Programme (SCTP), delivered with Ngee Ann Polytechnic.",
			},
			{
				text: "Focused on SOC detection engineering, incident response, Windows forensics, and MITRE ATT&CK-mapped analysis.",
			},
			{
				text: "Capstone:",
				href: "https://labs.codebykevin.dev/fin7-breach-lab/",
				linkLabel: "FIN7 Breach Lab",
			},
		],
		tags: [
			"SOC Detection",
			"Incident Response",
			"Windows Forensics",
			"MITRE ATT&CK",
		],
	},
	{
		id: "wpp-production",
		role: "Frontend Developer",
		organisation: "WPP Production",
		dates: "Aug 2024 – Present",
		icon: "globe",
		bullets: [
			{
				text: "Regional web localisation and frontend delivery for enterprise websites across Southeast Asia.",
			},
			{
				text: "Built internal automation tooling (Python scripts and browser/workflow utilities) to reduce repetitive QA and streamline branch management.",
			},
		],
		tags: ["Frontend", "Localisation", "Automation"],
	},
	{
		id: "ssunsu",
		role: "Frontend Engineer",
		organisation: "SSUNSU Singapore",
		dates: "Feb 2023 – Present · Freelance from Aug 2024",
		icon: "store",
		bullets: [
			{
				text: "Built and maintained storefront frontend experiences, focusing on page-load performance and maintainable UI architecture.",
			},
			{
				text: "Introduced automated regression testing via GitHub Actions; transitioned to ongoing freelance engineering support in Aug 2024.",
			},
		],
		tags: ["Frontend", "Performance", "GitHub Actions"],
	},
	{
		id: "aox",
		role: "IT Support Specialist",
		organisation: "AOX Singapore",
		dates: "Dec 2022 – Jun 2023",
		icon: "server",
		bullets: [
			{
				text: "Handled day-to-day IT operations, endpoint troubleshooting, and technical support across teams.",
			},
		],
		tags: ["IT Operations", "Endpoint Support"],
	},
	{
		id: "st-engineering",
		role: "Mechanical Systems Engineer",
		organisation: "ST Engineering Aerospace",
		dates: "Sep 2021 – Oct 2022",
		icon: "plane",
		bullets: [
			{
				text: "Worked on mechanical systems engineering in aerospace operations before transitioning into software engineering and cybersecurity.",
			},
		],
		tags: ["Mechanical Systems", "Aerospace"],
	},
	{
		id: "sutd-smu",
		role: "BEng (Engineering Product Development) & Bachelor of Business Management",
		organisation: "SUTD & SMU",
		dates: "May 2017 – Aug 2021",
		icon: "graduation",
		bullets: [
			{
				text: "Awarded the SUTD-SMU Dual Degree Programme Scholarship.",
			},
		],
		tags: ["Dual Degree", "Scholarship"],
	},
];

export const certifications: Certification[] = [
	{
		name: "ISC2 Certified in Cybersecurity (CC)",
		issuer: "ISC2",
		date: "Jul 2026",
	},
];
