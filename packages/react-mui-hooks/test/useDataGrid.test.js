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
