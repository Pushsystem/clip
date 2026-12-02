import React from "react";
import {
  AbsoluteFill,
  Audio,
  Composition,
  Easing,
  Sequence,
  interpolate,
  random,
  spring,
  staticFile,
  useCurrentFrame,
  useVideoConfig,
} from "remotion";
import { loadFont } from "@remotion/google-fonts/Kanit";

const { fontFamily } = loadFont("normal", {
  weights: ["400", "700", "900"],
  subsets: ["thai", "latin"],
});

const FPS = 30;
const INTRO = 3 * FPS;
const ITEM = 4 * FPS;
const FACT = 3 * FPS;
const OUTRO = 4 * FPS;

const RED = "#d7263d";
const GREEN = "#1b998b";
const GOLD = "#f6c453";
const CREAM = "#fff8ec";

type Song = { rank: number; title: string; year: string; line: string; color: string };

const SONGS: Song[] = [
  { rank: 5, title: "Black Mamba", year: "2020", line: "เพลงเดบิวต์ที่เปิดโลก KWANGYA", color: GREEN },
  { rank: 4, title: "Next Level", year: "2021", line: "ท่อนฮุคติดหู ร้องตามได้ทั้งปาร์ตี้", color: RED },
  { rank: 3, title: "Supernova", year: "2024", line: "พลังแรงระดับซูเปอร์โนวา", color: GREEN },
  { rank: 2, title: "Whiplash", year: "2024", line: "จังหวะเท่ ๆ ปลุกความมันส์รับปีใหม่", color: RED },
  { rank: 1, title: "Dreams Come True", year: "2021", line: "ปล่อยช่วงธันวาคม ฟีลฤดูหนาวสุด ๆ", color: GOLD },
];

const TOTAL = INTRO + ITEM * SONGS.length + FACT + OUTRO;

export const MyComposition = () => {
  return (
    <Composition
      id="AespaXmasCountdown"
      component={MyComponent}
      durationInFrames={TOTAL}
      fps={FPS}
      width={1080}
      height={1920}
    />
  );
};

const Snow: React.FC = () => {
  const frame = useCurrentFrame();
  const { width, height } = useVideoConfig();
  return (
    <AbsoluteFill>
      {new Array(90).fill(0).map((_, i) => {
        const size = 6 + random(`s${i}`) * 16;
        const speed = 1.5 + random(`v${i}`) * 3;
        const x0 = random(`x${i}`) * width;
        const y = ((random(`y${i}`) * (height + 100) + frame * speed) % (height + 100)) - 50;
        const x = x0 + Math.sin((frame + i * 20) / 25) * 25;
        return (
          <div
            key={i}
            style={{
              position: "absolute",
              left: x,
              top: y,
              width: size,
              height: size,
              borderRadius: "50%",
              background: "white",
              opacity: 0.35 + random(`o${i}`) * 0.55,
              filter: size > 16 ? "blur(1px)" : undefined,
            }}
          />
        );
      })}
    </AbsoluteFill>
  );
};

const Lights: React.FC = () => {
  const frame = useCurrentFrame();
  const colors = [RED, GOLD, GREEN, "#4ea8de"];
  const n = 11;
  return (
    <svg width={1080} height={220} style={{ position: "absolute", top: 0, left: 0 }}>
      <path d="M -20 40 Q 270 170 540 60 Q 810 -30 1100 90" stroke="#2d2d2d" strokeWidth={5} fill="none" />
      {new Array(n).fill(0).map((_, i) => {
        const t = i / (n - 1);
        const x = -20 + t * 1120;
        const y = t < 0.5 ? 40 + Math.sin(t * 2 * Math.PI) * 80 + 20 : 60 + Math.sin((t - 0.5) * 2 * Math.PI) * -60 + t * 30;
        const on = Math.floor(frame / 8 + i) % 3 !== 0;
        const c = colors[i % colors.length];
        return (
          <g key={i}>
            <circle cx={x} cy={y + 26} r={22} fill={c} opacity={on ? 0.35 : 0} />
            <ellipse cx={x} cy={y + 26} rx={11} ry={16} fill={c} opacity={on ? 1 : 0.45} />
          </g>
        );
      })}
    </svg>
  );
};

const Background: React.FC = () => (
  <AbsoluteFill
    style={{
      background: "radial-gradient(circle at 50% 35%, #2b1b4a 0%, #15112b 55%, #0a0816 100%)",
    }}
  />
);

const pop = (frame: number, fps: number, delay = 0) =>
  spring({ frame: frame - delay, fps, config: { damping: 12, stiffness: 140 } });

const Intro: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  return (
    <AbsoluteFill style={{ justifyContent: "center", alignItems: "center", textAlign: "center", padding: 80 }}>
      <div style={{ fontSize: 64, fontWeight: 700, color: GOLD, letterSpacing: 12, transform: `scale(${pop(frame, fps)})` }}>
        CHRISTMAS
      </div>
      <div
        style={{
          fontSize: 230,
          fontWeight: 900,
          color: CREAM,
          lineHeight: 1,
          textShadow: `0 0 40px ${RED}`,
          transform: `scale(${pop(frame, fps, 6)})`,
        }}
      >
        aespa
      </div>
      <div style={{ fontSize: 96, fontWeight: 900, color: RED, letterSpacing: 6, transform: `scale(${pop(frame, fps, 12)})` }}>
        COUNTDOWN
      </div>
      <div
        style={{
          marginTop: 60,
          fontSize: 62,
          fontWeight: 700,
          color: CREAM,
          background: GREEN,
          padding: "16px 44px",
          borderRadius: 60,
          opacity: interpolate(frame, [20, 32], [0, 1], { extrapolateLeft: "clamp", extrapolateRight: "clamp" }),
        }}
      >
        5 เพลงฟังรับคริสต์มาส
      </div>
    </AbsoluteFill>
  );
};

const SongCard: React.FC<{ song: Song }> = ({ song }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const numScale = pop(frame, fps);
  const slide = interpolate(frame, [8, 22], [120, 0], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: Easing.out(Easing.cubic),
  });
  const fade = interpolate(frame, [8, 22], [0, 1], { extrapolateLeft: "clamp", extrapolateRight: "clamp" });
  const out = interpolate(frame, [ITEM - 8, ITEM], [1, 0], { extrapolateLeft: "clamp", extrapolateRight: "clamp" });
  return (
    <AbsoluteFill style={{ justifyContent: "center", alignItems: "center", textAlign: "center", padding: 70, opacity: out }}>
      <div style={{ fontSize: 54, fontWeight: 700, color: GOLD, letterSpacing: 8 }}>
        {song.rank === 1 ? "อันดับ 1" : `อันดับ ${song.rank}`}
      </div>
      <div
        style={{
          width: 420,
          height: 420,
          borderRadius: "50%",
          background: song.color,
          border: `14px solid ${CREAM}`,
          display: "flex",
          justifyContent: "center",
          alignItems: "center",
          fontSize: 300,
          fontWeight: 900,
          color: CREAM,
          margin: "30px 0 60px",
          transform: `scale(${numScale}) rotate(${(1 - numScale) * -30}deg)`,
          boxShadow: `0 0 80px ${song.color}`,
        }}
      >
        {song.rank}
      </div>
      <div style={{ transform: `translateY(${slide}px)`, opacity: fade }}>
        <div style={{ fontSize: song.title.length > 12 ? 104 : 130, fontWeight: 900, color: CREAM, lineHeight: 1.05 }}>
          {song.title}
        </div>
        <div style={{ fontSize: 56, fontWeight: 700, color: GOLD, marginTop: 16 }}>{song.year}</div>
        <div style={{ fontSize: 58, fontWeight: 400, color: CREAM, marginTop: 40, lineHeight: 1.35 }}>{song.line}</div>
      </div>
    </AbsoluteFill>
  );
};

const Snowflake: React.FC<{ size: number }> = ({ size }) => (
  <svg width={size} height={size} viewBox="-50 -50 100 100">
    {[0, 60, 120].map((r) => (
      <g key={r} transform={`rotate(${r})`} stroke={CREAM} strokeWidth={6} strokeLinecap="round">
        <line x1={0} y1={-45} x2={0} y2={45} />
        <line x1={0} y1={-30} x2={-12} y2={-42} />
        <line x1={0} y1={-30} x2={12} y2={-42} />
        <line x1={0} y1={30} x2={-12} y2={42} />
        <line x1={0} y1={30} x2={12} y2={42} />
      </g>
    ))}
  </svg>
);

const Fact: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  return (
    <AbsoluteFill style={{ justifyContent: "center", alignItems: "center", textAlign: "center", padding: 80 }}>
      <div style={{ transform: `rotate(${frame * 2}deg) scale(${pop(frame, fps)})` }}>
        <Snowflake size={260} />
      </div>
      <div style={{ fontSize: 70, fontWeight: 700, color: GOLD, marginTop: 50 }}>รู้หรือไม่?</div>
      <div style={{ fontSize: 66, color: CREAM, marginTop: 20, lineHeight: 1.4 }}>aespa มีสมาชิกชื่อ</div>
      <div
        style={{
          fontSize: 190,
          fontWeight: 900,
          color: "#bde0fe",
          textShadow: "0 0 50px #4ea8de",
          transform: `scale(${pop(frame, fps, 10)})`,
        }}
      >
        WINTER
      </div>
      <div style={{ fontSize: 60, color: CREAM }}>เข้ากับหน้าหนาวสุด ๆ</div>
    </AbsoluteFill>
  );
};

const Outro: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const bounce = Math.sin(frame / 5) * 10;
  return (
    <AbsoluteFill style={{ justifyContent: "center", alignItems: "center", textAlign: "center", padding: 80 }}>
      <div style={{ fontSize: 90, fontWeight: 900, color: CREAM, lineHeight: 1.3, transform: `scale(${pop(frame, fps)})` }}>
        เพลงไหนคือ
        <br />
        <span style={{ color: GOLD }}>เพลงโปรด</span>ของคุณ?
      </div>
      <div
        style={{
          marginTop: 70,
          fontSize: 66,
          fontWeight: 700,
          color: CREAM,
          background: RED,
          padding: "22px 60px",
          borderRadius: 80,
          transform: `translateY(${bounce}px) scale(${pop(frame, fps, 12)})`,
        }}
      >
        คอมเมนต์เลย!
      </div>
      <div style={{ marginTop: 80, fontSize: 64, fontWeight: 700, color: GREEN, opacity: interpolate(frame, [25, 40], [0, 1], { extrapolateLeft: "clamp", extrapolateRight: "clamp" }) }}>
        Merry Christmas
      </div>
    </AbsoluteFill>
  );
};

export const MyComponent: React.FC = () => {
  return (
    <AbsoluteFill style={{ fontFamily }}>
      <Background />
      <Snow />
      <Sequence durationInFrames={INTRO}>
        <Intro />
      </Sequence>
      {SONGS.map((song, i) => (
        <Sequence key={song.rank} from={INTRO + i * ITEM} durationInFrames={ITEM}>
          <SongCard song={song} />
        </Sequence>
      ))}
      <Sequence from={INTRO + SONGS.length * ITEM} durationInFrames={FACT}>
        <Fact />
      </Sequence>
      <Sequence from={INTRO + SONGS.length * ITEM + FACT} durationInFrames={OUTRO}>
        <Outro />
      </Sequence>
      <Lights />
      <Audio src={staticFile("jingle.wav")} volume={0.5} />
    </AbsoluteFill>
  );
};
