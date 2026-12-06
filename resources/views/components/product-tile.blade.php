{{--
    Mosaico de producto de un POS o una carta. `price` va ya formateado («S/ 39.00»); sin `image` se
    muestra `icon`. `soldOut` deshabilita el mosaico y lo dice en texto (`soldOutLabel`).
    `layout="list"` es la fila con miniatura del teléfono. Los atributos sueltos llegan al botón.
--}}
@props([
    'name',
    'price',
    'image' => null,
    'icon' => 'utensils',
    'soldOut' => false,
    'soldOutLabel' => 'Agotado',
    'layout' => 'tile',
])
<button type="button" @disabled($soldOut || $attributes->get('disabled')) {{ $attributes->except('disabled')->class(['dn-product-tile', 'dn-product-tile--list' => $layout === 'list']) }}>
    @if ($image)
        <img class="dn-product-tile-media" src="{{ $image }}" alt="" loading="lazy">
    @else
        <span class="dn-product-tile-media dn-product-tile-media--empty"><x-dn::icon :name="$icon" :size="$layout === 'list' ? 24 : 32" /></span>
    @endif
    <span class="dn-product-tile-body">
        <span class="dn-product-tile-name">{{ $name }}</span>
        <span class="dn-product-tile-price">{{ $price }}</span>
    </span>
    @if ($soldOut)
        <span class="dn-product-tile-flag"><span class="dn-sr-only">, </span>{{ $soldOutLabel }}</span>
    @endif
</button>
