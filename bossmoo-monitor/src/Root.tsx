import { Composition } from "remotion";
import { BossMooMonitor, DURATION, FPS } from "./Composition";

export const RemotionRoot: React.FC = () => {
  return (
    <Composition
      id="BossMooMonitor"
      component={BossMooMonitor}
      durationInFrames={DURATION}
      fps={FPS}
      width={1080}
      height={1920}
      defaultProps={{ mascot: "" }}
    />
  );
};
