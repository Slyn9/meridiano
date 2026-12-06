// recipes.layered.css: las mismas recetas, en la capa `components` (apps con Tailwind v4).
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';

const css = (path) => readFileSync(new URL(`../resources/css/${path}`, import.meta.url), 'utf8');

test('recipes.layered.css importa recipes.css dentro de la capa components y nada más', () => {
    const rules = css('recipes.layered.css').replace(/\/\*[\s\S]*?\*\//g, '').trim();
    assert.equal(rules, "@import './recipes.css' layer(components);");
});

test('recipes.css sigue sin capa: las apps Bootstrap y de CSS plano no cambian', () => {
    assert.doesNotMatch(css('recipes.css').replace(/\/\*[\s\S]*?\*\//g, ''), /@layer|layer\(/);
});
