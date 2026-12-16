'use client';

import { type TypedExtendedGridColDef, useDataGrid } from '@enterwell/react-mui-hooks';
import { DataGridPro, type DataGridProProps } from '@mui/x-data-grid-pro';
import { useEffect } from 'react';

type Todo = {
  id: number;
  title: string;
  completed: boolean;
}

type TodoRow = {
  id: number;
  title: string;
  status: string;
}

async function getData(): Promise<Todo[]> {
    const response = await fetch('https://jsonplaceholder.typicode.com/todos');
    return response.json();
}

export function ExampleUseDataGrid() {
    const columns: TypedExtendedGridColDef<TodoRow>[] = [
        { field: 'title', headerName: 'Title', flex: 1 },
        { field: 'status', headerName: 'Status', width: 130 }
    ];

    const handleOnPage = async (page: number, pageSize: number): Promise<{
        rows: TodoRow[];
        totalRowsCount?: number;
    }> => {
        const todos = await getData();
        const pageItems = todos.slice(page * pageSize, (page + 1) * pageSize);
        return {
            totalRowsCount: todos.length,
            rows: pageItems.map((item) => ({
              id: item.id,
              title: item.title,
              status: item.completed ? 'Completed' : 'Not Completed'
            }))
        };
    };

    const { props, refreshTable } = useDataGrid({
        tableId: 'example-use-data-grid',
        pageSize: 5,
        columns,
        onPage: handleOnPage
    });
    const dataGridProps = props as DataGridProProps;

    // biome-ignore lint/correctness/useExhaustiveDependencies: Load once on mount. The grid returns a new refresh function on each render.
    useEffect(() => {
        refreshTable();
    }, []);

    return (
        <div style={{ display: 'flex', flexDirection: 'column' }}>
            <DataGridPro {...dataGridProps} />
        </div>
    );
}
