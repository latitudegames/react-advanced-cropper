import React, { FC, ReactNode } from 'react';
import classnames from 'classnames';

interface Props {
	className?: string;
	children?: ReactNode;
}

export const StencilOverlay: FC<Props> = ({ className, children }) => {
	return <div className={classnames('advanced-cropper-stencil-overlay', className)}>{children}</div>;
};
