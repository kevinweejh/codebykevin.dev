import { Navigation } from "@/app/components/nav";
import {
	certifications,
	resumeEntries,
	resumeSummary,
} from "@/data/resume";
import { Metadata } from "next";
import { ResumeTimeline } from "./timeline";

export const metadata: Metadata = {
	title: "Resume",
	description:
		"Career timeline for Kevin Wee, from mechanical systems engineering and frontend development into cybersecurity.",
};

export default function ResumePage() {
	return (
		<div className="relative min-h-screen overflow-x-hidden bg-gradient-to-tl from-black via-zinc-900 to-black">
			<Navigation />
			<div className="mx-auto max-w-7xl px-6 pt-20 pb-20 lg:px-8 md:pt-24 lg:pt-32">
				<div className="max-w-2xl">
					<h1 className="font-display text-3xl font-bold tracking-tight text-zinc-100 sm:text-4xl">
						Resume
					</h1>
					<p className="mt-4 text-zinc-400">{resumeSummary}</p>
				</div>
				<div className="mt-8 h-px w-full bg-zinc-800" />

				<div className="mt-12 max-w-3xl">
					<ResumeTimeline entries={resumeEntries} />
				</div>

				<div className="mt-16 h-px w-full bg-zinc-800" />

				<section className="mt-12 max-w-3xl" aria-labelledby="certifications-heading">
					<h2
						id="certifications-heading"
						className="font-display text-2xl text-zinc-100 md:text-3xl"
					>
						Certifications
					</h2>
					<ul className="mt-8 space-y-6">
						{certifications.map((certification) => (
							<li
								key={certification.name}
								className="border-l border-zinc-800 pl-4 md:pl-6"
							>
								<p className="text-xs tracking-wide text-zinc-500 md:text-sm">
									{certification.date}
								</p>
								<h3 className="mt-2 break-words font-display text-xl text-zinc-100">
									{certification.name}
								</h3>
								<p className="mt-1 text-sm text-zinc-400">
									{certification.issuer}
								</p>
							</li>
						))}
					</ul>
				</section>
			</div>
		</div>
	);
}
