import { Composition } from "remotion";
import { EduNexusPromo } from "./EduNexusPromo";

export const RemotionRoot: React.FC = () => {
  return (
    <Composition
      id="EduNexusPromo"
      component={EduNexusPromo}
      durationInFrames={1800} // 60 seconds at 30fps
      fps={30}
      width={1920}
      height={1080}
      defaultProps={{}}
    />
  );
};
