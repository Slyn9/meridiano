{{--
    Mosaico de producto de un POS o una carta. `price` va ya formateado («S/ 39.00»); sin `image` se
    muestra `icon`. `soldOut` deshabilita el mosaico y lo dice en texto (`soldOutLabel`).
    `layout="list"` es la fila con miniatura del teléfono; `layout="menu"` (0.8.2), la fila de una
    carta, con `description`, una línea de datos (`meta`) y la foto a la derecha (sin foto, nada).
    Los atributos sueltos llegan al botón.
--}}
@props([
    'name',
    'price',
    'image' => null,
    'icon' => 'utensils',
    'soldOut' => false,
    'soldOutLabel' => 'Agotado',
    'layout' => 'tile',
    'description' => null,
    'meta' => null,
])
@php($menu = $layout === 'menu')
<button type="button" @disabled($soldOut || $attributes->get('disabled')) {{ $attributes->except('disabled')->class(['dn-product-tile', 'dn-product-tile--list' => $layout === 'list', 'dn-product-tile--menu' => $menu]) }}>
    @if ($image)
        <img class="dn-product-tile-media" src="{{ $image }}" alt="" loading="lazy">
    @elseif (! $menu)
        <span class="dn-product-tile-media dn-product-tile-media--empty"><x-dn::icon :name="$icon" :size="$layout === 'list' ? 24 : 32" /></span>
    @endif
    <span class="dn-product-tile-body">
        <span class="dn-product-tile-name">{{ $name }}</span>
        @if ($menu && filled($description))
            <span class="dn-product-tile-description">{{ $description }}</span>
        @endif
        @if ($menu && filled($meta))
            <span class="dn-product-tile-meta">{{ $meta }}</span>
        @endif
        <span class="dn-product-tile-price">{{ $price }}</span>
        @if ($menu && $soldOut)
            <span class="dn-product-tile-flag"><span class="dn-sr-only">, </span>{{ $soldOutLabel }}</span>
        @endif
    </span>
    @if (! $menu && $soldOut)
        <span class="dn-product-tile-flag"><span class="dn-sr-only">, </span>{{ $soldOutLabel }}</span>
    @endif
</button>
