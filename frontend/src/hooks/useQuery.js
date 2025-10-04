import { useLocation } from 'react-router-dom';
import React from "react";

// A custom hook to easily parse the query string from the URL
export const useQuery = () => {
    const { search } = useLocation();
    return React.useMemo(() => new URLSearchParams(search), [search]);
};