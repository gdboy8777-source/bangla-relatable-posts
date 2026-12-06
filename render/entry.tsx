import React from 'react';
import { Composition, registerRoot } from 'remotion';
import { loadFont } from '@remotion/google-fonts/HindSiliguri';
import { Post } from '../src/post/Post';
import { posts } from '../src/data/posts';
import { H, W } from '../src/post/types';

loadFont('normal', { weights: ['700'], subsets: ['bengali', 'latin'] });

const PostComp: React.FC<{ id: number }> = ({ id }) => {
  const post = posts.find((p) => p.id === id) ?? posts[0];
  return <Post post={post} />;
};

const Root: React.FC = () => (
  <Composition
    id="Post"
    component={PostComp}
    width={W}
    height={H}
    fps={30}
    durationInFrames={1}
    defaultProps={{ id: 1 }}
  />
);

registerRoot(Root);
