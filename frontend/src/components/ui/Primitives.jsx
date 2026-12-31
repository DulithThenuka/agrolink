import React from 'react';

const cn = (...classes) => classes.filter(Boolean).join(' ');

export const Button = ({
  variant = 'primary',
  size = 'md',
  className = '',
  children,
  ...props
}) => {
  const variants = {
    primary:
      'bg-botanical hover:bg-botanical-600 text-canvas border border-botanical shadow-xs',
    secondary:
      'bg-white hover:bg-parchment/70 text-ink border border-hairline hover:border-hairline-strong',
    accent:
      'bg-terracotta hover:bg-terracotta-700 text-white border border-terracotta shadow-xs',
    ghost:
      'bg-transparent hover:bg-botanical-50/80 text-botanical-700 border border-transparent',
    glass:
      'liquid-glass text-botanical hover:bg-white/95',
  };

  const sizes = {
    sm: 'px-3.5 py-2 text-xs rounded-lg gap-1.5',
    md: 'px-5 py-2.5 text-sm rounded-xl gap-2',
    lg: 'px-6 py-3.5 text-sm rounded-xl gap-2.5',
  };

  return (
    <button
      className={cn(
        'inline-flex items-center justify-center font-semibold transition-all duration-200 cursor-pointer disabled:opacity-55 disabled:cursor-not-allowed focus:outline-none focus:ring-2 focus:ring-botanical-500/30',
        variants[variant] || variants.primary,
        sizes[size] || sizes.md,
        className
      )}
      {...props}
    >
      {children}
    </button>
  );
};

export const Badge = ({
  tone = 'botanical',
  dot = false,
  className = '',
  children,
}) => {
  const tones = {
    botanical: 'bg-botanical-50 text-botanical-700 border-botanical-200',
    terracotta: 'bg-terracotta-50 text-terracotta-700 border-terracotta-200',
    ochre: 'bg-ochre-50 text-ochre-700 border-ochre-100',
    neutral: 'bg-parchment/80 text-ink-muted border-hairline',
    dark: 'bg-botanical text-canvas border-botanical',
  };

  const dotColors = {
    botanical: 'bg-botanical-500',
    terracotta: 'bg-terracotta',
    ochre: 'bg-ochre',
    neutral: 'bg-ink-subtle',
    dark: 'bg-botanical-300',
  };

  return (
    <span
      className={cn(
        'inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full border font-mono text-[10px] font-semibold uppercase tracking-[0.12em]',
        tones[tone] || tones.botanical,
        className
      )}
    >
      {dot && (
        <span className={cn('w-1.5 h-1.5 rounded-full shrink-0', dotColors[tone] || dotColors.botanical)} />
      )}
      {children}
    </span>
  );
};

export const HairlineCard = ({
  interactive = false,
  looseleaf = false,
  className = '',
  children,
  ...props
}) => {
  return (
    <div
      className={cn(
        'rounded-2xl border border-hairline bg-white',
        looseleaf && 'looseleaf-surface',
        interactive &&
          'transition-all duration-250 hover:border-botanical-400/50 hover:shadow-editorial hover:-translate-y-0.5',
        className
      )}
      {...props}
    >
      {children}
    </div>
  );
};

export const SectionHeader = ({
  eyebrow,
  title,
  description,
  action,
  className = '',
}) => (
  <div
    className={cn(
      'flex flex-col md:flex-row md:items-end justify-between gap-4 pb-6 border-b border-hairline',
      className
    )}
  >
    <div className="space-y-2 max-w-2xl">
      {eyebrow && <p className="eyebrow-mono">{eyebrow}</p>}
      <h2 className="font-display text-2xl sm:text-3xl lg:text-[2.15rem] font-semibold text-botanical leading-[1.12] tracking-tight">
        {title}
      </h2>
      {description && (
        <p className="text-sm sm:text-base text-ink-muted leading-relaxed">
          {description}
        </p>
      )}
    </div>
    {action && <div className="shrink-0">{action}</div>}
  </div>
);

export const MetricCell = ({
  label,
  value,
  unit,
  meta,
  status,
  className = '',
}) => (
  <div className={cn('p-5 sm:p-6 flex flex-col justify-between gap-3', className)}>
    <div className="flex items-center justify-between gap-2">
      <span className="font-mono text-[10px] font-semibold uppercase tracking-[0.14em] text-ink-subtle">
        {label}
      </span>
      {status}
    </div>
    <div>
      <div className="flex items-baseline gap-1.5">
        <span className="font-display text-2xl sm:text-3xl font-semibold text-botanical tabular-nums tracking-tight">
          {value}
        </span>
        {unit && (
          <span className="font-mono text-xs text-ink-subtle">{unit}</span>
        )}
      </div>
      {meta && <p className="text-xs text-ink-muted mt-1">{meta}</p>}
    </div>
  </div>
);
