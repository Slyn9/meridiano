{{--
    Selector de cantidad con − y + (Alpine). `label` nombra el grupo («Cantidad de Lomo saltado»);
    `name` agrega un campo oculto para enviar el valor en un formulario. Emite `change` con el valor
    nuevo en `$event.detail`, y los atributos sueltos (x-on:change, wire:model) llegan al grupo.
--}}
@props(['label', 'name' => null, 'value' => 1, 'min' => 0, 'max' => null, 'step' => 1])
<div role="group" aria-label="{{ $label }}"
     x-data="{ value: {{ (int) $value }}, min: {{ (int) $min }}, max: {{ $max === null ? 'Infinity' : (int) $max }}, step: {{ (int) $step }},
               set(next) { this.value = Math.min(this.max, Math.max(this.min, next)); this.$dispatch('change', this.value) } }"
     {{ $attributes->class(['dn-stepper']) }}>
    <button type="button" class="dn-stepper-btn" aria-label="Quitar uno" x-on:click="set(value - step)" x-bind:disabled="value <= min" @disabled($value <= $min)>
        <x-dn::icon name="minus" size="18" />
    </button>
    <output class="dn-stepper-value" aria-live="polite" x-text="value">{{ $value }}</output>
    <button type="button" class="dn-stepper-btn" aria-label="Agregar uno" x-on:click="set(value + step)" x-bind:disabled="value >= max" @disabled($max !== null && $value >= $max)>
        <x-dn::icon name="plus" size="18" />
    </button>
    @if ($name)
        <input type="hidden" name="{{ $name }}" x-bind:value="value" value="{{ $value }}">
    @endif
</div>
