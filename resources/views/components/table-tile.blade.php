{{--
    Mesa del plano de un POS. status: free · reserved · occupied · attention · bill · blocked.
    `label` es el número de la mesa (se anuncia «Mesa 5»); `meta` (tiempo, monto, hora de la reserva) y
    `detail` (el mozo) son líneas opcionales; `icon` cambia el ícono del estado (qr-code en «Por atender»);
    `selected` marca la mesa abierta en el panel y `alert` resalta una vez un cambio que pide acción.
    Los atributos sueltos (wire:click, x-on:click, style con la posición) llegan al botón.
--}}
@props([
    'label',
    'status' => 'free',
    'statusLabel' => null,
    'icon' => null,
    'shape' => 'square',
    'seats' => null,
    'meta' => null,
    'detail' => null,
    'selected' => null,
    'alert' => false,
])
@php
    $states = [
        'free' => ['Libre', null],
        'reserved' => ['Reservada', 'calendar-check'],
        'occupied' => ['Ocupada', 'users-round'],
        'attention' => ['Por atender', 'bell-ring'],
        'bill' => ['Cuenta', 'receipt'],
        'blocked' => ['Bloqueada', 'ban'],
    ];
    [$defaultLabel, $defaultIcon] = $states[$status] ?? throw new InvalidArgumentException("Estado de mesa desconocido: {$status}");
    $iconName = $icon ?? $defaultIcon;
@endphp
<button type="button" @if ($selected !== null) aria-pressed="{{ $selected ? 'true' : 'false' }}" @endif {{ $attributes->class([
    'dn-table-tile',
    'dn-table-tile--'.$status,
    'dn-table-tile--round' => $shape === 'round',
    'dn-table-tile--alert' => $alert,
]) }}>
    <span class="dn-table-tile-head">
        <span class="dn-table-tile-label"><span class="dn-sr-only">Mesa </span>{{ $label }}</span>
        @if ($seats !== null && $shape !== 'round')
            <span class="dn-table-tile-seats"><x-dn::icon name="armchair" size="12" />{{ $seats }}<span class="dn-sr-only"> sillas</span></span>
        @endif
    </span>
    <span class="dn-table-tile-status">
        @if ($iconName)
            <x-dn::icon :name="$iconName" size="14" />
        @else
            <span class="dn-table-tile-dot" aria-hidden="true"></span>
        @endif
        <span class="dn-sr-only">, </span>{{ $statusLabel ?? $defaultLabel }}
    </span>
    @if ($meta)
        <span class="dn-table-tile-meta"><span class="dn-sr-only">, </span>{{ $meta }}</span>
    @endif
    @if ($detail)
        <span class="dn-table-tile-meta"><span class="dn-sr-only">, </span>{{ $detail }}</span>
    @endif
</button>
