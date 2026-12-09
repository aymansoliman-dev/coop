'use client'

import {type ReactNode, useEffect, useState} from 'react';
import { QueryClient, QueryClientProvider } from '@tanstack/react-query'
import Lenis from 'lenis'

export default function Providers({ children } : { children: ReactNode }) {
    const [queryClient] = useState(() => new QueryClient)

    useEffect(() => {
        const lenis = new Lenis({
            autoRaf: true,
            anchors: true,
            allowNestedScroll: true,
            stopInertiaOnNavigate: true,
            respectReducedMotion: true,
        })
        return () => lenis.destroy()
    }, [])

    return (
        <QueryClientProvider client={queryClient}>
            {children}
        </QueryClientProvider>
    )
}
