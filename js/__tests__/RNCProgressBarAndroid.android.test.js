import * as React from 'react';
import renderer from 'react-test-renderer';
import ProgressBar from '../RNCProgressBarAndroid.android';

describe('<ProgressBar />', () => {
  it('renders enabled ProgressBar', () => {
    const tree = renderer.create(<ProgressBar />).toJSON();

    expect(tree).toMatchSnapshot();
  });

  it('forwards updated determinate progress to the native bar', () => {
    const tree = renderer.create(
      <ProgressBar styleAttr="Horizontal" indeterminate={false} progress={0} />,
    );
    expect(tree.toJSON().props.progress).toBe(0);

    tree.update(
      <ProgressBar styleAttr="Horizontal" indeterminate={false} progress={1} />,
    );
    expect(tree.toJSON()).toMatchObject({
      type: 'RNCProgressBar',
      props: {styleAttr: 'Horizontal', indeterminate: false, progress: 1},
    });
    tree.unmount();
  });

  it('renders Horizontal ProgressBar', () => {
    const tree = renderer
      .create(<ProgressBar styleAttr="Horizontal" />)
      .toJSON();

    expect(tree).toMatchSnapshot();
  });

  it('renders Inverse ProgressBar', () => {
    const tree = renderer.create(<ProgressBar typeAttr="Inverse" />).toJSON();

    expect(tree).toMatchSnapshot();
  });
});
