import assert from 'node:assert/strict';
import { mock, test } from 'node:test';
import { act, createElement } from 'react';
import { createRoot } from 'react-dom/client';

// The UI barrel imports date picker adapters that Node cannot resolve.
mock.module('@enterwell/react-ui', { exports: { Select: () => null } });
const { useDataGrid } = await import('../dist/index.js');

globalThis.IS_REACT_ACT_ENVIRONMENT = true;
globalThis.window = { innerWidth: 1024, HTMLIFrameElement: class {} };
Object.defineProperty(globalThis, 'localStorage', { value: { getItem: () => null } });

async function mountGrid(t, infiniteLoading = false, tableId) {
    // The probe renders no DOM nodes.
    const root = createRoot({
        nodeType: 1, tagName: 'DIV', addEventListener() {},
        ownerDocument: { addEventListener() {} }
    });
    t.after(async () => { await act(() => root.unmount()); });

    const requests = [];
    const options = {
        columns: [{ field: 'id' }],
        defaultSort: [{ field: 'id', sort: 'asc' }],
        pageSize: 1,
        infiniteLoading,
        tableId,
        onPage(page, _size, sort, filter) {
            const { promise, resolve, reject } = Promise.withResolvers();
            requests.push({
                page, sort, filter,
                finish: (id, totalRowsCount) => act(async () => resolve({ rows: [{ id }], totalRowsCount })),
                fail: () => act(async () => reject(new Error('stale request')))
            });
            return promise;
        }
    };
    let grid;
    function Probe({ defaults }) {
        grid = useDataGrid({ ...options, columnVisibilityModel: defaults && { ...defaults } });
        return null;
    }
    await act(() => root.render(createElement(Probe)));
    assert.equal(requests.length, 0);
    return {
        requests,
        get props() { return grid.props; },
        setDefaults: (defaults) => act(() => root.render(createElement(Probe, { defaults }))),
        refresh: (keepPage) => act(() => grid.refreshTable(keepPage)),
        page: (page) => act(() => grid.props.onPaginationModelChange({ page })),
        filter: (value) => act(() => grid.props.onFilterModelChange({ items: [{ field: 'id', operator: '=', value }] })),
        sort: (sort) => act(() => grid.props.onSortModelChange([{ field: 'id', sort }])),
        scroll: () => act(() => grid.props.onRowsScrollEnd({}))
    };
}

test('filters replace a pending first page even with a stable default sort', async (t) => {
    const grid = await mountGrid(t);
    await grid.refresh();
    await grid.filter(1);
    await grid.filter(2);
    const [initial, first, latest] = grid.requests;
    assert.deepEqual(grid.requests.map(r => r.page), [0, 0, 0]);
    assert.equal(latest.filter.items[0].value, 2);

    await first.finish(1, 10);
    assert.deepEqual(grid.props.rows, []);
    assert.equal(grid.props.loading, true);
    await latest.finish(2, 1);
    assert.equal(grid.props.loading, false);
    await initial.finish(0, 100);
    assert.deepEqual(grid.props.rows, [{ id: 2 }]);
    assert.equal(grid.props.rowCount, 1);
});

test('sorting and refreshing supersede pending requests on the selected page', async (t) => {
    const grid = await mountGrid(t);
    await grid.page(2);
    await grid.sort('desc');
    await grid.refresh(true);
    assert.deepEqual(grid.requests.map(r => r.page), [2, 2, 2]);
    assert.equal(grid.requests[1].sort[0].sort, 'desc');
    await grid.requests[0].fail();
    assert.equal(grid.props.loading, true);
    await grid.requests[2].finish(3, 10);
    assert.equal(grid.props.loading, false);
    await grid.requests[1].finish(2, 20);
    assert.deepEqual(grid.props.rows, [{ id: 3 }]);
    assert.equal(grid.props.rowCount, 10);
});

test('refresh resets pagination once and discards late results from other pages', async (t) => {
    const grid = await mountGrid(t);
    await grid.page(2);
    await grid.refresh();
    await grid.refresh();
    assert.deepEqual(grid.requests.map(r => r.page), [2, 0, 0]);
    await grid.requests[1].finish(1);
    assert.equal(grid.props.loading, true);
    await grid.requests[2].finish(2);
    assert.equal(grid.props.loading, false);
    await grid.requests[0].finish(3);
    assert.deepEqual(grid.props.rows, [{ id: 2 }]);
});

test('infinite loading merges out-of-order pages only within the current query', async (t) => {
    const grid = await mountGrid(t, true);
    await grid.refresh();
    await grid.scroll();
    await grid.scroll();
    assert.deepEqual(grid.requests.map(r => r.page), [0, 1, 2]);
    await grid.requests[2].finish(3);
    await grid.requests[0].finish(1);
    assert.equal(grid.props.rowCount, 4);
    assert.equal(grid.props.loading, true);
    await grid.requests[1].finish(2);
    assert.deepEqual(grid.props.rows, [{ id: 1 }, { id: 2 }, { id: 3 }]);
    assert.equal(grid.props.rowCount, 4);
    assert.equal(grid.props.loading, false);

    await grid.scroll();
    await grid.filter(4);
    assert.deepEqual(grid.requests.map(r => r.page), [0, 1, 2, 3, 0]);
    await grid.requests[4].finish(4, 1);
    assert.equal(grid.props.loading, false);
    await grid.requests[3].finish(5);
    assert.deepEqual(grid.props.rows, [{ id: 4 }]);
    assert.equal(grid.props.rowCount, 1);
});

test('revisiting an infinite page supersedes only that page', async (t) => {
    const grid = await mountGrid(t, true);
    await grid.page(0);
    await grid.page(1);
    await grid.page(0);
    const [old, other, latest] = grid.requests;
    await old.finish(1);
    await other.finish(2);
    assert.deepEqual(grid.props.rows, [{ id: 2 }]);
    assert.equal(grid.props.loading, true);
    await latest.finish(3);
    assert.deepEqual(grid.props.rows, [{ id: 3 }, { id: 2 }]);
    assert.equal(grid.props.loading, false);
});

test('column visibility follows changed defaults and keeps user edits across equivalent defaults', async (t) => {
    const grid = await mountGrid(t);
    await grid.setDefaults({ id: false });
    assert.deepEqual(grid.props.columnVisibilityModel, { id: false });

    await act(() => grid.props.onColumnVisibilityModelChange({ id: true }));
    await grid.setDefaults({ id: false });
    assert.deepEqual(grid.props.columnVisibilityModel, { id: true });

    await grid.setDefaults({});
    assert.deepEqual(grid.props.columnVisibilityModel, {});
    assert.equal(grid.requests.length, 0);
});

test('changed visibility defaults preserve a saved table preference', async (t) => {
    t.mock.method(localStorage, 'getItem', (key) =>
        key === 'muidatagrid-columnvisibility-orders' ? '{"id":true}' : null);
    const grid = await mountGrid(t, false, 'orders');
    await grid.setDefaults({ id: false });
    assert.deepEqual(grid.props.columnVisibilityModel, { id: true });
});
