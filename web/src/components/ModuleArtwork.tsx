import "./ModuleArtwork.css";

/** 市场首页装饰，画布留白也用于容纳羽毛笔的行程。 */
export function ModuleArtwork() {
  return <div className="module-artwork" aria-hidden="true">
    <svg viewBox="0 0 360 260" fill="none" stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" focusable="false">
      <Stardust />
      <Book />
      <MoonChart />
      <Writing />
    </svg>
  </div>;
}

function Book() {
  return <>
    {/* 封皮、书脊与书口 */}
    <ellipse cx="151" cy="212" rx="124" ry="6" fill="currentColor" stroke="none" opacity=".08" />
    <path fill="var(--cover)" strokeWidth="2.8" d="M36 92Q37 88 42 87Q107 75 155 107Q209 74 273 78Q278 78 279 83L290 183Q291 189 285 189C235 185 193 198 164 216Q152 229 135 219C100 200 69 193 20 197Q14 198 15 192Z" />
    <path stroke="var(--trim)" strokeWidth="1.6" d="M20 186l-1 8 13-1M273 184l13 .5-1-9M139 214q11 7 20-1" />
    <path fill="var(--page-edge)" strokeWidth="2.2" d="M42 88Q89 70 155 105Q208 71 269 76L283 179C239 175 193 186 157 210Q150 215 142 211C100 191 69 185 22 190Z" />
    <path strokeWidth="1.15" d="M34 185q21-3 37 0m33 4q20 5 31 12m31-1q14-10 33-15m26-7q23-5 48-4" />
    <path fill="var(--sand)" strokeWidth="1.7" d="M45 82Q94 65 155 103Q201 64 266 70L279 171C235 168 189 182 149 208C115 187 68 178 26 182Z" />
    {/* 缎带从两页之间垂下 */}
    <path fill="var(--copper)" strokeWidth="2" d="M81 178c-1 18-5 34-17 50l15-5 6 11c10-16 14-32 15-52Z" />
    <path fill="currentColor" stroke="none" opacity=".24" d="M82 178l17 4-1 10-17-5Z" />
    <path stroke="var(--trim)" strokeWidth="1.4" d="M85 199l2 7-5 5-1-7Z" />

    {/* 摊开的纸页 */}
    <path strokeWidth="2.7" fill="var(--surface)" d="M155 103C133 85 97 70 54 74Q49 74 48 80C44 107 37 143 30 172Q29 177 34 176C75 172 118 185 149 203C177 182 227 161 271 165Q276 166 275 161C269 130 264 94 262 68Q262 64 257 64C215 63 178 81 155 103Z" />
    <path fill="var(--sand)" stroke="none" d="M125 86q18 9 30 18 14-14 35-25c-23 17-24 43-27 68l-5 48-9 6-15-8c10-70 11-90-9-107Z" />
    <path fill="currentColor" stroke="none" d="M154 103q-6 50-6.4 99l2.8.7q.6-40 6-100Z" />
    <path strokeWidth="1.25" d="M143 186q-1-23 2-39m14-40c5-6 13-12 23-17M53 94l2-12q10-2 21-1m163-9q9-2 16-1l1 10M38 166l2-8m216-1 10 .3-2-9" />
    <path strokeWidth="1.4" d="M191 105l10-5m4-3 2-5 6 .5-3 5ZM217 93l11-3" />
  </>;
}

function MoonChart() {
  return <g transform="matrix(.99 .2 -.16 .96 95 128)">
    <circle r="28" strokeWidth="1.6" strokeDasharray="37 7" transform="rotate(7)" />
    <circle r="23" strokeWidth="1.2" strokeDasharray="1 4.2" />
    <path strokeWidth="1.6" d="M0-34v12M0 23v10M-34 0h11M23 0h11" />
    <path fill="var(--copper)" strokeWidth="1.6" d="M-2-15C-11-4-1 10 13 7C5 24-20 15-16-3Q-13-14-2-15Z" />
    <path fill="currentColor" stroke="none" d="M9-17Q10-9 17-8Q10-7 9 1Q8-7 1-8Q8-9 9-17Z" />
    <path fill="currentColor" stroke="none" d="M-35-24q1 5 5 6-4 1-5 6-1-5-5-6 4-1 5-6Zm68 36q1 5 4 6-3 1-4 6-1-5-4-6 3-1 4-6Z" />
    <path strokeWidth="1.8" d="M-34 41q12-3 21-1m5-1 4-3 5 4-5 3ZM7 40q8-1 24 1" />
  </g>;
}

// 笔画使用相对坐标。笔尖和墨迹共用曲线及起止时间，抬笔换行时只移动笔尖。
const inkLines = [
  { at: "176 129", stroke: "c6-7 7-9 11-6s8-2 10-8c1-5-6-1-4 3s10-5 14-4 4 3 10-2 8-4 12-3l10-2", times: "0;0.08;0.26;1" },
  { at: "174 151", stroke: "c6-4 8-12 13-9s7 2 12-3 8-6 12-4 9-5 11-9c2-5-6-2-4 3s9-2 14-1l12 1", times: "0;0.30;0.48;1" },
  { at: "172 172", stroke: "c4-6 10-11 13-8s7 2 11-2 9-8 14-6l9 2", times: "0;0.52;0.68;1" },
];
const writingLoop = { dur: "10s", repeatCount: "indefinite" };
const penMotion = { ...writingLoop, additive: "sum", calcMode: "linear", keyPoints: "0;0;1;1" } as const;

function Writing() {
  return <>
    <g stroke="var(--accent)" strokeWidth="2.4" strokeLinecap="butt" strokeDasharray="1 2">
      <animate {...writingLoop} attributeName="opacity" values="1;1;0;0" keyTimes="0;0.88;0.96;1" />
      {inkLines.map(({ at, stroke, times }) => (
        <path key={at} pathLength="1" d={`M${at}${stroke}`}>
          <animate {...writingLoop} attributeName="stroke-dashoffset" values="1;1;0;0" keyTimes={times} />
        </path>
      ))}
    </g>
    <g transform={`translate(${inkLines[0].at})`}>
      {inkLines.map(({ at, stroke, times }) => (
        <animateMotion key={at} {...penMotion} path={`M0 0${stroke}`} keyTimes={times} />
      ))}
      {/* 依次叠加两次换行、收笔和回到首行的位移。 */}
      <animateMotion {...penMotion} path="M0 0q-50 -9 -65 44" keyTimes="0;0.26;0.30;1" />
      <animateMotion {...penMotion} path="M0 0q-52 -10 -72 43" keyTimes="0;0.48;0.52;1" />
      <animateMotion {...penMotion} path="M0 0q12 -13 22 -8" keyTimes="0;0.68;0.74;1" />
      <animateMotion {...penMotion} path="M0 0q-36 -44 -65 -21" keyTimes="0;0.92;1" keyPoints="0;0;1" />
      <Quill />
    </g>
  </>;
}

function Quill() {
  return <g strokeWidth="2.3">
    <animateTransform {...writingLoop} attributeName="transform" type="rotate"
      keyTimes="0;0.08;0.26;0.30;0.48;0.52;0.68;0.75;0.90;1"
      values="-5;-5;1;-5;1;-5;0;4;3;-5" />
    <path fill="var(--plume)" d="M13-24Q12-48 26-62L25-52C34-85 68-78 103-95Q95-72 78-64L69-62 78-60Q65-47 45-45L53-42Q46-36 30-33L35-31Q27-26 13-24Z" />
    <path fill="var(--copper)" stroke="none" d="M15-26Q39-66 101-93Q93-72 77-65L63-62 76-60Q64-48 41-45L51-42Q45-37 26-33L33-31Q26-27 15-26Z" />
    <path strokeWidth="1.2" d="M20-41l2-8m12-9q2-6 7-11m4 2 6-6m3 17 11-2M36-40l5-1" />
    <path stroke="none" fill="currentColor" d="M6-15Q30-66 93-89C51-69 33-58 10-12Z" />
    <path stroke="var(--trim)" strokeWidth="1.3" d="M27-38q10-14 23-23" />
    <path fill="var(--nib)" strokeWidth="1.9" d="M0 0l2-13 8-8 5 3-3 10Z" />
    <path strokeWidth="1.6" d="M1-1l5-8m2-11 8 5" />
    <circle cx="6" cy="-9" r="1.4" fill="currentColor" stroke="none" />
  </g>;
}

function Stardust() {
  return <g stroke="var(--accent)" fill="var(--accent)">
    <path className="book-spark" d="M107 22Q108 39 121 40Q108 41 107 58Q105 42 93 40Q105 38 107 22Z" />
    <path className="book-spark spark-two" d="M311 134Q312 147 321 148Q312 149 311 162Q310 149 301 148Q310 147 311 134Z" />
    <path className="book-spark spark-three" d="M60 41Q61 51 68 52Q61 53 60 63Q59 53 52 52Q59 51 60 41Z" />
    <path strokeWidth="1.6" d="M145 52v9m-4-5h8m176 120v6m-3-3h6" />
    <path stroke="none" d="M79 34a2 2 0 1 0 .1 0M86 56a1.4 1.4 0 1 0 .1 0M133 34a1 1 0 1 0 .1 0M303 174a1.8 1.8 0 1 0 .1 0M324 129a1.4 1.4 0 1 0 .1 0" />
  </g>;
}
