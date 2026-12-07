import { useState } from "react";

type StackItem = {
	label: string;
	bg: string;
	color: string;
};

type Tab = {
	id: string;
	label: string;
	items: StackItem[];
};

// TODO: Swap each <Badge> for a real SVG
const TABS: Tab[] = [
	{
		id: "languages",
		label: "Languages and Frameworks",
		items: [
			{ label: "JS", bg: "#f7df1e", color: "#111" },
			{ label: "TS", bg: "#3178c6", color: "#fff" },
			{ label: "Node.js", bg: "#339933", color: "#fff" },
			{ label: "SQL", bg: "#1a1a1a", color: "#fff" },
			{ label: "React", bg: "#61dafb", color: "#09344a" },
			{ label: "React Native", bg: "#1c1f24", color: "#61dafb" },
			{ label: "Next.js", bg: "#111111", color: "#fff" },
			{ label: "Astro", bg: "#17191e", color: "#fff" },
			{ label: "Python", bg: "#3776ab", color: "#fff" },
			{ label: "Kotlin", bg: "#7f52ff", color: "#fff" },
			{ label: "Java", bg: "#5382a1", color: "#fff" },
			{ label: "Spring", bg: "#6db33f", color: "#fff" },
			{ label: "Flutter", bg: "#027dfd", color: "#fff" },
		],
	},
	{
		id: "infra",
		label: "Database and Infra",
		items: [
			{ label: "MySQL", bg: "#00758F", color: "#fff" },
			{ label: "PostgreSQL", bg: "#336791", color: "#fff" },
			{ label: "MongoDB", bg: "#47A248", color: "#fff" },
		],
	},
	{
		id: "design",
		label: "Design/CMS Tools",
		items: [
			{
				label: "Canva",
				bg: "linear-gradient(135deg, #00C4CC, #7D2AE8)",
				color: "#fff",
			},
			{ label: "Figma", bg: "#F24E1E", color: "#fff" },
		],
	},
	{
		id: "ai",
		label: "AI Integration & Tools",
		items: [
			{ label: "Claude", bg: "#D97757", color: "#fff" },
			{ label: "GitHub CoPilot", bg: "#24292F", color: "#fff" },
			{ label: "ChatGPT", bg: "#10A37F", color: "#fff" },
			{
				label: "Google Gemini",
				bg: "linear-gradient(135deg, #4285F4, #9B72CB, #D96570)",
				color: "#fff",
			},
		],
	},
];

function Badge({ item }: { item: StackItem }) {
	return (
		<span
			className="badge"
			style={{ background: item.bg, color: item.color }}
		>
			{item.label}
			<style>{`
        .badge {
          display: inline-flex;
          align-items: center;
          justify-content: center;
          padding: 10px 16px;
          border-radius: 8px;
          font-family: 'Space Mono', monospace;
          font-size: 13px;
          font-weight: 700;
          white-space: nowrap;
        }
      `}</style>
		</span>
	);
}

export default function TechStack() {
	const [activeTab, setActiveTab] = useState(TABS[0].id);
	const current = TABS.find((t) => t.id === activeTab) ?? TABS[0];

	return (
		<div className="techstack">
			<div className="flex flex-wrap gap-[28px] mb-[36px] border-b border-b-[var(--muted/60)] w-fit">
				{TABS.map((tab) => (
					<button
						key={tab.id}
						className={`tab ${tab.id === activeTab ? "active" : ""}`}
						onClick={() => setActiveTab(tab.id)}
					>
						{tab.label}
					</button>
				))}
			</div>

			<div className="badges">
				{current.items.map((item) => (
					<Badge key={item.label} item={item} />
				))}
			</div>

			<style>{`
        .tabs {
          display: flex;
          gap: 28px;
          margin-bottom: 36px;
          flex-wrap: wrap;
        }
        .tab {
          background: none;
          border: none;
          font-family: 'Inter', sans-serif;
          font-size: 14px;
          color: #666;
          cursor: pointer;
          padding: 0 0 6px;
          border-bottom: 2px solid transparent;
        }
        .tab.active {
          color: #1a1a1a;
          font-weight: 600;
          border-bottom-color: #1a1a1a;
        }
        .badges {
          display: flex;
          flex-wrap: wrap;
          gap: 14px;
        }
      `}</style>
		</div>
	);
}
