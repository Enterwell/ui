import assert from 'node:assert/strict';
import { mock, test } from 'node:test';
import { createElement } from 'react';
import { renderToStaticMarkup } from 'react-dom/server';

// The unrelated Select import pulls in date pickers that require a bundler.
mock.module('@enterwell/react-ui', { exports: { Select: () => null } });
const { useDataGrid } = await import('../dist/index.js');

globalThis.window = { innerWidth: 1024 };
Object.defineProperty(globalThis, 'localStorage', { value: { getItem: () => null } });

function ColorCell({ value }) {
    const { props } = useDataGrid({
        columns: [{ field: 'status', customType: 'color' }],
        onPage: async () => ({ rows: [] })
    });
    const [colDef] = props.columns;
    return colDef.renderCell({ colDef, value });
}

function renderCell(value) {
    return renderToStaticMarkup(createElement(ColorCell, { value }));
}

test('color cells show the label alongside a decorative swatch', () => {
    const html = renderCell({ value: 'Ready', color: '#008800' });
    assert.match(html, />Ready</);
    assert.match(html, /aria-hidden="true"/);
    assert.match(html, /background-color:#008800/);
});

test('color cells without a color still show the label', () => {
    for (const color of [undefined, '', '  ']) {
        const html = renderCell({ value: 'Pending', color });
        assert.match(html, />Pending</);
        assert.doesNotMatch(html, /aria-hidden="true"/);
    }
});

test('empty color cells never render a swatch alone', () => {
    for (const value of [null, undefined, { value: '', color: 'red' }, { value: '  ', color: 'red' }]) {
        assert.equal(renderCell(value), '');
    }
});

test('server pagination uses explicit MUI X row IDs and reports selection changes', () => {
    const selected = { type: 'include', ids: new Set([0, 'second']) };
    const cleared = { type: 'include', ids: new Set() };
    const states = [];

    function Selection() {
        const { props, isAnySelected } = useDataGrid({
            columns: [{ field: 'id' }],
            checkboxSelection: true,
            onPage: async () => ({ rows: [] })
        });
        assert.equal(props.disableRowSelectionExcludeModel, true);
        states.push([props.rowSelectionModel, isAnySelected]);
        if (states.length === 1) props.onRowSelectionModelChange(selected);
        if (states.length === 2) props.onRowSelectionModelChange(cleared);
        return null;
    }

    renderToStaticMarkup(createElement(Selection));
    assert.deepEqual(states, [
        [{ type: 'include', ids: new Set() }, false],
        [selected, true],
        [cleared, false]
    ]);
});

test('boolean filters accept MUI X cell values and distinguish false from an empty filter', () => {
    function BooleanColumn() {
        const { props } = useDataGrid({
            columns: [{ field: 'enabled', customType: 'boolean' }],
            onPage: async () => ({ rows: [] })
        });
        const [operator] = props.columns[0].filterOperators;
        const item = { field: 'enabled', operator: operator.value };
        assert.equal(operator.getApplyFilterFn(item), null);
        for (const value of [false, 'false']) {
            const matches = operator.getApplyFilterFn({ ...item, value });
            assert.equal(matches(false), true);
            assert.equal(matches(true), false);
            assert.equal(operator.getValueAsString(value), 'Ne');
        }
        return null;
    }

    renderToStaticMarkup(createElement(BooleanColumn));
});
