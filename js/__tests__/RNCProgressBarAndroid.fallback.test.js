import * as React from 'react';
import {StyleSheet, View} from 'react-native';
import renderer from 'react-test-renderer';
import {ProgressBar} from '../index';

it('renders the non-Android fallback with the supplied style and children', () => {
  let tree;
  const child = <View testID="child" />;
  renderer.act(() => {
    tree = renderer.create(
      <ProgressBar style={{opacity: 0.5}}>{child}</ProgressBar>,
    );
  });

  const wrapper = tree.root.findAllByType(View)[0];
  expect(StyleSheet.flatten(wrapper.props.style).opacity).toBe(0.5);
  expect(wrapper.props.children).toBe(child);
  renderer.act(() => tree.unmount());
});
