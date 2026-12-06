import { DnIcon } from './icon';

interface QuantityStepperProps {
    value: number;
    onChange: (value: number) => void;
    /** Qué cantidad cambia («Cantidad de Lomo saltado»): nombre del grupo. */
    label: string;
    min?: number;
    max?: number;
    step?: number;
    disabled?: boolean;
    className?: string;
}

/** Selector de cantidad con − y + (misma estructura que `<x-dn::quantity-stepper>`). */
export function QuantityStepper({ value, onChange, label, min = 0, max = Number.POSITIVE_INFINITY, step = 1, disabled = false, className }: QuantityStepperProps) {
    const clamp = (next: number) => Math.min(max, Math.max(min, next));

    return (
        <div role="group" aria-label={label} className={['dn-stepper', className].filter(Boolean).join(' ')}>
            <button type="button" className="dn-stepper-btn" aria-label="Quitar uno" disabled={disabled || value <= min} onClick={() => onChange(clamp(value - step))}>
                <DnIcon name="minus" size={18} />
            </button>
            <output className="dn-stepper-value" aria-live="polite">
                {value}
            </output>
            <button type="button" className="dn-stepper-btn" aria-label="Agregar uno" disabled={disabled || value >= max} onClick={() => onChange(clamp(value + step))}>
                <DnIcon name="plus" size={18} />
            </button>
        </div>
    );
}
