/**
 * @format
 */

import React from 'react';
import {ProgressBar} from '@react-native-community/progress-bar-android';
import renderer, {act} from 'react-test-renderer';
import App from '../App';

afterEach(() => {
  jest.useRealTimers();
});

it('renders four horizontal bars and advances the two determinate bars', () => {
  jest.useFakeTimers();
  let tree;
  act(() => {
    tree = renderer.create(<App />);
  });
  const bars = tree.root.findAllByType(ProgressBar);
  expect(bars).toHaveLength(4);
  expect(bars.every(bar => bar.props.styleAttr === 'Horizontal')).toBe(true);

  const movingBars = bars.filter(bar => bar.props.indeterminate === false);
  expect(movingBars.map(bar => bar.props.progress)).toEqual([0, 0]);
  act(() => {
    jest.advanceTimersByTime(50);
  });
  expect(movingBars.map(bar => bar.props.progress)).toEqual([0.02, 0.02]);

  act(() => tree.unmount());
  expect(jest.getTimerCount()).toBe(0);
});
