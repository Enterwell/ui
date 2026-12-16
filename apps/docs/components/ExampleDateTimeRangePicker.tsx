'use client';

import { DateTimeRangePicker } from '@enterwell/react-ui';
import { useState } from 'react';

export function ExampleDateTimeRangePicker() {
    const [start, setStart] = useState<Date>(new Date(Date.now() - 1000 * 60 * 60 * 24));
    const [end, setEnd] = useState<Date>(new Date());

    return (
        // @highlight-start
        <DateTimeRangePicker
            label="Date and time range"
            fullWidth
            sx={{ maxWidth: 360 }}
            start={start}
            end={end}
            onChange={(start, end) => { setStart(start); setEnd(end); }} />
        // @highlight-end
    )
}
