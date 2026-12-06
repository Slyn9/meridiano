import { type ButtonHTMLAttributes, type ReactNode } from 'react';
import { DnIcon } from './icon';
import { type DnIconName } from './icons';

export type TableTileStatus = 'free' | 'reserved' | 'occupied' | 'attention' | 'bill' | 'blocked';
export type TableTileShape = 'square' | 'rect' | 'round';

const STATUS: Record<TableTileStatus, { label: string; icon: DnIconName | null }> = {
    free: { label: 'Libre', icon: null },
    reserved: { label: 'Reservada', icon: 'calendar-check' },
    occupied: { label: 'Ocupada', icon: 'users-round' },
    attention: { label: 'Por atender', icon: 'bell-ring' },
    bill: { label: 'Cuenta', icon: 'receipt' },
    blocked: { label: 'Bloqueada', icon: 'ban' },
};

interface TableTileProps extends Omit<ButtonHTMLAttributes<HTMLButtonElement>, 'children'> {
    /** El número o nombre de la mesa («5», «B2»). Se anuncia como «Mesa 5». */
    label: string;
    status: TableTileStatus;
    /** Texto del estado; por defecto, el de la tabla de estados de mesa. */
    statusLabel?: string;
    /** Ícono del motivo cuando no es el del estado (por ejemplo `qr-code` en «Por atender»). */
    icon?: DnIconName;
    shape?: TableTileShape;
    seats?: number;
    /** Primera línea de detalle: tiempo transcurrido, monto, hora de la reserva. */
    meta?: ReactNode;
    /** Segunda línea de detalle: el mozo. */
    detail?: ReactNode;
    /** Mesa seleccionada (su panel está abierto). */
    selected?: boolean;
    /** Marca una vez el cambio a un estado que pide acción. */
    alert?: boolean;
}

/** Mesa del plano del POS (design-principles §5 de RestApp; misma estructura que `<x-dn::table-tile>`). */
export function TableTile({
    label,
    status,
    statusLabel,
    icon,
    shape = 'square',
    seats,
    meta,
    detail,
    selected,
    alert,
    className,
    type = 'button',
    ...props
}: TableTileProps) {
    const state = STATUS[status];
    const iconName = icon ?? state.icon;

    return (
        <button
            type={type}
            aria-pressed={selected === undefined ? undefined : selected}
            className={[
                'dn-table-tile',
                `dn-table-tile--${status}`,
                shape === 'round' && 'dn-table-tile--round',
                alert && 'dn-table-tile--alert',
                className,
            ]
                .filter(Boolean)
                .join(' ')}
            {...props}
        >
            <span className="dn-table-tile-head">
                <span className="dn-table-tile-label">
                    <span className="dn-sr-only">Mesa </span>
                    {label}
                </span>
                {seats !== undefined && shape !== 'round' && (
                    <span className="dn-table-tile-seats">
                        <DnIcon name="armchair" size={12} />
                        {seats}
                        <span className="dn-sr-only"> sillas</span>
                    </span>
                )}
            </span>
            <span className="dn-table-tile-status">
                {iconName ? <DnIcon name={iconName} size={14} /> : <span className="dn-table-tile-dot" aria-hidden="true" />}
                <span className="dn-sr-only">, </span>
                {statusLabel ?? state.label}
            </span>
            {meta && (
                <span className="dn-table-tile-meta">
                    <span className="dn-sr-only">, </span>
                    {meta}
                </span>
            )}
            {detail && (
                <span className="dn-table-tile-meta">
                    <span className="dn-sr-only">, </span>
                    {detail}
                </span>
            )}
        </button>
    );
}
