import React from 'react';
import {Composition} from 'remotion';
import {Reel, reelSchemaDefaults} from './Reel';

// Portrait reel/story 1080x1920 @30fps. Override props with --props='{"title":"..."}'
export const Root: React.FC = () => (
  <>
    <Composition id="Reel" component={Reel} durationInFrames={150} fps={30} width={1080} height={1920}
      defaultProps={reelSchemaDefaults} />
    <Composition id="Post" component={Reel} durationInFrames={150} fps={30} width={1080} height={1350}
      defaultProps={reelSchemaDefaults} />
  </>
);
