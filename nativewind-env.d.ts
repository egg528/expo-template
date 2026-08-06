/// <reference types="nativewind/types" />

declare module '*.css';
declare module '*.otf';

// react-native-svg-transformer: .svg import 을 React 컴포넌트(SvgProps)로 타이핑.
declare module '*.svg' {
  import type { FC } from 'react';
  import type { SvgProps } from 'react-native-svg';
  const content: FC<SvgProps>;
  export default content;
}
