import { type ButtonHTMLAttributes, type ReactNode } from 'react';
import { DnIcon } from './icon';
import { type DnIconName } from './icons';

interface ProductTileProps extends Omit<ButtonHTMLAttributes<HTMLButtonElement>, 'children'> {
    name: string;
    /** El precio ya formateado («S/ 39.00»). */
    price: ReactNode;
    /** URL de la foto; sin ella se muestra el ícono (en `menu`, nada). */
    image?: string | null;
    /** Ícono cuando no hay foto (por defecto `utensils`). */
    icon?: DnIconName;
    /** Agotado: el mosaico queda deshabilitado y lo dice en texto. */
    soldOut?: boolean;
    /** Texto de la etiqueta de agotado. */
    soldOutLabel?: string;
    /**
     * `tile`: mosaico del POS. `list`: fila con miniatura (teléfono). `menu`: la fila de una carta,
     * con la descripción, una línea de datos (`meta`) y la foto a la derecha (0.8.2).
     */
    layout?: 'tile' | 'list' | 'menu';
    /** La descripción del plato, en dos líneas como máximo (solo `menu`). */
    description?: ReactNode;
    /** Una línea de datos bajo la descripción, como los alérgenos (solo `menu`). */
    meta?: ReactNode;
}

/** Mosaico de producto del POS y de la carta QR (misma estructura que `<x-dn::product-tile>`). */
export function ProductTile({
    name,
    price,
    image,
    icon = 'utensils',
    soldOut = false,
    soldOutLabel = 'Agotado',
    layout = 'tile',
    description,
    meta,
    className,
    disabled,
    type = 'button',
    ...props
}: ProductTileProps) {
    const menu = layout === 'menu';
    const flag = soldOut && (
        <span className="dn-product-tile-flag">
            <span className="dn-sr-only">, </span>
            {soldOutLabel}
        </span>
    );

    return (
        <button
            type={type}
            disabled={disabled || soldOut}
            className={['dn-product-tile', layout !== 'tile' && `dn-product-tile--${layout}`, className].filter(Boolean).join(' ')}
            {...props}
        >
            {image ? (
                <img className="dn-product-tile-media" src={image} alt="" loading="lazy" />
            ) : menu ? null : (
                <span className="dn-product-tile-media dn-product-tile-media--empty">
                    <DnIcon name={icon} size={layout === 'list' ? 24 : 32} />
                </span>
            )}
            <span className="dn-product-tile-body">
                <span className="dn-product-tile-name">{name}</span>
                {menu && description && <span className="dn-product-tile-description">{description}</span>}
                {menu && meta && <span className="dn-product-tile-meta">{meta}</span>}
                <span className="dn-product-tile-price">{price}</span>
                {menu && flag}
            </span>
            {!menu && flag}
        </button>
    );
}
