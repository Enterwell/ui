import {
    type ComponentPropsWithRef,
    type PropsWithChildren,
    isValidElement,
    type KeyboardEvent,
    useEffect,
    useMemo,
    useRef,
    useState
} from 'react';
import {
    Box,
    Button,
    Stack,
    Typography,
    Grid,
    useTheme,
    type Theme,
    lighten
} from '@mui/material';
import type {
    GridCallbackDetails,
    GridColumnVisibilityModel,
    GridRowSelectionModel,
    GridCellParams,
    GridFilterOperator,
    GridFilterInputValueProps,
    GridFilterItem,
    GridColDef,
    GridTreeNode,
    MuiEvent,
    GridSortModel,
    GridPaginationModel,
    GridValidRowModel,
    DataGridPro,
    DataGridProProps,
    GridLocaleText,
    GridRowScrollEndParams,
    GridDensity,
    GridFilterModel,
    GridColumnResizeParams,
    GridColumnOrderChangeParams,
    GridPinnedColumnFields,
    GridProSlotsComponent,
    GridColumnHeaderParams,
} from '@mui/x-data-grid-pro';
import { useResizeObserver } from '@enterwell/react-hooks';
import { format } from 'date-fns';
import { Select } from '@enterwell/react-ui';

const DISPLAY_DATETIME_FORMAT = "dd.MM.yyyy. HH:mm:ss";
const DISPLAY_DATE_FORMAT = "dd.MM.yyyy.";
const columnVisibilityLocalStorageKey = 'muidatagrid-columnvisibility';
const columnSizeLocalStorageKey = 'muidatagrid-columnwidth';
const columnPinningLocalStorageKey = 'muidatagrid-columnpinning';
const columnOrderingLocalStorageKey = 'muidatagrid-columnordering';

const dataGridSx = (theme: Theme) => ({
    '& .MuiDataGrid-columnHeader::after': {
        content: '""',
        position: 'absolute',
        right: 0,
        top: 8,
        bottom: 8,
        width: '1px',
        bgcolor: 'divider'
    },
    '& .MuiDataGrid-sortIcon': {
        color: lighten(theme.palette.primary.main, 0.4)
    },
    '& .MuiDataGrid-filterIcon': {
        color: lighten(theme.palette.primary.main, 0.4)
    }
});

/**
 * The text component.
 *
 * @param props - Props
 * @returns The component.
 */
function Text({ children, width, rowHeight }: PropsWithChildren<{ width?: number, rowHeight?: number }>) {
    return (
        <Typography
            title={typeof children === 'string' ? children : undefined}
            noWrap
            component="span"
            style={{
                maxWidth: width,
                minWidth: width,
                lineHeight: `${rowHeight}px`,
                minHeight: `${rowHeight}px`,
                maxHeight: `${rowHeight}px`
            }}
        >
            {children}
        </Typography>
    );
}

/**
 * Renders the label with an optional decorative color swatch.
 */
function ColorCell({ value, width, rowHeight }: {
    value?: { value: string, color?: string } | null,
    width?: number,
    rowHeight?: number
}) {
    if (typeof value?.value !== 'string' || !value.value.trim()) return null;
    const color = value.color?.trim();

    return (
        <Stack direction="row" spacing={1} sx={{ alignItems: 'center' }} style={{ width, height: rowHeight, minWidth: 0 }}>
            {color && (
                <Box
                    component="span"
                    aria-hidden="true"
                    style={{ backgroundColor: color }}
                    sx={{
                        width: 16,
                        height: 16,
                        boxSizing: 'border-box',
                        flexShrink: 0,
                        borderRadius: '50%',
                        border: 1,
                        borderColor: 'divider'
                    }}
                />
            )}
            <Text rowHeight={rowHeight}>{value.value}</Text>
        </Stack>
    );
}

type ExtendedGridRenderCellParams = Omit<GridCellParams<GridValidRowModel, unknown, unknown, GridTreeNode>, "colDef"> & {
    colDef: ExtendedGridColDef,
    width?: number
};

/**
 * Extended data grid column definition.
 *
 * @public
 */
export type ExtendedGridColDef = GridColDef<GridValidRowModel> & {
    /** The `color` renderer expects `{ value: string, color?: string }` with a label and an optional CSS color. */
    customType?: 'datetime' | 'enum' | 'actions' | 'date' | 'boolean' | 'html' | 'color'
    // biome-ignore lint/suspicious/noExplicitAny: Enum keys are defined by the consumer.
    enum?: { get: (value: any) => { label: string } | undefined },
};

/**
 * Type-safe extended data grid column definition.
 *
 * @public
 */
export type TypedExtendedGridColDef<T> = ExtendedGridColDef & {
    field: keyof T
};

/**
 * Type-safe data grid column visibility model
 *
 * @public
 */
export type TypedColVisibilityModel<T> = GridColumnVisibilityModel & {
    [K in keyof Partial<T>]: boolean
};

/**
 * Type-safe sort model
 *
 * @public
 */
export type TypedSortModel<T> = (GridSortModel[number] & {
    field: keyof T
})[];

type CellRendererProps = {
    customType?: ExtendedGridColDef['customType'],
    // biome-ignore lint/suspicious/noExplicitAny: Custom cells accept the grid’s heterogeneous row values.
    value?: any,
    width?: number,
    rowHeight?: number,
    params: ExtendedGridColDef
};

/**
 * The cell renderer.
 *
 * @param props - The props.
 * @returns The cell function component.
 */
function CellRenderer({
    customType,
    value,
    params,
    ...rest
}: CellRendererProps) {
    if (customType === 'datetime') {
        return <Text {...rest}>{format(value, DISPLAY_DATETIME_FORMAT)}</Text>;
    }
    if (customType === 'enum') {
        let enumLabel: string | undefined = '';

        try {
            enumLabel = params.enum?.get(value)?.label;
        } catch { }

        if (enumLabel) {
            return <Text {...rest}>{enumLabel}</Text>;
        }
    }
    if (customType === 'actions') {
        return (
            <Grid container sx={{ alignItems: 'center', justifyContent: 'space-evenly' }} wrap="nowrap">
                {Object.keys(value).map((key, index) => (
                    <Grid key={key}>
                        <Button variant={index <= 0 ? 'contained' : 'outlined'} onClick={(e) => value[key](e)}>{key}</Button>
                    </Grid>
                ))}
            </Grid>
        );
    }
    if (customType === 'date') {
        return <Text {...rest}>{value ? format(value, DISPLAY_DATE_FORMAT) : ''}</Text>;
    }
    if (customType === 'boolean') {
        return <Text {...rest}>{value ? 'Da' : 'Ne'}</Text>;
    }
    if (customType === 'color') {
        return <ColorCell value={value} {...rest} />;
    }
    if (customType === 'html') {
        // biome-ignore lint/security/noDangerouslySetInnerHtml: The opt-in HTML column accepts trusted markup from the caller.
        return <div dangerouslySetInnerHTML={value} />;
    }
    // TODO: Allow customization (inject custom-cutomTypes)
    if (typeof (value) === 'object' && isValidElement(value)) {
        return value;
    }
    return <Text {...rest}>{typeof value === 'number' || typeof value === 'boolean' || value ? value.toString() : ''}</Text>;
}

/**
 * The boolean filter input.
 * @param props - The props.
 * @returns The component.
 */
function BooleanInputValue(props: GridFilterInputValueProps) {
    const { item, applyValue } = props;

    /**
     * The selected items change handler.
     * @param selectedItems - The selected items.
     */
    const handleChange = (selectedItems: Array<{ value: string }>) => {
        applyValue({ ...item, value: selectedItems[0]?.value });
    };

    const options = [
        { label: 'Da', value: 'true' },
        { label: 'Ne', value: 'false' }
    ];

    return (
        <Select
            label="Vrijednost"
            value={options.filter((x) => x.value === String(item.value))}
            options={options}
            onChange={(_, value) => handleChange(value)} />
    );
}

const customTypeBooleanOperators: GridFilterOperator[] = [
    {
        label: 'Sadrži',
        value: 'contains',
        getApplyFilterFn: (filterItem: GridFilterItem) => {
            if (!filterItem.field || filterItem.value == null || !filterItem.operator) {
                return null;
            }
            return (value): boolean => String(value) === String(filterItem.value);
        },
        InputComponent: BooleanInputValue,
        getValueAsString: (value) => (String(value) === 'true' ? 'Da' : 'Ne')
    }
];

/**
 * The custom type operator resolver.
 * @param {object} column The column.
 * @returns {GridFilterOperator[]} The operators.
 */
function resolveCustomTypeOperators(column: ExtendedGridColDef): { filterOperators?: GridFilterOperator[] } {
    if (column?.customType === 'boolean') {
        return { filterOperators: customTypeBooleanOperators };
    }
    return {};
}

/**
 * The header renderer.
 * @param props - The props.
 */
// GridColumnHeaderParams<R, V, F>
function headerRenderer({ colDef }: GridColumnHeaderParams<GridValidRowModel>) {
    return (
        <Typography color="primary" sx={{ fontWeight: 600 }} noWrap>
            {colDef.headerName}
        </Typography>
    );
}

/**
 * The useDataGrid onPage type.
 * @public
 */
export type useDataGridOnPage = (page: number, pageSize: number, sortModel?: GridSortModel, filterModel?: GridFilterModel) => Promise<{ rows: GridValidRowModel[], totalRowsCount?: number }>;

/**
 * The DataGrid props.
 * @public
 */
export type UseDataGridProps = {
    columns: ExtendedGridColDef[],
    onPage: useDataGridOnPage,
    tableId?: string,
    /**
     * @defaultValue `20`
     */
    pageSize?: number,
    columnVisibilityModel?: GridColumnVisibilityModel,
    defaultSort?: GridSortModel,
    // biome-ignore lint/suspicious/noExplicitAny: Preserve the published handler type across grid row models.
    onRowClick?: any,
    /**
     * @defaultValue `compact` on mobile devices and `standard` on desktop
     */
    density?: GridDensity,
    /**
     * @defaultValue `40`
     */
    rowHeight?: number,
    selection?: boolean,
    checkboxSelection?: boolean,
    /**
     * @defaultValue `false`
     */
    enableColumnFilters?: boolean,
    /**
     * @defaultValue `true`
     */
    enablePagination?: boolean,
    infiniteLoading?: boolean,
    /**
     * @defaultValue `true`
     */
    keepNonExistentRowsSelected?: boolean,
    localeText?: Partial<GridLocaleText>,
    slots?: Partial<GridProSlotsComponent>,
    slotProps?: DataGridProProps['slotProps']
};

/**
 * The DataGrid response.
 * @public
 */
export type UseDataGridResponse = {
    props: ComponentPropsWithRef<typeof DataGridPro>,
    refreshTable: (keepPage?: boolean) => void,
    isSelectAll: boolean,
    setIsSelectAll: (value: boolean) => void,
    isAnySelected: boolean,
};

/**
 * DataGrid hook.
 * Configures default table.
 *
 * @param props - The props.
 * @returns The DataGrid component props.
 * @public
 */
export function useDataGrid({
    tableId,
    pageSize = 20,
    columns,
    columnVisibilityModel,
    defaultSort,
    onPage,
    onRowClick,
    rowHeight = 40,
    density,
    selection,
    checkboxSelection,
    enableColumnFilters = false,
    enablePagination = true,
    infiniteLoading,
    keepNonExistentRowsSelected = true,
    localeText = {},
    slots = {},
    slotProps = {}
}: UseDataGridProps): UseDataGridResponse {
    const defaultSortOrFirst: GridSortModel | undefined = defaultSort || (columns.length > 0 ? [{ field: columns[0].field, sort: 'asc' }] : undefined);

    const [pageIndex, setPageIndex] = useState(-1);
    const [sortModel, setSortModel] = useState<GridSortModel | undefined>(defaultSortOrFirst);
    const [filterModel, setFilterModel] = useState<GridFilterModel | undefined>(undefined);
    const [refresh, setRefresh] = useState(0);
    const query = useMemo(() => ({ sortModel, filterModel, pageSize, infiniteLoading, refresh }),
        [sortModel, filterModel, pageSize, infiniteLoading, refresh]);
    const pendingPages = useRef(new Map<number, symbol>());
    const [loading, setLoading] = useState(false);
    const [rows, setRows] = useState<{
        query?: typeof query,
        totalRows: number,
        pages: { [pageIndex: number]: GridValidRowModel[] }
    }>({ totalRows: 0, pages: {} });
    const theme = useTheme();

    // biome-ignore lint/correctness/useExhaustiveDependencies: Each new query invalidates all pending pages, including infinite scroll requests.
    useEffect(() => {
        const pending = pendingPages.current;
        return () => pending.clear();
    }, [query]);

    // biome-ignore lint/correctness/useExhaustiveDependencies: Inline onPage callbacks must not trigger a new request on every render.
    useEffect(() => {
        if (pageIndex < 0) return;

        const pending = pendingPages.current;
        if (!query.infiniteLoading) pending.clear();
        const request = Symbol();
        const isCurrent = () => pending.get(pageIndex) === request;
        pending.set(pageIndex, request);
        setLoading(true);

        async function loadPage() {
            try {
                const response = await onPage(pageIndex, query.pageSize, query.sortModel, query.filterModel);
                if (!isCurrent()) return;

                setRows((current) => {
                    const append = query.infiniteLoading && current.query === query;
                    const pages = append ? { ...current.pages } : {};
                    pages[pageIndex] = response.rows;
                    // An earlier page can finish after a later one, even with gaps in the cache.
                    const hasLaterPage = append && Object.keys(current.pages).some((key) => Number(key) > pageIndex);
                    const inferredCount = response.rows.length < query.pageSize
                        ? pageIndex * query.pageSize + response.rows.length
                        : (pageIndex + 1) * query.pageSize + 1;
                    return {
                        query,
                        pages,
                        totalRows: response.totalRowsCount ?? (hasLaterPage ? current.totalRows : inferredCount)
                    };
                });
            } catch (error) {
                if (isCurrent()) throw error;
            } finally {
                if (isCurrent()) {
                    pending.delete(pageIndex);
                    setLoading(pending.size > 0);
                }
            }
        }

        loadPage();
    }, [pageIndex, query]);

    /**
     * Handles the table refresh. This will go back to the first page and request a new one.
     *
     * @param keepPage - If set to true, when table is refreshed, page will remain selected; returns to first page if set to false.
     */
    const handleTableRefresh = (keepPage = false) => {
        setPageIndex(keepPage ? Math.max(pageIndex, 0) : 0);
        setRefresh((current) => current + 1);
    };

    /**
     * Handles the sort model change.
     * @param data - The sort data.
     */
    const handleSortModelChange = (data: GridSortModel) => {
        // To stop random firing after component mounts from making request
        if (data === sortModel) return;

        if (infiniteLoading || pageIndex < 0) setPageIndex(0);
        setSortModel(data);
    };

    /**
     * Handles the filter model change.
     *
     * @param data Grid filter model data
     */
    const handleFilterModelChange = (data: GridFilterModel) => {
        // If the filter items have no value selected just yet, don't make a state change
        if (data.items.length && data.items.every((item) => item.value == null)) return;

        // If the filter items with value are the same ones already
        // in the state, don't make a state change
        // this is here to prevent unnecessary rerendering
        const filterItemsWithValues = data.items.filter((item) => item.value != null);
        if (filterItemsWithValues.every((item) =>
            filterModel?.items.find((stateItem) => stateItem.field === item.field && stateItem.value === item.value)) &&
            filterItemsWithValues.length === filterModel?.items.length) {
            return;
        }

        setPageIndex(0);
        setFilterModel(data);
    };

    // Column visibility
    const [columnVisibility, setColumnVisibility] = useState(() => {
        const savedColumnVisibility = localStorage.getItem(`${columnVisibilityLocalStorageKey}-${tableId}`);
        return tableId && savedColumnVisibility !== null
            ? JSON.parse(savedColumnVisibility)
            : columnVisibilityModel
    });

    /**
     * Handles the column visibility model changing.
     * @param newVisibility - The new visibility model.
     */
    const handleColumnVisibilityChange = (newVisibility: GridColumnVisibilityModel) => {
        // Do not hide the last remaining column
        const hiddenColumns = Object.values(newVisibility).filter(v => !v).length;
        if ((columns.length - hiddenColumns) <= 0) return;

        setColumnVisibility(newVisibility);
        if (tableId) {
            localStorage.setItem(`${columnVisibilityLocalStorageKey}-${tableId}`, JSON.stringify(newVisibility));
        }
    };

    // Inline defaults can have a new identity on every render. Reapply them only
    // when their values change, and never override a saved user preference.
    const previousDefaults = useRef(columnVisibilityModel);
    useEffect(() => {
        const previous = previousDefaults.current;
        previousDefaults.current = columnVisibilityModel;
        if (!columnVisibilityModel || previous === columnVisibilityModel) return;
        const fields = Object.keys(columnVisibilityModel);
        if (previous && fields.length === Object.keys(previous).length &&
            fields.every(field => previous[field] === columnVisibilityModel[field])) return;

        if (!tableId || localStorage.getItem(`${columnVisibilityLocalStorageKey}-${tableId}`) === null) {
            setColumnVisibility(columnVisibilityModel);
        }
    }, [columnVisibilityModel, tableId]);

    const allRows = Object.values(rows.pages).flat();

    // Selection
    const [customSelectionModel, setCustomSelectionModel] = useState<GridRowSelectionModel>(() => ({
        type: 'include',
        ids: new Set()
    }));
    const [isAllItemsSelected, setIsAllItemsSelected] = useState(false);
    /**
     * Handles the row selection model changing.
     * @param {GridRowSelectionModel} newRowSelectionModel The new selection model.
     * @returns {void}
     */
    const handleRowSelectionModelChange = (newRowSelectionModel: GridRowSelectionModel) => {
        setCustomSelectionModel(newRowSelectionModel);
    };
    useEffect(() => {
        const isAllSelected = allRows.length > 0 && allRows.every((row) =>
            customSelectionModel.ids.has(row.id) === (customSelectionModel.type === 'include')
        );
        // Reset select all
        if (!isAllSelected) {
            setIsAllItemsSelected(false);
        }
    }, [customSelectionModel, allRows]);

    /**
     * Handles action fired when a keydown event comes from a cell element.
     * @param params Grid cell properties.
     * @param event The event object.
     * @param details Additional details for the callback.
     */
    const handleCellKeyDown = (params: GridCellParams, event: MuiEvent<KeyboardEvent<HTMLElement>>, details: GridCallbackDetails) => {
        if (selection && !checkboxSelection) {
            // Move the selected row index only if the key pressed is either ArrowUp or ArrowDown
            if (event.key === 'ArrowUp' || event.key === 'ArrowDown') {
                const currentRowId = details.api.getRowId(params.row);
                const currentRowIndex = details.api.getRowIndexRelativeToVisibleRows(currentRowId);

                const nextRowIndex = Math.min(Math.max(currentRowIndex + (event.key === 'ArrowDown' ? 1 : -1), 0), allRows.length - 1);
                const nextRowId = details.api.getRowIdFromRowIndex(nextRowIndex);

                if (nextRowId != null && nextRowId !== currentRowId) {
                    setCustomSelectionModel({ type: 'include', ids: new Set([nextRowId]) });
                }
            }
        }
    };

    /**
     * Handles the page change request.
     * @param paginationModel - The pagination model.
     */
    const handlePaginationModelChange = ({ page }: GridPaginationModel) => {
        setPageIndex(page);
    };

    const [isMobile, setIsMobile] = useState(window.innerWidth < theme.breakpoints.values.sm);
    const resizeRef = useResizeObserver<HTMLDivElement>(() => {
        setIsMobile(window.innerWidth < theme.breakpoints.values.sm);
    });

    const columnsMemo = useMemo(() => {
        const columnsAdjusted = columns.map((c) => {
            // Get column width from local storage
            let width: number | null | undefined;

            if (tableId) {
                const columnSizeStorageValue = localStorage.getItem(`${columnSizeLocalStorageKey}-${tableId}-${c.field}`);
                if (columnSizeStorageValue) {
                    width = Number(columnSizeStorageValue);
                }
            }

            return {
                ...c,
                cellClassName: `${c.cellClassName || ''} mui-datagrid-cell-narrow-on-mobile`,
                renderCell: c.renderCell || ((params: ExtendedGridRenderCellParams) => (
                    <CellRenderer
                        customType={params.colDef.customType}
                        value={params.value}
                        width={params.width}
                        rowHeight={rowHeight}
                        params={params.colDef}
                    />
                )),
                renderHeader: c.renderHeader || headerRenderer,
                ...resolveCustomTypeOperators(c),
                ...width && {
                    flex: undefined,
                    width
                }
            } satisfies ExtendedGridColDef;
        });

        // Reorder columns based on saves order (if provided)
        if (tableId) {
            columnsAdjusted.forEach((c) => {
                const columnOrderingStorageValue = localStorage.getItem(`${columnOrderingLocalStorageKey}-${tableId}-${c.field}`);
                if (!columnOrderingStorageValue) return;

                const order = JSON.parse(columnOrderingStorageValue);
                if (order != null) {
                    // Move column to new index
                    const index = columnsAdjusted.findIndex((x) => x.field === c.field);
                    columnsAdjusted.splice(index, 1);
                    columnsAdjusted.splice(order, 0, c);
                }
            });
        }

        return columnsAdjusted;
    }, [tableId, columns, rowHeight]);

    /**
     * Handles rows scroll end action.
     */
    const handleRowsScrollEnd = (params: GridRowScrollEndParams) => {
        if (!infiniteLoading) return;

        console.debug('Infinite loading: loading next page', params);
        handlePaginationModelChange({ page: pageIndex + 1, pageSize });
    };

    /**
     * Handles the column resize action.
     *
     * @param params Grid column resize params
     */
    const handleOnColumnWidthChange = (params: GridColumnResizeParams) => {
        if (tableId && params.width) {
            localStorage.setItem(`${columnSizeLocalStorageKey}-${tableId}-${params.colDef.field}`, params.width.toString());
        }
    };

    // Column pinning
    const [pinnedColumns, setPinnedColumns] = useState(() => {
        const savedPinnedColumns = localStorage.getItem(`${columnPinningLocalStorageKey}-${tableId}`);
        return tableId && savedPinnedColumns != null
            ? JSON.parse(savedPinnedColumns)
            : null
    });

    /**
     * Handles pinned columns change action.
     * 
     * @param newPinnedColumns The new pinned columns.
     */
    const handlePinnedColumnsChange = (newPinnedColumns: GridPinnedColumnFields) => {
        if (tableId) {
            localStorage.setItem(`${columnPinningLocalStorageKey}-${tableId}`, JSON.stringify(newPinnedColumns));
        }
        setPinnedColumns(newPinnedColumns);
    };

    /**
     * Handles column order change.
     * 
     * @param newColumnOrder The new column order.
     */
    const handleColumnOrderChange = (newColumnOrder: GridColumnOrderChangeParams) => {
        if (tableId) {
            localStorage.setItem(
                `${columnOrderingLocalStorageKey}-${tableId}-${newColumnOrder.column.field}`,
                JSON.stringify(newColumnOrder.targetIndex));
        }
    };

    return {
        props: {
            ref: resizeRef,
            rows: allRows,
            rowCount: rows.totalRows,
            pageSizeOptions: [pageSize],
            density: density ?? (isMobile ? 'compact' : 'standard'),
            sx: (theme: Theme) => ({
                '& .MuiDataGrid-row': {
                    cursor: onRowClick !== undefined ? 'pointer' : 'default'
                },
                ...dataGridSx(theme)
            }),
            columns: columnsMemo,
            columnVisibilityModel: columnVisibility,
            onColumnVisibilityModelChange: handleColumnVisibilityChange,
            onColumnWidthChange: handleOnColumnWidthChange,
            onColumnOrderChange: handleColumnOrderChange,
            pinnedColumns,
            onPinnedColumnsChange: handlePinnedColumnsChange,
            pagination: !infiniteLoading && enablePagination,
            paginationMode: 'server',
            paginationModel: {
                page: Math.max(pageIndex, 0),
                pageSize,
            },
            hideFooterPagination: infiniteLoading,
            onPaginationModelChange: handlePaginationModelChange,
            sortingMode: 'server',
            sortModel,
            disableDensitySelector: true,
            onSortModelChange: handleSortModelChange,
            disableColumnFilter: !enableColumnFilters,
            filterMode: 'server',
            filterDebounceMs: 500,
            onFilterModelChange: handleFilterModelChange,
            hideFooterSelectedRowCount: true,
            loading,
            localeText: {
                noRowsLabel: 'Nema zapisa',
                ...localeText
            },
            onRowClick,
            rowHeight,
            scrollEndThreshold: rowHeight * Math.round(pageSize / 2),
            onRowsScrollEnd: handleRowsScrollEnd,
            onCellKeyDown: handleCellKeyDown,
            columnHeaderHeight: rowHeight + 1,
            disableRowSelectionOnClick: !selection,
            checkboxSelection,
            // Keep select-all scoped to loaded rows when paginating on the server.
            disableRowSelectionExcludeModel: true,
            rowSelectionModel: customSelectionModel,
            onRowSelectionModelChange: handleRowSelectionModelChange,
            slots,
            slotProps: {
                columnsManagement: {
                    disableShowHideToggle: true
                },
                loadingOverlay: {
                    variant: 'linear-progress',
                    noRowsVariant: 'skeleton'
                },
                ...slotProps
            },
            keepNonExistentRowsSelected
        },
        refreshTable: handleTableRefresh,
        isSelectAll: isAllItemsSelected,
        setIsSelectAll: setIsAllItemsSelected,
        isAnySelected: customSelectionModel.type === 'include'
            ? customSelectionModel.ids.size > 0
            : rows.totalRows > customSelectionModel.ids.size,
    };
}
