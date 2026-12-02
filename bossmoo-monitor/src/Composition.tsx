import React from "react";
import {
  AbsoluteFill,
  Audio,
  Img,
  Sequence,
  interpolate,
  spring,
  staticFile,
  useCurrentFrame,
  useVideoConfig,
  Easing,
} from "remotion";
import { loadFont as loadKanit } from "@remotion/google-fonts/Kanit";

const { fontFamily: kanit } = loadKanit("normal", {
  weights: ["500", "700", "800"],
  subsets: ["thai", "latin"],
});

export const FPS = 30;
export const DURATION = 900; // 30 s

// TikTok UI covers roughly the right 16% and bottom 19% of the frame.
const SAFE_RIGHT = 180;
const SAFE_BOTTOM = 370;
const ORANGE = "#ec5f22";
const INK = "#16181d";

// Scene timing in frames, matched to the voiceover lines in public/vo.
export const SCENES = [
  { from: 0, len: 102, vo: "vo1.mp3", text: "นั่งหน้าจอทั้งวัน ปวดตา ปวดคอ ใช่ไหมครับ" },
  { from: 102, len: 138, vo: "vo2.mp3", text: "บอสหมูเปลี่ยนมาใช้จอ MSI PRO 25 นิ้วตัวนี้เลยครับ" },
  { from: 240, len: 150, vo: "vo3.mp3", text: "มีโหมดถนอมสายตา EyesErgo ทำงานยาวๆ ก็สบายตาขึ้น" },
  { from: 390, len: 150, vo: "vo4.mp3", text: "ขาตั้งปรับความสูงได้ ตั้งให้พอดีระดับสายตา คอไม่ต้องก้ม" },
  { from: 540, len: 180, vo: "vo5.mp3", text: "จอ IPS สีสวยทุกมุมมอง แถม 144Hz เล่นเกมก็ลื่น" },
  { from: 720, len: 180, vo: "vo6.mp3", text: "คุ้มขนาดนี้ กดตะกร้าด้านล่าง ดูราคาได้เลยครับ" },
] as const;

export type Props = { mascot: string };

/* ---------- shared pieces ---------- */

const usePop = (delay = 0, damping = 12) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  return spring({ frame: frame - delay, fps, config: { damping, mass: 0.7 } });
};

const Headline: React.FC<{ lines: { t: string; hi?: boolean }[]; top?: number; dark?: boolean }> = ({
  lines,
  top = 230,
  dark,
}) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  return (
    <div
      style={{
        position: "absolute",
        top,
        left: 60,
        right: SAFE_RIGHT,
        display: "flex",
        flexDirection: "column",
        alignItems: "flex-start",
        gap: 14,
        fontFamily: kanit,
      }}
    >
      {lines.map((l, i) => {
        const s = spring({ frame: frame - 4 - i * 6, fps, config: { damping: 13 } });
        return (
          <div
            key={i}
            style={{
              fontSize: l.hi ? 92 : 78,
              fontWeight: 800,
              lineHeight: 1.25,
              padding: "4px 26px 10px",
              borderRadius: 18,
              color: l.hi ? "#fff" : dark ? "#fff" : INK,
              background: l.hi ? ORANGE : dark ? "rgba(0,0,0,.55)" : "rgba(255,255,255,.92)",
              boxShadow: "0 10px 30px rgba(0,0,0,.18)",
              transform: `translateX(${(1 - s) * -80}px) scale(${0.8 + 0.2 * s})`,
              transformOrigin: "left center",
              opacity: s,
            }}
          >
            {l.t}
          </div>
        );
      })}
    </div>
  );
};

const Subtitle: React.FC<{ text: string }> = ({ text }) => {
  const frame = useCurrentFrame();
  const o = interpolate(frame, [0, 6], [0, 1], { extrapolateRight: "clamp" });
  return (
    <div
      style={{
        position: "absolute",
        bottom: SAFE_BOTTOM + 20,
        left: 60,
        right: SAFE_RIGHT,
        display: "flex",
        justifyContent: "center",
        opacity: o,
      }}
    >
      <div
        style={{
          fontFamily: kanit,
          fontWeight: 600,
          fontSize: 46,
          lineHeight: 1.35,
          color: "#fff",
          textAlign: "center",
          background: "rgba(10,12,16,.72)",
          padding: "10px 26px 14px",
          borderRadius: 14,
        }}
      >
        {text}
      </div>
    </div>
  );
};

/** Boss Moo. Uses the mascot image when given; otherwise a labelled placeholder. */
const Mascot: React.FC<{
  src: string;
  x: number;
  width: number;
  delay?: number;
  flip?: boolean;
  bottom?: number;
}> = ({ src, x, width, delay = 0, flip, bottom = SAFE_BOTTOM - 120 }) => {
  const frame = useCurrentFrame();
  const s = usePop(delay, 10);
  const bob = Math.sin((frame - delay) / 7) * 6;
  const style: React.CSSProperties = {
    position: "absolute",
    left: x,
    bottom,
    width,
    transform: `translateY(${(1 - s) * 500 + bob}px) scaleX(${flip ? -1 : 1})`,
    filter: "drop-shadow(0 18px 30px rgba(0,0,0,.35))",
  };
  if (src) return <Img src={staticFile(src)} style={style} />;
  return (
    <div style={{ ...style, aspectRatio: "0.92", display: "grid", placeItems: "center" }}>
      <svg viewBox="0 0 200 220" style={{ width: "100%", height: "100%" }}>
        <path d="M20 220 C24 150 60 128 100 128 C140 128 176 150 180 220 Z" fill="#2b2420" />
        <path d="M86 128 L100 160 L114 128 Z" fill="#fff" />
        <ellipse cx="100" cy="78" rx="60" ry="56" fill="#f4a3b4" />
        <ellipse cx="100" cy="92" rx="20" ry="14" fill="#e98097" />
        <rect x="58" y="58" width="84" height="18" rx="8" fill="#1b1b1b" />
      </svg>
      <div
        style={{
          position: "absolute",
          top: 0,
          fontFamily: kanit,
          fontSize: 26,
          background: "#fff",
          color: INK,
          padding: "0 10px",
          borderRadius: 6,
        }}
      >
        บอสหมู (รอไฟล์)
      </div>
    </div>
  );
};

const LightBg: React.FC = () => (
  <AbsoluteFill style={{ background: "radial-gradient(120% 80% at 50% 40%, #ffffff 0%, #eef1f4 60%, #dfe5ea 100%)" }} />
);

/** Product photo on light background; multiply blends its white backdrop away. */
const Product: React.FC<{
  src: string;
  top: number;
  width: number;
  scale?: number;
  originX?: string;
  originY?: string;
  x?: number;
  y?: number;
}> = ({ src, top, width, scale = 1, originX = "50%", originY = "50%", x = 0, y = 0 }) => (
  <Img
    src={staticFile(src)}
    style={{
      position: "absolute",
      top,
      left: (1080 - width) / 2,
      width,
      mixBlendMode: "multiply",
      transform: `translate(${x}px, ${y}px) scale(${scale})`,
      transformOrigin: `${originX} ${originY}`,
    }}
  />
);

/* ---------- scenes ---------- */

const S1Hook: React.FC<Props> = ({ mascot }) => {
  const frame = useCurrentFrame();
  const shake = frame < 40 ? Math.sin(frame * 1.7) * 6 : 0;
  const glare = 0.55 + 0.25 * Math.sin(frame / 3);
  return (
    <AbsoluteFill style={{ background: "linear-gradient(170deg,#2c3038 0%,#121418 100%)" }}>
      {/* harsh old-monitor glare */}
      <div
        style={{
          position: "absolute",
          top: 620,
          left: 250,
          width: 580,
          height: 360,
          borderRadius: 16,
          background: "#cfe6ff",
          opacity: glare,
          boxShadow: "0 0 160px 60px rgba(160,200,255,.45)",
          border: "18px solid #0b0c0f",
        }}
      />
      <div style={{ position: "absolute", inset: 0, transform: `translateX(${shake}px)` }}>
        <Mascot src={mascot} x={190} width={700} />
      </div>
      <Headline dark lines={[{ t: "นั่งหน้าจอทั้งวัน" }, { t: "ปวดตา ปวดคอ?", hi: true }]} />
    </AbsoluteFill>
  );
};

const S2Reveal: React.FC<Props> = ({ mascot }) => {
  const frame = useCurrentFrame();
  const s = usePop(4, 14);
  const drift = interpolate(frame, [0, 138], [1, 1.06]);
  return (
    <AbsoluteFill>
      <LightBg />
      <div style={{ position: "absolute", inset: 0, transform: `translateX(${(1 - s) * 900}px)` }}>
        <Product src="1.jpg" top={560} width={1000} scale={drift} x={40} />
      </div>
      <Mascot src={mascot} x={-70} width={520} delay={14} />
      <Headline lines={[{ t: "MSI PRO 25 นิ้ว", hi: true }, { t: "สีขาว · FHD 1920×1080" }]} />
    </AbsoluteFill>
  );
};

const S3Eyes: React.FC = () => {
  const frame = useCurrentFrame();
  const z = interpolate(frame, [0, 60], [1, 2.4], { extrapolateRight: "clamp", easing: Easing.inOut(Easing.cubic) });
  const blue = interpolate(frame, [30, 110], [0.45, 0], { extrapolateLeft: "clamp", extrapolateRight: "clamp" });
  const ring = usePop(60, 9);
  return (
    <AbsoluteFill>
      <LightBg />
      <Product src="1.jpg" top={620} width={1000} scale={z} originX="45%" originY="85%" />
      <AbsoluteFill style={{ background: "#3d7bff", opacity: blue, mixBlendMode: "multiply" }} />
      <div
        style={{
          position: "absolute",
          top: 770,
          left: 330,
          width: 330,
          height: 330,
          borderRadius: "50%",
          border: `10px solid ${ORANGE}`,
          transform: `scale(${ring})`,
          opacity: ring,
        }}
      />
      <Headline lines={[{ t: "EyesErgo", hi: true }, { t: "ถนอมสายตา" }, { t: "ลดแสงสีฟ้า" }]} />
    </AbsoluteFill>
  );
};

const Arrow: React.FC<{ dir: "up" | "down"; x: number; y: number; o: number }> = ({ dir, x, y, o }) => (
  <svg
    viewBox="0 0 100 140"
    style={{ position: "absolute", left: x, top: y, width: 90, opacity: o, transform: dir === "down" ? "rotate(180deg)" : undefined }}
  >
    <path d="M50 0 L95 55 L65 55 L65 140 L35 140 L35 55 L5 55 Z" fill={ORANGE} />
  </svg>
);

const S4Height: React.FC<Props> = ({ mascot }) => {
  const frame = useCurrentFrame();
  const lift = Math.sin((frame / 150) * Math.PI * 2 - Math.PI / 2) * 70 + 0;
  const o = interpolate(frame, [8, 20], [0, 1], { extrapolateRight: "clamp" });
  return (
    <AbsoluteFill>
      <LightBg />
      <Product src="2.jpg" top={520} width={1100} y={-lift} x={-150} />
      <Arrow dir="up" x={170} y={640} o={o * (lift < 0 ? 1 : 0.35)} />
      <Arrow dir="down" x={170} y={900} o={o * (lift >= 0 ? 1 : 0.35)} />
      <Mascot src={mascot} x={520} width={520} delay={10} flip />
      <Headline lines={[{ t: "ปรับสูง-ต่ำได้", hi: true }, { t: "คอไม่ต้องก้ม" }]} />
    </AbsoluteFill>
  );
};

const Badge: React.FC<{ big: string; small: string; delay: number; top: number }> = ({ big, small, delay, top }) => {
  const s = usePop(delay, 9);
  return (
    <div
      style={{
        position: "absolute",
        top,
        left: 60,
        fontFamily: kanit,
        background: INK,
        color: "#fff",
        borderRadius: 24,
        padding: "12px 34px 18px",
        transform: `scale(${s})`,
        transformOrigin: "left center",
        boxShadow: "0 14px 36px rgba(0,0,0,.25)",
      }}
    >
      <div style={{ fontSize: 110, fontWeight: 800, lineHeight: 1.05, color: "#ffb37f" }}>{big}</div>
      <div style={{ fontSize: 42, fontWeight: 500 }}>{small}</div>
    </div>
  );
};

const S5Specs: React.FC = () => {
  const frame = useCurrentFrame();
  const z = interpolate(frame, [0, 180], [1.0, 1.18]);
  const pan = interpolate(frame, [0, 180], [60, -40]);
  return (
    <AbsoluteFill>
      <LightBg />
      <Product src="4.jpg" top={700} width={1040} scale={z} x={pan} />
      <Badge big="IPS" small="สีสวย มุมมอง 178°" delay={6} top={220} />
      <Badge big="144Hz" small="เล่นเกมลื่น" delay={70} top={470} />
    </AbsoluteFill>
  );
};

const S6Cta: React.FC<Props> = ({ mascot }) => {
  const frame = useCurrentFrame();
  const pulse = 1 + 0.05 * Math.sin(frame / 4);
  const a = usePop(40, 10);
  return (
    <AbsoluteFill>
      <LightBg />
      <Product src="1.jpg" top={520} width={760} />
      <Mascot src={mascot} x={250} width={600} delay={4} />
      <Headline lines={[{ t: "กดตะกร้าเลย!", hi: true }, { t: "ดูราคาในตะกร้า" }]} top={200} />
      {/* arrow toward TikTok's product basket, bottom-left */}
      <div
        style={{
          position: "absolute",
          left: 70,
          bottom: SAFE_BOTTOM - 170,
          transform: `scale(${a * pulse}) rotate(200deg)`,
          transformOrigin: "center",
        }}
      >
        <svg viewBox="0 0 100 140" style={{ width: 120 }}>
          <path d="M50 0 L95 55 L65 55 L65 140 L35 140 L35 55 L5 55 Z" fill="#f7c531" stroke={INK} strokeWidth="5" />
        </svg>
      </div>
    </AbsoluteFill>
  );
};

/* ---------- main ---------- */

export const BossMooMonitor: React.FC<Props> = ({ mascot }) => {
  const frame = useCurrentFrame();
  const scenes = [
    <S1Hook mascot={mascot} />,
    <S2Reveal mascot={mascot} />,
    <S3Eyes />,
    <S4Height mascot={mascot} />,
    <S5Specs />,
    <S6Cta mascot={mascot} />,
  ];
  return (
    <AbsoluteFill style={{ background: "#fff" }}>
      <Audio
        src={staticFile("music.wav")}
        volume={(f) => interpolate(f, [0, 15, 870, 900], [0, 0.22, 0.22, 0], { extrapolateRight: "clamp" })}
      />
      {SCENES.map((s, i) => (
        <Sequence key={i} from={s.from} durationInFrames={s.len} premountFor={15}>
          {/* quick flash-in so cuts feel snappy */}
          <AbsoluteFill
            style={{
              opacity: i === 0 ? 1 : interpolate(frame - s.from, [0, 5], [0.4, 1], { extrapolateRight: "clamp" }),
            }}
          >
            {scenes[i]}
          </AbsoluteFill>
          <Sequence from={6}>
            <Audio src={staticFile(`vo/${s.vo}`)} volume={1} />
            <Subtitle text={s.text} />
          </Sequence>
        </Sequence>
      ))}
    </AbsoluteFill>
  );
};
