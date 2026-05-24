import React from 'react';
import { cleanup, render } from '@testing-library/react';
import { DraggableElement } from '../../../src/components/service/DraggableElement';

type TouchPoint = {
	clientX: number;
	clientY: number;
};

function createTouchEvent(type: string, touches: TouchPoint[]) {
	const event = new Event(type, { cancelable: true });
	Object.defineProperty(event, 'touches', {
		configurable: true,
		value: touches,
	});
	return event;
}

describe('DraggableElement', () => {
	afterEach(cleanup);

	it('cleans up instead of crashing when touchmove has no active touches', () => {
		const handleMoveEnd = jest.fn();
		const { container } = render(
			<DraggableElement activationDistance={0} onMoveEnd={handleMoveEnd}>
				<div>Drag</div>
			</DraggableElement>,
		);

		const element = container.querySelector('.advanced-cropper-draggable-element');

		element?.dispatchEvent(createTouchEvent('touchstart', [{ clientX: 10, clientY: 10 }]));

		expect(() => {
			window.dispatchEvent(createTouchEvent('touchmove', []));
		}).not.toThrow();
		expect(handleMoveEnd).toHaveBeenCalledTimes(1);
	});

	it('handles touchcancel as the end of the current drag', () => {
		const handleMoveEnd = jest.fn();
		const { container } = render(
			<DraggableElement activationDistance={0} onMoveEnd={handleMoveEnd}>
				<div>Drag</div>
			</DraggableElement>,
		);

		const element = container.querySelector('.advanced-cropper-draggable-element');

		element?.dispatchEvent(createTouchEvent('touchstart', [{ clientX: 10, clientY: 10 }]));
		window.dispatchEvent(createTouchEvent('touchcancel', []));

		expect(handleMoveEnd).toHaveBeenCalledTimes(1);
	});
});
