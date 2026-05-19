import React, { Component } from 'react';
import { render, screen, cleanup } from '@testing-library/react';
import { BoundingBox } from '../../../src/components/service/BoundingBox';
import { Cropper } from '../../../src/components/croppers/Cropper';

describe('Cropper', () => {
	afterEach(cleanup);

	it('renders the cropper wrapper without a loaded image', () => {
		const { container } = render(<Cropper src={null} className="test-cropper" />);

		expect(container.querySelector('.advanced-cropper.test-cropper')).not.toBeNull();
	});

	it('accepts class components for custom bounding box controls', () => {
		class CustomHandler extends Component {
			render() {
				return <div data-testid="custom-handler" />;
			}
		}

		class CustomLine extends Component {
			render() {
				return <div data-testid="custom-line" />;
			}
		}

		render(
			<BoundingBox
				handlerComponent={CustomHandler}
				lineComponent={CustomLine}
				handlers={{ eastNorth: true }}
				lines={{ north: true }}
			/>,
		);

		expect(screen.getByTestId('custom-handler')).not.toBeNull();
		expect(screen.getByTestId('custom-line')).not.toBeNull();
	});
});
