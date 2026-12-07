import { AgainFilm, againFilmFps, againFilmFrames } from "./AgainFilm";
import { AgainStyle, styles } from "./AgainStyles";
import { MyComposition } from "./Composition";
import { Again } from "./Again";
import { Composition } from "remotion";
import { LacyPreview } from "./behind-the-stream/LacyPreview";
import { LacyFrameReview } from "./behind-the-stream/CourtShots";
import { LacyPilot, pilotFrames } from "./behind-the-stream/LacyPilot";
import { LacySticker, stickerFrames } from "./behind-the-stream/LacySticker";
import {
  CaseOhHookCameraReview,
  IntroFrameReview,
} from "./behind-the-stream/intro/FrameReview";

export const RemotionRoot: React.FC = () => {
  return (
    <>
      <Composition
        id="Again-Film"
        component={AgainFilm}
        width={1920}
        height={1080}
        fps={againFilmFps}
        durationInFrames={againFilmFrames}
      />
      <MyComposition />
      {styles.map((style) => (
        <Composition
          key={style}
          id={`Again-${style}`}
          component={AgainStyle}
          defaultProps={{ style }}
          width={1920}
          height={1080}
          fps={30}
          durationInFrames={300}
        />
      ))}
      <Composition
        id="Again"
        component={Again}
        width={1920}
        height={1080}
        fps={30}
        durationInFrames={300}
      />
      <Composition
        id="BehindTheStream-LacyPreview"
        component={LacyPreview}
        width={1920}
        height={1080}
        fps={30}
        durationInFrames={300}
      />
      <Composition
        id="BehindTheStream-LacyFrameReview"
        component={LacyFrameReview}
        width={1920}
        height={1080}
        fps={30}
        durationInFrames={120}
      />
      <Composition
        id="BehindTheStream-LacyTV"
        component={LacyPilot}
        width={1920}
        height={1080}
        fps={30}
        durationInFrames={pilotFrames}
        defaultProps={{ vertical: false }}
      />
      <Composition
        id="BehindTheStream-LacyReel"
        component={LacyPilot}
        width={1080}
        height={1920}
        fps={30}
        durationInFrames={pilotFrames}
        defaultProps={{ vertical: true }}
      />
      <Composition
        id="BehindTheStream-LacySticker"
        component={LacySticker}
        width={512}
        height={512}
        fps={30}
        durationInFrames={stickerFrames}
      />
      <Composition
        id="Stickstreamers-Intro-FrameReview"
        component={IntroFrameReview}
        width={1080}
        height={1920}
        fps={30}
        durationInFrames={3}
      />
      {["A", "B"].map((variant) => (
        <Composition
          key={variant}
          id={`Stickstreamers-CaseOh-Hook-${variant}`}
          component={CaseOhHookCameraReview}
          width={1080}
          height={1920}
          fps={30}
          durationInFrames={60}
          defaultProps={{ pushIn: variant === "B" }}
        />
      ))}
    </>
  );
};
