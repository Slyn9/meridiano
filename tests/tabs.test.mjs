// Pestañas: la barra de la activa no desborda el contenedor (que se desplaza en horizontal).
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';

const css = readFileSync(new URL('../resources/css/recipes.css', import.meta.url), 'utf8').replace(/\/\*[\s\S]*?\*\//g, '');

/** El cuerpo de la primera regla cuyo selector es exactamente `selector`. */
function rule(selector) {
    const escaped = selector.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
    return css.match(new RegExp(`(?:^|\\n)${escaped}\\s*\\{([^}]*)\\}`))?.[1] ?? '';
}

test('.dn-tab no usa margen negativo: con overflow-x: auto aparecía una barra vertical', () => {
    assert.match(rule('.dn-tabs'), /overflow-x:\s*auto/);
    assert.doesNotMatch(rule('.dn-tab'), /margin-bottom:\s*-/);
});

test('.dn-tabs dibuja su línea inferior sin borde (la barra de la activa la cubre)', () => {
    assert.doesNotMatch(rule('.dn-tabs'), /border-bottom/);
    assert.match(rule('.dn-tabs'), /box-shadow:\s*inset 0 -1px 0 var\(--dn-divider\)/);
});
