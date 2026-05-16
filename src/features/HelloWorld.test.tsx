import { test, expect } from 'vitest';
import { render } from '@testing-library/react';
import HelloWorld from '../features/HelloWorld';

test('HelloWorld should render with snapshot', () => {
  const { container } = render(<HelloWorld />);
  expect(container).toMatchSnapshot();
});

test('HelloWorld should render hello world text', () => {
  const { getByText } = render(<HelloWorld />);
  const heading = getByText('hello world');
  expect(heading).toMatchSnapshot();
});
