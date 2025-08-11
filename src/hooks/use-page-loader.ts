
"use client";

import { useState, useCallback } from 'react';

export const usePageLoader = () => {
    const [isLoading, setIsLoading] = useState(true);

    const setLoading = useCallback((loading: boolean) => {
        setIsLoading(loading);
    }, []);

    return { isLoading, setLoading };
};
