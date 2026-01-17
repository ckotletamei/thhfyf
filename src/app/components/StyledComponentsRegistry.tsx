'use client';
import React from 'react';

interface Props {
    children: React.ReactNode;
}

export default function StyledComponentsRegistry({ children }: Props) {
    if (typeof window === 'undefined') return <>{ children }</>

    return <>{ children }</>
}