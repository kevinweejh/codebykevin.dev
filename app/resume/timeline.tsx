"use client";

import type { ResumeEntry, ResumeIcon } from "@/data/resume";
import {
	motion,
	useInView,
	useReducedMotion,
	useScroll,
	useTransform,
} from "framer-motion";
import {
	Globe,
	GraduationCap,
	Plane,
	Server,
	ShieldCheck,
	Store,
} from "lucide-react";
import { useEffect, useRef, useState } from "react";

const ICONS: Record<ResumeIcon, typeof ShieldCheck> = {
	shield: ShieldCheck,
	globe: Globe,
	store: Store,
	server: Server,
	plane: Plane,
	graduation: GraduationCap,
};

type RailMetrics = {
	top: number;
	height: number;
};

function TimelineNode({
	entry,
	lit,
	nodeRef,
}: {
	entry: ResumeEntry;
	lit: boolean;
	nodeRef?: (node: HTMLDivElement | null) => void;
}) {
	const Icon = ICONS[entry.icon];

	return (
		<div
			ref={nodeRef}
			className={`relative z-10 flex h-10 w-10 shrink-0 items-center justify-center rounded-full border bg-zinc-950 transition-all duration-500 md:h-12 md:w-12 ${
				lit
					? "border-zinc-300/80 text-zinc-100 shadow-[0_0_18px_rgba(244,244,245,0.22)]"
					: entry.featured
						? "border-zinc-500 text-zinc-300"
						: "border-zinc-800 text-zinc-500"
			}`}
		>
			{lit ? (
				<span
					aria-hidden="true"
					className="pointer-events-none absolute inset-[-6px] rounded-full bg-[radial-gradient(circle,rgba(244,244,245,0.18)_0%,transparent_70%)]"
				/>
			) : null}
			<Icon
				aria-hidden="true"
				strokeWidth={1.5}
				className="relative z-10 h-4 w-4 md:h-5 md:w-5"
			/>
		</div>
	);
}

function TimelineItem({
	entry,
	reduceMotion,
	isFirst,
	isLast,
	onFirstNode,
	onLastNode,
}: {
	entry: ResumeEntry;
	reduceMotion: boolean;
	isFirst: boolean;
	isLast: boolean;
	onFirstNode: (node: HTMLDivElement | null) => void;
	onLastNode: (node: HTMLDivElement | null) => void;
}) {
	const ref = useRef<HTMLElement>(null);
	const inView = useInView(ref, {
		once: true,
		amount: 0.35,
		margin: "0px 0px -12% 0px",
	});
	const lit = reduceMotion || inView;

	return (
		<article
			ref={ref}
			className={`relative grid grid-cols-[2.5rem_minmax(0,1fr)] gap-x-4 md:grid-cols-[3rem_minmax(0,1fr)] md:gap-x-8 ${
				isLast ? "" : "pb-14 md:pb-16"
			}`}
		>
			<TimelineNode
				entry={entry}
				lit={lit}
				nodeRef={(node) => {
					if (isFirst) onFirstNode(node);
					if (isLast) onLastNode(node);
				}}
			/>
			<div className="min-w-0 pt-0.5">
				<div className="flex flex-wrap items-center gap-x-3 gap-y-2">
					<p className="text-xs tracking-wide text-zinc-500 md:text-sm">
						{entry.dates}
					</p>
					{entry.badge ? (
						<span className="rounded-full border border-zinc-600 bg-zinc-900/80 px-2.5 py-0.5 text-[11px] font-medium tracking-wide text-zinc-200">
							{entry.badge}
						</span>
					) : null}
				</div>
				<h2 className="mt-2 break-words font-display text-xl text-zinc-100 md:text-2xl">
					{entry.role}
				</h2>
				<p className="mt-1 text-sm text-zinc-400 md:text-base">
					{entry.organisation}
				</p>
				<ul className="mt-4 space-y-2 text-sm leading-6 text-zinc-400 md:text-[15px]">
					{entry.bullets.map((bullet) => (
						<li key={`${entry.id}-${bullet.text}-${bullet.linkLabel ?? ""}`}>
							<span className="mr-2 text-zinc-600" aria-hidden="true">
								–
							</span>
							{bullet.text}
							{bullet.href && bullet.linkLabel ? (
								<>
									{" "}
									<a
										href={bullet.href}
										target="_blank"
										rel="noopener noreferrer"
										className="text-zinc-200 underline decoration-zinc-600 underline-offset-4 duration-200 hover:text-white hover:decoration-zinc-300"
									>
										{bullet.linkLabel}
									</a>
								</>
							) : null}
						</li>
					))}
				</ul>
				{entry.tags.length > 0 ? (
					<ul className="mt-4 flex flex-wrap gap-2">
						{entry.tags.map((tag) => (
							<li
								key={tag}
								className="rounded-full border border-zinc-800 px-2.5 py-0.5 text-xs text-zinc-500"
							>
								{tag}
							</li>
						))}
					</ul>
				) : null}
			</div>
		</article>
	);
}

export function ResumeTimeline({ entries }: { entries: ResumeEntry[] }) {
	const containerRef = useRef<HTMLDivElement>(null);
	const firstNodeRef = useRef<HTMLDivElement | null>(null);
	const lastNodeRef = useRef<HTMLDivElement | null>(null);
	const reduceMotion = useReducedMotion() === true;
	const [rail, setRail] = useState<RailMetrics>({ top: 20, height: 0 });

	const { scrollYProgress } = useScroll({
		target: containerRef,
		offset: ["start 0.28", "end 0.72"],
	});
	const scaleY = useTransform(scrollYProgress, [0, 1], [0, 1]);

	useEffect(() => {
		const container = containerRef.current;
		if (!container) return;

		const measure = () => {
			const first = firstNodeRef.current;
			const last = lastNodeRef.current;
			if (!first || !last) return;

			const containerBox = container.getBoundingClientRect();
			const firstBox = first.getBoundingClientRect();
			const lastBox = last.getBoundingClientRect();
			const top = firstBox.top - containerBox.top + firstBox.height / 2;
			const bottom = lastBox.top - containerBox.top + lastBox.height / 2;

			setRail({
				top,
				height: Math.max(bottom - top, 0),
			});
		};

		measure();

		const observer = new ResizeObserver(measure);
		observer.observe(container);
		window.addEventListener("resize", measure);

		return () => {
			observer.disconnect();
			window.removeEventListener("resize", measure);
		};
	}, [entries.length]);

	return (
		<div ref={containerRef} className="relative">
			<div
				aria-hidden="true"
				className="absolute left-5 w-px -translate-x-1/2 bg-zinc-800 md:left-6"
				style={{ top: rail.top, height: rail.height }}
			/>
			{reduceMotion ? (
				<div
					aria-hidden="true"
					className="absolute left-5 w-px -translate-x-1/2 bg-gradient-to-b from-zinc-100 via-zinc-300 to-zinc-500 shadow-[0_0_10px_rgba(244,244,245,0.35)] md:left-6"
					style={{ top: rail.top, height: rail.height }}
				/>
			) : (
				<motion.div
					aria-hidden="true"
					className="absolute left-5 w-px origin-top -translate-x-1/2 bg-gradient-to-b from-zinc-100 via-zinc-300 to-zinc-500 shadow-[0_0_10px_rgba(244,244,245,0.35)] md:left-6"
					style={{
						top: rail.top,
						height: rail.height,
						scaleY,
					}}
				/>
			)}
			<div className="relative">
				{entries.map((entry, index) => (
					<TimelineItem
						key={entry.id}
						entry={entry}
						reduceMotion={reduceMotion}
						isFirst={index === 0}
						isLast={index === entries.length - 1}
						onFirstNode={(node) => {
							firstNodeRef.current = node;
						}}
						onLastNode={(node) => {
							lastNodeRef.current = node;
						}}
					/>
				))}
			</div>
		</div>
	);
}
