import React from 'react';
import {Composition} from 'remotion';
import {Reel, reelSchemaDefaults} from './Reel';
import {Modern, modernDefaults, totalLen, ModernProps} from './Modern';

// Portrait reel/story 1080x1920 @30fps. Override props with --props='{"title":"..."}'
const meta = ({props}: {props: ModernProps}) => ({durationInFrames: Math.max(30, totalLen(props))});
export const Root: React.FC = () => (
  <>
    <Composition id="Reel" component={Reel} durationInFrames={150} fps={30} width={1080} height={1920}
      defaultProps={reelSchemaDefaults} />
    <Composition id="Post" component={Reel} durationInFrames={150} fps={30} width={1080} height={1350}
      defaultProps={reelSchemaDefaults} />
    {/* Modern editorial templates: scenes[] of hook/book/quote/steps/grid/cta */}
    <Composition id="MStory" component={Modern} durationInFrames={300} fps={30} width={1080} height={1920}
      defaultProps={modernDefaults} calculateMetadata={meta} />
    <Composition id="MFeed" component={Modern} durationInFrames={300} fps={30} width={1080} height={1350}
      defaultProps={modernDefaults} calculateMetadata={meta} />
  </>
);
