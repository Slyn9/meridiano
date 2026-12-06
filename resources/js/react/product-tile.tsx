import { type ButtonHTMLAttributes, type ReactNode } from 'react';
import { DnIcon } from './icon';
import { type DnIconName } from './icons';

interface ProductTileProps extends Omit<ButtonHTMLAttributes<HTMLButtonElement>, 'children'> {
    name: string;
    /** El precio ya formateado («S/ 39.00»). */
    price: ReactNode;
    /** URL de la foto; sin ella se muestra el ícono. */
    image?: string | null;
    /** Ícono cuando no hay foto (por defecto `utensils`). */
    icon?: DnIconName;
    /** Agotado: el mosaico queda deshabilitado y lo dice en texto. */
    soldOut?: boolean;
    /** Texto de la etiqueta de agotado. */
    soldOutLabel?: string;
    /** Fila con miniatura (teléfono) en lugar de mosaico. */
    layout?: 'tile' | 'list';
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
    className,
    disabled,
    type = 'button',
    ...props
}: ProductTileProps) {
    return (
        <button
            type={type}
            disabled={disabled || soldOut}
            className={['dn-product-tile', layout === 'list' && 'dn-product-tile--list', className].filter(Boolean).join(' ')}
            {...props}
        >
            {image ? (
                <img className="dn-product-tile-media" src={image} alt="" loading="lazy" />
            ) : (
                <span className="dn-product-tile-media dn-product-tile-media--empty">
                    <DnIcon name={icon} size={layout === 'list' ? 24 : 32} />
                </span>
            )}
            <span className="dn-product-tile-body">
                <span className="dn-product-tile-name">{name}</span>
                <span className="dn-product-tile-price">{price}</span>
            </span>
            {soldOut && (
                <span className="dn-product-tile-flag">
                    <span className="dn-sr-only">, </span>
                    {soldOutLabel}
                </span>
            )}
        </button>
    );
}
