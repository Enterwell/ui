'use client';

import { useControllableState } from "@enterwell/react-hooks";
import { useState } from "react";

export function ExampleUseControllableState() {
    const [outsideState, setOutsideState] = useState<string | undefined>(undefined);

    // @highlight-start
    const [value, setValue] = useControllableState(outsideState, 'default');
    // @highlight-end

    return (
        <div className="flex flex-col gap-6">
            <div className="flex flex-col gap-2">
                <label className="flex flex-col gap-2">
                    Outside state
                    <input type="text" value={outsideState ?? ''} onChange={e => setOutsideState(e.target.value)} />
                </label>
                <button type="button" onClick={() => setOutsideState(undefined)}>Reset outside state</button>
            </div>

            <div className="flex flex-col gap-2">
                <label className="flex flex-col gap-2">
                    Hook value
                    <input type="text" value={value} onChange={e => setValue(e.target.value)} />
                </label>
                <button type="button" onClick={() => setValue('default')}>Set default</button>
            </div>
        </div>
    );
}
