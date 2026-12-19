// 0.8: densidad táctil y componentes de operación (mesa, producto, cantidad, hoja inferior).
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';

const read = (path) => readFileSync(new URL(`../${path}`, import.meta.url), 'utf8').replace(/\/\*[\s\S]*?\*\//g, '');
const tokens = read('resources/css/tokens.css');
const recipes = read('resources/css/recipes.css');

/** El cuerpo de la primera regla cuyo selector es exactamente `selector`. */
function rule(css, selector) {
    const escaped = selector.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
    return css.match(new RegExp(`(?:^|\\n)${escaped}\\s*\\{([^}]*)\\}`))?.[1] ?? '';
}

function declarations(body) {
    return Object.fromEntries([...body.matchAll(/(--[\w-]+):\s*([^;]+);/g)].map(([, name, value]) => [name, value.trim()]));
}

const DENSITY = ['--dn-control-height-sm', '--dn-control-height-md', '--dn-control-height-lg', '--dn-control-font-size', '--dn-touch-gap'];

test('la densidad compacta conserva las medidas de siempre', () => {
    const compact = declarations(rule(tokens, ':root,\n.dn-density-compact'));
    assert.deepEqual(
        DENSITY.map((name) => compact[name]),
        ['32px', '36px', '40px', '14px', '8px'],
    );
});

test('las zonas táctil y de cocina definen todas las medidas y llegan a 48 y 56 px', () => {
    const touch = declarations(rule(tokens, '.dn-density-touch'));
    const kds = declarations(rule(tokens, '.dn-density-kds'));
    for (const name of DENSITY) {
        assert.ok(touch[name], `falta ${name} en .dn-density-touch`);
        assert.ok(kds[name], `falta ${name} en .dn-density-kds`);
    }
    assert.equal(touch['--dn-control-height-md'], '48px');
    assert.equal(kds['--dn-control-height-md'], '56px');
    assert.equal(kds['--dn-touch-gap'], '12px');
});

test('la densidad no vive dentro de un tema (un .dn-theme-* en una zona táctil no la reinicia)', () => {
    for (const selector of ['.dn-theme-light,\n:root', '.dn-theme-dark,\n.dark']) {
        assert.doesNotMatch(rule(tokens, selector), /--dn-control-height/);
    }
});

test('botones y campos leen el alto de la densidad', () => {
    assert.match(rule(recipes, '.dn-btn'), /height:\s*var\(--dn-control-height-md\)/);
    assert.match(rule(recipes, '.dn-btn--sm'), /height:\s*var\(--dn-control-height-sm\)/);
    assert.match(rule(recipes, '.dn-btn--lg'), /height:\s*var\(--dn-control-height-lg\)/);
    assert.match(rule(recipes, '.dn-input,\n.dn-select,\n.dn-textarea'), /height:\s*var\(--dn-control-height-md\)/);
    assert.match(rule(recipes, '.dn-stepper'), /height:\s*var\(--dn-control-height-md\)/);
});

const OPERATION = recipes.slice(recipes.indexOf('.dn-table-tile {'));

test('las recetas de operación no traen colores literales', () => {
    assert.ok(OPERATION.length > 0);
    const colors = OPERATION.match(/#[0-9a-fA-F]{3,8}\b|rgba?\(|hsla?\(|oklch\(/g) ?? [];
    assert.deepEqual(colors, []);
});

test('cada estado de mesa tiene su receta y usa la familia de color de su estado', () => {
    const families = { occupied: 'primary', attention: 'warning', bill: 'danger', reserved: 'info' };
    for (const [status, family] of Object.entries(families)) {
        const body = rule(recipes, `.dn-table-tile--${status}`);
        assert.match(body, new RegExp(`background:\\s*var\\(--dn-${family}-subtle\\)`), status);
        assert.match(body, new RegExp(`border-color:\\s*var\\(--dn-${family}-border\\)`), status);
    }
    assert.match(rule(recipes, '.dn-table-tile--blocked'), /border-style:\s*dashed/);
    assert.doesNotMatch(rule(recipes, '.dn-table-tile--blocked'), /opacity/);
});

test('las animaciones respetan el movimiento reducido', () => {
    for (const name of ['dn-table-tile-alert', 'dn-bottom-sheet-in', 'dn-attention']) {
        const use = OPERATION.indexOf(`animation: ${name}`);
        assert.ok(use > 0, name);
        const media = OPERATION.lastIndexOf('@media (prefers-reduced-motion: no-preference)', use);
        assert.ok(media >= 0 && use - media < 200, `${name} fuera de prefers-reduced-motion`);
    }
});

test('la fila de carta (0.8.2) pone la foto a la derecha y la etiqueta de agotado en el flujo', () => {
    assert.match(rule(recipes, '.dn-product-tile--menu'), /flex-direction:\s*row;/);
    assert.match(rule(recipes, '.dn-product-tile--menu .dn-product-tile-media'), /order:\s*2/);
    assert.match(rule(recipes, '.dn-product-tile--menu .dn-product-tile-flag'), /position:\s*static/);
    assert.match(rule(recipes, '.dn-product-tile-description'), /-webkit-line-clamp:\s*2/);
    assert.match(rule(recipes, '.dn-product-tile-description'), /color:\s*var\(--dn-text-muted\)/);
});

test('React y Blade ofrecen los mismos layouts de producto y las mismas partes', () => {
    const tsx = readFileSync(new URL('../resources/js/react/product-tile.tsx', import.meta.url), 'utf8');
    const blade = readFileSync(new URL('../resources/views/components/product-tile.blade.php', import.meta.url), 'utf8');
    assert.match(tsx, /layout\?: 'tile' \| 'list' \| 'menu'/);
    for (const part of ['description', 'meta', 'flag', 'price', 'name']) {
        assert.ok(tsx.includes(`dn-product-tile-${part}`), `React sin ${part}`);
        assert.ok(blade.includes(`dn-product-tile-${part}`), `Blade sin ${part}`);
    }
    assert.ok(blade.includes("'dn-product-tile--menu' => $menu"));
});

test('React y Blade comparten los estados de mesa, sus textos y sus íconos', () => {
    const tsx = readFileSync(new URL('../resources/js/react/table-tile.tsx', import.meta.url), 'utf8');
    const blade = readFileSync(new URL('../resources/views/components/table-tile.blade.php', import.meta.url), 'utf8');
    const fromTsx = [...tsx.matchAll(/(\w+): \{ label: '([^']+)', icon: (?:'([\w-]+)'|null) \}/g)].map(([, s, l, i]) => [s, l, i ?? null]);
    const fromBlade = [...blade.matchAll(/'(\w+)' => \['([^']+)', (?:'([\w-]+)'|null)\]/g)].map(([, s, l, i]) => [s, l, i ?? null]);
    assert.equal(fromTsx.length, 6);
    assert.deepEqual(fromBlade, fromTsx);
});
