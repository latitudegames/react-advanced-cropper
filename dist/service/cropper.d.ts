import React, { PropsWithoutRef, RefAttributes } from 'react';
export declare function createCropper<T, P = {}>(render: (props: PropsWithoutRef<P>, ref: React.Ref<T>) => React.ReactElement | null): (props: PropsWithoutRef<P> & RefAttributes<T>) => React.ReactElement | null;
