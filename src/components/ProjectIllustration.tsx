import type { ReactNode } from "react";

// Drawn previews for private systems. Everything shown here is invented sample data.
export type IllustrationKind = "building" | "approval" | "quotation" | "assistant" | "operations";

const mint = "#6ee7b7";
const sky = "#38bdf8";
const amber = "#fbbf24";
const bg = "#0b1220";
const panel = "#172033";
const line = "#2b3850";
const muted = "#93a4bd";
const text = "#e8eef7";

type TProps = { x: number; y: number; s?: number; c?: string; b?: boolean; a?: "start" | "middle" | "end"; children: ReactNode };
const T = ({ x, y, s = 11, c = text, b, a = "start", children }: TProps) => (
  <text x={x} y={y} fontSize={s} fill={c} fontWeight={b ? 600 : 400} textAnchor={a}>{children}</text>
);

const Box = ({ x, y, w, h, stroke = line, fill = panel, r = 10 }: { x: number; y: number; w: number; h: number; stroke?: string; fill?: string; r?: number }) => (
  <rect x={x} y={y} width={w} height={h} rx={r} fill={fill} stroke={stroke} />
);

const Pill = ({ x, y, w, color, children }: { x: number; y: number; w: number; color: string; children: ReactNode }) => (
  <>
    <rect x={x} y={y} width={w} height="18" rx="9" fill={color} opacity="0.18" />
    <T x={x + w / 2} y={y + 12.5} s={9.5} c={color} b a="middle">{children}</T>
  </>
);

const floors = [
  { name: "Level 1", y: 262, color: mint, value: 100, state: "Done" },
  { name: "Level 2", y: 218, color: mint, value: 100, state: "Done" },
  { name: "Level 3", y: 174, color: sky, value: 64, state: "On track" },
  { name: "Level 4", y: 130, color: amber, value: 28, state: "Behind" },
  { name: "Level 5", y: 86, color: "#64748b", value: 0, state: "Not started" },
];

const Building = () => (
  <>
    {floors.map(({ name, y, color, value, state }) => (
      <g key={name}>
        <path d={`M34 ${y + 18} L142 ${y + 54} L142 ${y + 26} L34 ${y - 10} Z`} fill={color} opacity="0.5" />
        <path d={`M142 ${y + 54} L250 ${y + 18} L250 ${y - 10} L142 ${y + 26} Z`} fill={color} opacity="0.3" />
        <path d={`M34 ${y - 10} L142 ${y - 46} L250 ${y - 10} L142 ${y + 26} Z`} fill={panel} stroke={color} strokeWidth="1.5" />
        <path d={`M88 ${y - 28} L196 ${y + 8} M196 ${y - 28} L88 ${y + 8}`} stroke={color} opacity="0.45" />
      </g>
    ))}
    <T x={290} y={64} s={13} b>Progress by floor</T>
    {[...floors].reverse().map(({ name, color, value, state }, i) => (
      <g key={name}>
        <Box x={290} y={78 + i * 50} w={246} h={42} />
        <T x={304} y={96 + i * 50} b>{name}</T>
        <Pill x={452} y={84 + i * 50} w={74} color={color === "#64748b" ? muted : color}>{state}</Pill>
        <rect x={304} y={108 + i * 50} width="186" height="5" rx="2.5" fill={line} />
        {value > 0 && <rect x={304} y={108 + i * 50} width={186 * value / 100} height="5" rx="2.5" fill={color} />}
        <T x={526} y={114 + i * 50} s={10} c={muted} a="end">{value}%</T>
      </g>
    ))}
  </>
);

const steps = [
  { role: "Direct manager", state: "Approved", done: true },
  { role: "Department head", state: "Approved", done: true },
  { role: "General manager", state: "In review", done: false },
  { role: "Human resources", state: "Waiting", done: false },
];

const Approval = () => (
  <>
    <Box x={24} y={48} w={216} h={272} />
    <T x={42} y={76} s={14} b>Annual leave</T>
    <T x={42} y={93} s={10} c={muted}>Sample request</T>
    {[["From", "4 May"], ["To", "15 May"], ["Working days", "10"], ["Replacement", "Assigned"]].map(([k, v], i) => (
      <g key={k}>
        <T x={42} y={126 + i * 34} c={muted}>{k}</T>
        <T x={222} y={126 + i * 34} b a="end">{v}</T>
        <path d={`M42 ${138 + i * 34} H222`} stroke={line} />
      </g>
    ))}
    <rect x="42" y="270" width="180" height="32" rx="8" fill={mint} />
    <T x={132} y={290} c="#0b1220" b a="middle">Track request</T>
    <T x={270} y={64} s={13} b>Approval route</T>
    <path d="M284 102 V294" stroke={line} strokeWidth="2" />
    <path d="M284 102 V230" stroke={mint} strokeWidth="2" />
    {steps.map(({ role, state, done }, i) => {
      const y = 102 + i * 64;
      const color = done ? mint : i === 2 ? amber : muted;
      return (
        <g key={role}>
          <circle cx="284" cy={y} r="13" fill={done ? mint : bg} stroke={color} strokeWidth="2" />
          {done ? (
            <path d={`M278 ${y} l4 4 l8 -8`} fill="none" stroke="#0b1220" strokeWidth="2.5" strokeLinecap="round" />
          ) : (
            <T x={284} y={y + 4} c={color} b a="middle">{i + 1}</T>
          )}
          <Box x={312} y={y - 24} w={224} h={48} stroke={i === 2 ? amber : line} />
          <T x={326} y={y + 4} s={12} b>{role}</T>
          <Pill x={456} y={y - 9} w={68} color={color}>{state}</Pill>
        </g>
      );
    })}
  </>
);

const Quotation = () => (
  <>
    <T x={24} y={64} s={13} b>Price builder</T>
    {[["Material cost", "100.00"], ["Supply rate", "+ 10%"], ["Installation rate", "+ 15%"], ["Fitting rate", "+ 5%"], ["Discount", "− 5%"], ["VAT", "+ 15%"]].map(([k, v], i) => (
      <g key={k}>
        <Box x={24} y={78 + i * 41} w={224} h={33} r={8} />
        <T x={38} y={99 + i * 41} c={muted}>{k}</T>
        <T x={234} y={99 + i * 41} c={i === 4 ? amber : text} b a="end">{v}</T>
      </g>
    ))}
    <path d="M260 186 h22 m-7 -7 l7 7 l-7 7" fill="none" stroke={mint} strokeWidth="2.5" strokeLinecap="round" />
    <rect x="296" y="46" width="240" height="282" rx="8" fill="#f8fafc" />
    <rect x="296" y="46" width="240" height="6" rx="3" fill="#10b981" />
    <T x={312} y={78} s={14} c="#0f172a" b>Quotation</T>
    <T x={520} y={78} s={14} c="#0f172a" b a="end">عرض سعر</T>
    <rect x="312" y="92" width="208" height="22" rx="4" fill="#e2e8f0" />
    <T x={320} y={107} s={10} c="#334155" b>Item</T>
    <T x={440} y={107} s={10} c="#334155" b a="middle">Qty</T>
    <T x={512} y={107} s={10} c="#334155" b a="end">Total</T>
    {[["Sample item A", "12", "1,200"], ["Sample item B", "4", "800"], ["Sample item C", "20", "2,000"]].map(([n, q, t], i) => (
      <g key={n}>
        <T x={320} y={136 + i * 28} s={10.5} c="#334155">{n}</T>
        <T x={440} y={136 + i * 28} s={10.5} c="#334155" a="middle">{q}</T>
        <T x={512} y={136 + i * 28} s={10.5} c="#334155" a="end">{t}</T>
        <path d={`M312 ${146 + i * 28} H520`} stroke="#e2e8f0" />
      </g>
    ))}
    <T x={400} y={228} s={10.5} c="#64748b">Subtotal</T>
    <T x={512} y={228} s={10.5} c="#334155" a="end">4,000</T>
    <T x={400} y={248} s={10.5} c="#64748b">VAT 15%</T>
    <T x={512} y={248} s={10.5} c="#334155" a="end">600</T>
    <rect x="390" y="262" width="130" height="30" rx="6" fill="#047857" />
    <T x={402} y={281} s={11} c="#ffffff" b>Total</T>
    <T x={512} y={281} s={11} c="#ffffff" b a="end">4,600</T>
  </>
);

const Assistant = () => (
  <>
    <Box x={24} y={48} w={334} h={278} />
    <rect x="146" y="64" width="196" height="34" rx="12" fill="#0369a1" />
    <T x={244} y={85} s={11} a="middle">How do I request annual leave?</T>
    <circle cx="50" cy="126" r="11" fill={mint} />
    <path d="M50 119 l2 5 l5 2 l-5 2 l-2 5 l-2 -5 l-5 -2 l5 -2 z" fill="#0b1220" />
    <rect x="70" y="112" width="250" height="78" rx="12" fill="#22304a" />
    <T x={84} y={133}>Open the leave form, choose your dates</T>
    <T x={84} y={150}>and send it to your manager.</T>
    <Pill x={84} y={162} w={128} color={mint}>Source: Leave policy</Pill>
    <rect x="182" y="204" width="160" height="34" rx="12" fill="#0369a1" />
    <T x={262} y={225} s={12} a="middle">كم مدة الإشعار المطلوبة؟</T>
    <rect x="40" y="282" width="302" height="30" rx="15" fill={bg} stroke={line} />
    <T x={56} y={301} c={muted}>Ask in Arabic or English</T>
    <circle cx="326" cy="297" r="10" fill={mint} />
    <path d="M322 297 h8 m-3 -3 l3 3 l-3 3" fill="none" stroke="#0b1220" strokeWidth="1.8" strokeLinecap="round" />
    <T x={380} y={64} s={13} b>Approved content</T>
    {["Leave policy", "IT support guide", "Medical insurance"].map((n, i) => (
      <g key={n}>
        <Box x={380} y={78 + i * 48} w={156} h={40} stroke={i === 0 ? mint : line} />
        <T x={394} y={102 + i * 48} b={i === 0} c={i === 0 ? text : muted}>{n}</T>
        {i === 0 && <circle cx="520" cy="98" r="4" fill={mint} />}
      </g>
    ))}
    <T x={380} y={248} s={13} b>For the admin</T>
    <Box x={380} y={262} w={156} h={64} stroke={amber} />
    <T x={394} y={284} b>1 new question</T>
    <T x={394} y={304} s={10} c={amber}>Add an answer</T>
  </>
);

const rooms = [4, 3, 4, 0, 2, 4, 3, 4];

const Operations = () => (
  <>
    {[["Cars", "24", mint], ["Homes", "8", sky], ["Bills due", "3", amber], ["Insured", "120", "#c4b5fd"]].map(([k, v, c], i) => (
      <g key={k}>
        <Box x={24 + i * 131} y={48} w={119} h={62} />
        <circle cx={40 + i * 131} cy={67} r="4" fill={c} />
        <T x={50 + i * 131} y={71} s={10.5} c={muted}>{k}</T>
        <T x={36 + i * 131} y={98} s={20} b>{v}</T>
      </g>
    ))}
    <Box x={24} y={124} w={272} h={202} />
    <T x={40} y={148} s={13} b>Housing: 24 of 32 beds used</T>
    {rooms.map((used, i) => {
      const x = 40 + (i % 4) * 62;
      const y = 164 + Math.floor(i / 4) * 78;
      return (
        <g key={i}>
          <rect x={x} y={y} width="54" height="66" rx="7" fill={bg} stroke={used ? line : amber} />
          <T x={x + 27} y={y + 17} s={9.5} c={used ? muted : amber} b a="middle">{used ? `Home ${i + 1}` : "Vacant"}</T>
          {[0, 1, 2, 3].map((bed) => (
            <rect key={bed} x={x + 11 + (bed % 2) * 18} y={y + 26 + Math.floor(bed / 2) * 16} width="14" height="11" rx="3" fill={bed < used ? mint : line} />
          ))}
        </g>
      );
    })}
    <Box x={308} y={124} w={228} h={84} />
    <T x={324} y={148} c={muted}>Cost per bed</T>
    <T x={520} y={148} b a="end">SAR 300</T>
    <T x={324} y={170} c={muted}>Cost per person</T>
    <T x={520} y={170} c={amber} b a="end">SAR 400</T>
    <T x={324} y={193} s={10} c={muted}>Vacant beds raise the real cost</T>
    <Box x={308} y={220} w={228} h={106} />
    <T x={324} y={243} s={13} b>Upcoming deadlines</T>
    {[["Car registration", "3 days", amber], ["Electricity bill", "7 days", mint], ["Home rent", "12 days", mint]].map(([k, v, c], i) => (
      <g key={k}>
        <T x={324} y={267 + i * 21} c={muted}>{k}</T>
        <T x={520} y={267 + i * 21} c={c} b a="end">{v}</T>
      </g>
    ))}
  </>
);

const previews: Record<IllustrationKind, { title: string; alt: string; Drawing: () => JSX.Element }> = {
  building: { title: "Site progress", alt: "a 3D building with each floor colored by progress", Drawing: Building },
  approval: { title: "Employee requests", alt: "a leave request with its four approval steps", Drawing: Approval },
  quotation: { title: "Quotations", alt: "pricing rates next to a finished bilingual quotation", Drawing: Quotation },
  assistant: { title: "Policy assistant", alt: "a chat answer with the policy it came from", Drawing: Assistant },
  operations: { title: "Administration", alt: "housing occupancy, cost per bed and upcoming deadlines", Drawing: Operations },
};

export const ProjectIllustration = ({ kind }: { kind: IllustrationKind }) => {
  const { title, alt, Drawing } = previews[kind];
  return (
    <figure>
      <svg
        viewBox="0 0 560 344"
        role="img"
        aria-label={`Illustrative preview: ${alt}`}
        className="w-full h-auto rounded-xl border border-white/10 shadow-2xl shadow-black/40 lg:rounded-r-none lg:border-r-0 font-sans"
      >
        <rect width="560" height="344" fill={bg} />
        <rect width="560" height="30" fill={panel} />
        <circle cx="20" cy="15" r="4" fill="#475569" />
        <circle cx="34" cy="15" r="4" fill="#475569" />
        <circle cx="48" cy="15" r="4" fill="#475569" />
        <T x={280} y={19} s={10.5} c={muted} a="middle">{title}</T>
        <Drawing />
      </svg>
      <figcaption className="mt-3 text-xs text-white/60">Illustrative preview with sample data</figcaption>
    </figure>
  );
};
