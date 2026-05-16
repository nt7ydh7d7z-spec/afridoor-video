import React from "react";
import { Composition } from "remotion";
import { AfriDoorVideo } from "./Video";
import { VIDEO } from "./constants";

export const Root: React.FC = () => {
  return (
    <>
      <Composition
        id="AfriDoorReel"
        component={AfriDoorVideo}
        durationInFrames={VIDEO.totalFrames}
        fps={VIDEO.fps}
        width={VIDEO.width}
        height={VIDEO.height}
        defaultProps={{}}
      />
    </>
  );
};
