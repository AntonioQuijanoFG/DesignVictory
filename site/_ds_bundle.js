/* @ds-bundle: {"format":3,"namespace":"VictoryNexusDesignSystem_51806e","components":[{"name":"Button","sourcePath":"components/buttons/Button.jsx"},{"name":"Amount","sourcePath":"components/data-display/Amount.jsx"},{"name":"Avatar","sourcePath":"components/data-display/Avatar.jsx"},{"name":"Card","sourcePath":"components/data-display/Card.jsx"},{"name":"Chip","sourcePath":"components/data-display/Chip.jsx"},{"name":"KpiCard","sourcePath":"components/data-display/KpiCard.jsx"},{"name":"Alert","sourcePath":"components/feedback/Alert.jsx"},{"name":"StatusBadge","sourcePath":"components/feedback/StatusBadge.jsx"},{"name":"Checkbox","sourcePath":"components/forms/Checkbox.jsx"},{"name":"Input","sourcePath":"components/forms/Input.jsx"},{"name":"Select","sourcePath":"components/forms/Select.jsx"},{"name":"Tabs","sourcePath":"components/navigation/Tabs.jsx"},{"name":"Dialog","sourcePath":"components/overlay/Dialog.jsx"},{"name":"Toast","sourcePath":"components/overlay/Toast.jsx"},{"name":"Tooltip","sourcePath":"components/overlay/Tooltip.jsx"}],"sourceHashes":{"components/buttons/Button.jsx":"ec70f1e17135","components/data-display/Amount.jsx":"bc0eb02ba483","components/data-display/Avatar.jsx":"fd6ed5b12fd0","components/data-display/Card.jsx":"739dbab515b2","components/data-display/Chip.jsx":"4a6a3fa9bc94","components/data-display/KpiCard.jsx":"0da339f4de3d","components/feedback/Alert.jsx":"f9b46fca5668","components/feedback/StatusBadge.jsx":"960753708f13","components/forms/Checkbox.jsx":"52161147545e","components/forms/Input.jsx":"7de5a1bf217c","components/forms/Select.jsx":"dfe6086969bb","components/navigation/Tabs.jsx":"c41a54aa2ff6","components/overlay/Dialog.jsx":"e6bc1bfed455","components/overlay/Toast.jsx":"0be2bfdb88fe","components/overlay/Tooltip.jsx":"a57489f411ab","ui_kits/admin/AdminChrome.jsx":"9fefe549d726","ui_kits/admin/AdminCompanies.jsx":"4287bd54b742","ui_kits/admin/AdminOverview.jsx":"23c19f9235b8","ui_kits/banca-mobile/MobileChrome.jsx":"65aad753ca44","ui_kits/banca-mobile/MobileContract.jsx":"ded42e0caf9e","ui_kits/banca-mobile/MobileScreens.jsx":"a89f2022cd63","ui_kits/banca/AppChrome.jsx":"35eed6b8c81f","ui_kits/banca/ContractScreen.jsx":"c5fdbe808841","ui_kits/banca/DashboardScreen.jsx":"15c74fe59f5f","ui_kits/banca/LoginScreen.jsx":"7c7a09c8394f","ui_kits/banca/SettingsScreen.jsx":"e016c6abe713","ui_kits/banca/icons.jsx":"8cb05ff63532","ui_kits/landing/LandingSections.jsx":"028dea95e8f3"},"inlinedExternals":[],"unexposedExports":[{"name":"resolveStatus","sourcePath":"components/feedback/StatusBadge.jsx"}]} */

(() => {

const __ds_ns = (window.VictoryNexusDesignSystem_51806e = window.VictoryNexusDesignSystem_51806e || {});

const __ds_scope = {};

(__ds_ns.__errors = __ds_ns.__errors || []);

// components/buttons/Button.jsx
try { (() => {
function _extends() { return _extends = Object.assign ? Object.assign.bind() : function (n) { for (var e = 1; e < arguments.length; e++) { var t = arguments[e]; for (var r in t) ({}).hasOwnProperty.call(t, r) && (n[r] = t[r]); } return n; }, _extends.apply(null, arguments); }
/**
 * Victory Nexus — Button
 * Primary action control. Radius 8, weight 600, 200ms transitions.
 * Variants mirror the production MUI theme (contained / outlined / text / soft).
 */
function Button({
  children,
  variant = 'contained',
  color = 'primary',
  size = 'md',
  startIcon,
  endIcon,
  fullWidth = false,
  disabled = false,
  pill = false,
  style,
  ...rest
}) {
  const palette = {
    primary: {
      main: 'var(--color-primary)',
      dark: 'var(--color-primary-dark)',
      on: '#fff',
      soft: 'var(--color-primary-light)',
      softText: 'var(--color-primary-dark)'
    },
    error: {
      main: 'var(--color-error)',
      dark: 'var(--color-error-dark)',
      on: '#fff',
      soft: 'var(--color-error-light)',
      softText: 'var(--color-error-dark)'
    },
    success: {
      main: 'var(--color-success)',
      dark: 'var(--color-success-dark)',
      on: '#fff',
      soft: 'var(--color-success-light)',
      softText: 'var(--color-success-dark)'
    },
    neutral: {
      main: 'var(--color-navy)',
      dark: '#000',
      on: '#fff',
      soft: 'var(--neutral-100)',
      softText: 'var(--neutral-700)'
    }
  }[color] || {};
  const sizes = {
    sm: {
      padding: '6px 14px',
      fontSize: '0.8125rem',
      height: 32
    },
    md: {
      padding: '8px 20px',
      fontSize: '0.875rem',
      height: 40
    },
    lg: {
      padding: '13px 28px',
      fontSize: '1rem',
      height: 52
    }
  }[size];
  const base = {
    display: 'inline-flex',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 8,
    fontFamily: 'var(--font-sans)',
    fontWeight: 600,
    fontSize: sizes.fontSize,
    lineHeight: 1,
    padding: sizes.padding,
    borderRadius: pill ? 'var(--radius-pill)' : 'var(--radius-sm)',
    border: '1.5px solid transparent',
    cursor: disabled ? 'not-allowed' : 'pointer',
    transition: 'background var(--dur-base) ease, border-color var(--dur-base) ease, box-shadow var(--dur-base) ease, transform var(--dur-fast) ease',
    width: fullWidth ? '100%' : 'auto',
    whiteSpace: 'nowrap',
    opacity: disabled ? 0.5 : 1,
    boxShadow: 'none'
  };
  const variants = {
    contained: {
      background: palette.main,
      color: palette.on,
      borderColor: palette.main
    },
    outlined: {
      background: 'transparent',
      color: palette.main,
      borderColor: 'var(--border-strong)'
    },
    text: {
      background: 'transparent',
      color: palette.main,
      borderColor: 'transparent',
      padding: sizes.padding
    },
    soft: {
      background: palette.soft,
      color: palette.softText,
      borderColor: 'transparent'
    }
  }[variant];
  const [hover, setHover] = React.useState(false);
  const [active, setActive] = React.useState(false);
  const hoverStyle = !disabled && hover ? {
    contained: {
      background: palette.dark,
      borderColor: palette.dark,
      boxShadow: color === 'primary' ? 'var(--glow-primary)' : 'var(--shadow-2)'
    },
    outlined: {
      borderColor: palette.main,
      background: palette.soft
    },
    text: {
      background: palette.soft
    },
    soft: {
      filter: 'brightness(0.97)'
    }
  }[variant] : {};
  return /*#__PURE__*/React.createElement("button", _extends({
    type: "button",
    disabled: disabled,
    onMouseEnter: () => setHover(true),
    onMouseLeave: () => {
      setHover(false);
      setActive(false);
    },
    onMouseDown: () => setActive(true),
    onMouseUp: () => setActive(false),
    style: {
      ...base,
      ...variants,
      ...hoverStyle,
      transform: active && !disabled ? 'scale(0.97)' : 'scale(1)',
      ...style
    }
  }, rest), startIcon, children, endIcon);
}
Object.assign(__ds_scope, { Button });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/buttons/Button.jsx", error: String((e && e.message) || e) }); }

// components/data-display/Amount.jsx
try { (() => {
/**
 * Victory Nexus — Amount
 * Monetary value with tabular numerals and tight tracking. Mirrors VAmount.
 * es-ES formatting; default € currency.
 */
function Amount({
  value,
  size = 'md',
  currency = '€',
  color = 'var(--text-primary)',
  style
}) {
  const formatted = typeof value === 'number' ? `${value.toLocaleString('es-ES')}${currency}` : value;
  const sizes = {
    sm: {
      fontSize: '0.9375rem',
      fontWeight: 600
    },
    md: {
      fontSize: '1.25rem',
      fontWeight: 700
    },
    lg: {
      fontSize: '1.75rem',
      fontWeight: 800
    }
  }[size];
  return /*#__PURE__*/React.createElement("span", {
    style: {
      fontFamily: 'var(--font-sans)',
      ...sizes,
      letterSpacing: '-0.02em',
      lineHeight: 1.2,
      color,
      fontVariantNumeric: 'tabular-nums',
      ...style
    }
  }, formatted);
}
Object.assign(__ds_scope, { Amount });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/data-display/Amount.jsx", error: String((e && e.message) || e) }); }

// components/data-display/Avatar.jsx
try { (() => {
/**
 * Victory Nexus — Avatar
 * Initials avatar with the brand blue gradient. Used in the header & profile.
 */
function Avatar({
  name = '',
  src,
  size = 36,
  style
}) {
  const initial = name.trim() ? name.trim()[0].toUpperCase() : '?';
  const fs = Math.round(size * 0.4);
  return /*#__PURE__*/React.createElement("div", {
    style: {
      width: size,
      height: size,
      borderRadius: '50%',
      flexShrink: 0,
      display: 'grid',
      placeItems: 'center',
      overflow: 'hidden',
      background: 'linear-gradient(135deg, var(--color-primary) 0%, var(--color-primary-dark) 100%)',
      color: '#fff',
      fontFamily: 'var(--font-sans)',
      fontWeight: 700,
      fontSize: fs,
      boxShadow: '0 4px 8px rgba(37,99,235,0.2)',
      ...style
    }
  }, src ? /*#__PURE__*/React.createElement("img", {
    src: src,
    alt: name,
    style: {
      width: '100%',
      height: '100%',
      objectFit: 'cover'
    }
  }) : initial);
}
Object.assign(__ds_scope, { Avatar });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/data-display/Avatar.jsx", error: String((e && e.message) || e) }); }

// components/data-display/Card.jsx
try { (() => {
function _extends() { return _extends = Object.assign ? Object.assign.bind() : function (n) { for (var e = 1; e < arguments.length; e++) { var t = arguments[e]; for (var r in t) ({}).hasOwnProperty.call(t, r) && (n[r] = t[r]); } return n; }, _extends.apply(null, arguments); }
/**
 * Victory Nexus — Card (surface)
 * The base white surface: 12px radius, 1px slate border, resting shadow.
 * Hover lift is opt-in (interactive). Mirrors VSurfaceCard.
 */
function Card({
  children,
  padding = 'md',
  interactive = false,
  style,
  ...rest
}) {
  const [hover, setHover] = React.useState(false);
  const pad = {
    none: 0,
    sm: 16,
    md: 24,
    lg: 32
  }[padding] ?? 24;
  return /*#__PURE__*/React.createElement("div", _extends({
    onMouseEnter: () => interactive && setHover(true),
    onMouseLeave: () => interactive && setHover(false),
    style: {
      background: 'var(--surface-card)',
      borderRadius: 'var(--radius-md)',
      border: '1px solid var(--border-default)',
      boxShadow: hover ? 'var(--shadow-3)' : 'var(--shadow-1)',
      padding: pad,
      fontFamily: 'var(--font-sans)',
      transform: hover ? 'translateY(-2px)' : 'none',
      transition: 'box-shadow var(--dur-base) ease, transform var(--dur-base) ease',
      cursor: interactive ? 'pointer' : 'default',
      ...style
    }
  }, rest), children);
}
Object.assign(__ds_scope, { Card });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/data-display/Card.jsx", error: String((e && e.message) || e) }); }

// components/data-display/Chip.jsx
try { (() => {
/**
 * Victory Nexus — Chip
 * Compact label, optionally tinted to a service/semantic color with a leading icon.
 * Radius 6, weight 600. Used for service tags and filters.
 */
function Chip({
  label,
  icon,
  color,
  variant = 'soft',
  size = 'sm',
  style
}) {
  const c = color || 'var(--neutral-500)';
  const m = size === 'md' ? {
    fs: '0.75rem',
    px: 10,
    py: 5,
    gap: 6
  } : {
    fs: '0.65rem',
    px: 8,
    py: 4,
    gap: 5
  };
  const styles = variant === 'soft' ? {
    background: `color-mix(in srgb, ${c} 10%, transparent)`,
    color: c,
    border: `1px solid color-mix(in srgb, ${c} 15%, transparent)`
  } : variant === 'solid' ? {
    background: c,
    color: '#fff',
    border: '1px solid transparent'
  } : {
    background: 'transparent',
    color: 'var(--text-secondary)',
    border: '1px solid var(--border-default)'
  };
  return /*#__PURE__*/React.createElement("span", {
    style: {
      display: 'inline-flex',
      alignItems: 'center',
      gap: m.gap,
      padding: `${m.py}px ${m.px}px`,
      borderRadius: 'var(--radius-xs)',
      fontFamily: 'var(--font-sans)',
      fontSize: m.fs,
      fontWeight: 600,
      lineHeight: 1,
      whiteSpace: 'nowrap',
      ...styles,
      ...style
    }
  }, icon && /*#__PURE__*/React.createElement("span", {
    style: {
      display: 'flex',
      flexShrink: 0
    }
  }, icon), label);
}
Object.assign(__ds_scope, { Chip });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/data-display/Chip.jsx", error: String((e && e.message) || e) }); }

// components/data-display/KpiCard.jsx
try { (() => {
/**
 * Victory Nexus — KpiCard
 * Dashboard metric card with a left accent strip, tinted icon chip,
 * tabular-figure value and optional trend pill. Mirrors VKpiCard.
 */
function KpiCard({
  label,
  value,
  icon,
  color = 'var(--color-primary)',
  trend,
  style
}) {
  const [hover, setHover] = React.useState(false);
  const formatted = typeof value === 'number' ? value.toLocaleString('es-ES') : value;
  return /*#__PURE__*/React.createElement("div", {
    onMouseEnter: () => setHover(true),
    onMouseLeave: () => setHover(false),
    style: {
      position: 'relative',
      overflow: 'hidden',
      flex: 1,
      background: 'var(--surface-card)',
      borderRadius: 'var(--radius-md)',
      border: '1px solid var(--border-default)',
      boxShadow: hover ? 'var(--shadow-2)' : 'var(--shadow-1)',
      transform: hover ? 'translateY(-1px)' : 'none',
      transition: 'box-shadow var(--dur-base) ease, transform var(--dur-base) ease',
      padding: 20,
      display: 'flex',
      justifyContent: 'space-between',
      alignItems: 'center',
      fontFamily: 'var(--font-sans)',
      ...style
    }
  }, /*#__PURE__*/React.createElement("span", {
    style: {
      position: 'absolute',
      top: 0,
      left: 0,
      width: 3,
      height: '100%',
      background: color,
      borderRadius: '3px 0 0 3px'
    }
  }), /*#__PURE__*/React.createElement("div", null, /*#__PURE__*/React.createElement("div", {
    style: {
      fontSize: 'var(--type-label-size)',
      fontWeight: 600,
      letterSpacing: 'var(--type-label-ls)',
      textTransform: 'uppercase',
      color: 'var(--text-secondary)',
      marginBottom: 6
    }
  }, label), /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      alignItems: 'baseline',
      gap: 8
    }
  }, /*#__PURE__*/React.createElement("span", {
    style: {
      fontSize: 'var(--type-kpi-size)',
      fontWeight: 800,
      letterSpacing: 'var(--type-kpi-ls)',
      lineHeight: 1.1,
      color: 'var(--text-primary)',
      fontVariantNumeric: 'tabular-nums'
    }
  }, formatted), trend !== undefined && /*#__PURE__*/React.createElement("span", {
    style: {
      display: 'inline-flex',
      alignItems: 'center',
      gap: 2,
      padding: '2px 6px',
      borderRadius: 6,
      fontSize: '0.65rem',
      fontWeight: 700,
      background: trend >= 0 ? 'rgba(5,150,105,0.1)' : 'rgba(220,38,38,0.1)',
      color: trend >= 0 ? 'var(--color-success)' : 'var(--color-error)'
    }
  }, /*#__PURE__*/React.createElement("svg", {
    width: "11",
    height: "11",
    viewBox: "0 0 24 24",
    fill: "none",
    stroke: "currentColor",
    strokeWidth: "3"
  }, /*#__PURE__*/React.createElement("path", {
    d: trend >= 0 ? 'M4 18l8-8 4 4 4-7' : 'M4 6l8 8 4-4 4 7',
    strokeLinecap: "round",
    strokeLinejoin: "round"
  })), Math.abs(trend), "%"))), icon && /*#__PURE__*/React.createElement("div", {
    style: {
      position: 'relative',
      width: 40,
      height: 40,
      borderRadius: 'var(--radius-sm)',
      display: 'grid',
      placeItems: 'center',
      flexShrink: 0,
      color
    }
  }, /*#__PURE__*/React.createElement("span", {
    style: {
      position: 'absolute',
      inset: 0,
      borderRadius: 'var(--radius-sm)',
      background: color,
      opacity: 0.1
    }
  }), /*#__PURE__*/React.createElement("span", {
    style: {
      position: 'relative',
      display: 'flex'
    }
  }, icon)));
}
Object.assign(__ds_scope, { KpiCard });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/data-display/KpiCard.jsx", error: String((e && e.message) || e) }); }

// components/feedback/Alert.jsx
try { (() => {
/**
 * Victory Nexus — Alert
 * Inline feedback banner. Soft tinted surface, semantic icon, optional title.
 */
const KIND = {
  success: {
    fg: 'var(--color-success-dark)',
    bg: 'var(--color-success-light)',
    icon: 'M9 12l2 2 4-4',
    ring: 'var(--color-success)'
  },
  error: {
    fg: 'var(--color-error-dark)',
    bg: 'var(--color-error-light)',
    icon: 'M12 8v5M12 16v.5',
    ring: 'var(--color-error)'
  },
  warning: {
    fg: 'var(--color-warning-dark)',
    bg: 'var(--color-warning-light)',
    icon: 'M12 8v5M12 16v.5',
    ring: 'var(--color-warning)'
  },
  info: {
    fg: 'var(--color-info-dark)',
    bg: 'var(--color-info-light)',
    icon: 'M12 8v.5M12 11v5',
    ring: 'var(--color-info)'
  }
};
function Alert({
  kind = 'info',
  title,
  children,
  style
}) {
  const k = KIND[kind] || KIND.info;
  return /*#__PURE__*/React.createElement("div", {
    role: "alert",
    style: {
      display: 'flex',
      gap: 12,
      alignItems: 'flex-start',
      background: k.bg,
      border: `1px solid ${k.ring}22`,
      borderRadius: 'var(--radius-md)',
      padding: '14px 16px',
      fontFamily: 'var(--font-sans)',
      ...style
    }
  }, /*#__PURE__*/React.createElement("svg", {
    width: "20",
    height: "20",
    viewBox: "0 0 24 24",
    fill: "none",
    stroke: k.ring,
    strokeWidth: "2",
    style: {
      flexShrink: 0,
      marginTop: 1
    }
  }, /*#__PURE__*/React.createElement("circle", {
    cx: "12",
    cy: "12",
    r: "9"
  }), /*#__PURE__*/React.createElement("path", {
    d: k.icon,
    strokeLinecap: "round"
  })), /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      flexDirection: 'column',
      gap: 2,
      minWidth: 0
    }
  }, title && /*#__PURE__*/React.createElement("span", {
    style: {
      fontSize: '0.875rem',
      fontWeight: 700,
      color: k.fg
    }
  }, title), /*#__PURE__*/React.createElement("span", {
    style: {
      fontSize: '0.8125rem',
      lineHeight: 1.5,
      color: k.fg
    }
  }, children)));
}
Object.assign(__ds_scope, { Alert });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/feedback/Alert.jsx", error: String((e && e.message) || e) }); }

// components/feedback/StatusBadge.jsx
try { (() => {
/**
 * Victory Nexus — StatusBadge
 * The unified contract-status language: pill with a soft wash, a semantic dot,
 * and a readable slate label. Mirrors VStatusBadge / contractStatusUi from the app.
 *
 * Tones → dot color:
 *   active|progress → primary blue · complete → success · issue → error
 *   pending → warning · idle → neutral
 */
const TONE = {
  active: {
    dot: 'var(--color-primary)',
    bg: 'rgba(37,99,235,0.035)',
    border: 'rgba(37,99,235,0.09)'
  },
  progress: {
    dot: 'var(--color-primary)',
    bg: 'rgba(37,99,235,0.035)',
    border: 'rgba(37,99,235,0.09)'
  },
  complete: {
    dot: 'var(--color-success)',
    bg: 'rgba(5,150,105,0.04)',
    border: 'rgba(5,150,105,0.10)'
  },
  issue: {
    dot: 'var(--color-error)',
    bg: 'rgba(220,38,38,0.035)',
    border: 'rgba(220,38,38,0.09)'
  },
  pending: {
    dot: 'var(--color-warning)',
    bg: 'rgba(217,119,6,0.04)',
    border: 'rgba(217,119,6,0.10)'
  },
  idle: {
    dot: 'var(--neutral-400)',
    bg: 'var(--neutral-50)',
    border: 'var(--neutral-200)'
  }
};

/** Map a raw contract status to {tone,label} — same logic as the app. */
function resolveStatus(status) {
  const map = {
    pending: {
      tone: 'pending',
      label: 'En trámite'
    },
    funded: {
      tone: 'active',
      label: 'Con fondos'
    },
    signing: {
      tone: 'active',
      label: 'En firma'
    },
    signed: {
      tone: 'active',
      label: 'Esperando Receptor'
    },
    in_progress: {
      tone: 'progress',
      label: 'Pago pendiente'
    },
    pending_signature: {
      tone: 'progress',
      label: 'Firma pendiente'
    },
    completed: {
      tone: 'complete',
      label: 'Finalizado'
    },
    rejected: {
      tone: 'issue',
      label: 'Rechazado'
    },
    expired: {
      tone: 'idle',
      label: 'Expirado'
    }
  };
  return map[status] || {
    tone: 'idle',
    label: status
  };
}
function StatusBadge({
  status,
  tone,
  label,
  variant = 'surface',
  size = 'sm'
}) {
  const resolved = status ? resolveStatus(status) : {
    tone: tone || 'active',
    label: label || ''
  };
  const t = TONE[resolved.tone] || TONE.idle;
  const text = label ?? resolved.label;
  const m = size === 'md' ? {
    fs: '0.8125rem',
    dot: 6,
    gap: 6,
    px: 10,
    py: 4.5
  } : {
    fs: '0.75rem',
    dot: 6,
    gap: 5,
    px: 9,
    py: 3.5
  };
  const dot = /*#__PURE__*/React.createElement("span", {
    style: {
      width: m.dot,
      height: m.dot,
      borderRadius: '50%',
      background: t.dot,
      flexShrink: 0
    }
  });
  const labelEl = /*#__PURE__*/React.createElement("span", {
    style: {
      fontSize: m.fs,
      fontWeight: 500,
      color: 'var(--text-primary)',
      lineHeight: 1.2,
      letterSpacing: '-0.01em',
      whiteSpace: 'nowrap'
    }
  }, text);
  if (variant === 'indicator') {
    return /*#__PURE__*/React.createElement("span", {
      role: "status",
      style: {
        display: 'inline-flex',
        alignItems: 'center',
        gap: m.gap,
        fontFamily: 'var(--font-sans)'
      }
    }, dot, labelEl);
  }
  if (variant === 'mark') {
    return /*#__PURE__*/React.createElement("span", {
      role: "status",
      "aria-label": text,
      style: {
        width: 28,
        height: 28,
        borderRadius: '50%',
        display: 'grid',
        placeItems: 'center',
        flexShrink: 0,
        background: 'var(--neutral-50)',
        border: '1px solid var(--neutral-200)'
      }
    }, dot);
  }
  return /*#__PURE__*/React.createElement("span", {
    role: "status",
    style: {
      display: 'inline-flex',
      alignItems: 'center',
      gap: m.gap,
      flexShrink: 0,
      padding: `${m.py}px ${m.px}px`,
      borderRadius: 'var(--radius-pill)',
      border: `1px solid ${t.border}`,
      background: t.bg,
      boxShadow: '0 1px 2px rgba(15,23,42,0.03)',
      fontFamily: 'var(--font-sans)'
    }
  }, dot, labelEl);
}
Object.assign(__ds_scope, { resolveStatus, StatusBadge });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/feedback/StatusBadge.jsx", error: String((e && e.message) || e) }); }

// components/forms/Checkbox.jsx
try { (() => {
/**
 * Victory Nexus — Checkbox
 * Square control with primary fill when checked. Used in legal-consent rows.
 */
function Checkbox({
  label,
  checked = false,
  onChange,
  disabled = false,
  id,
  style
}) {
  const cbId = id || (label ? `cb-${String(label).replace(/\s+/g, '-').toLowerCase()}` : undefined);
  return /*#__PURE__*/React.createElement("label", {
    htmlFor: cbId,
    style: {
      display: 'inline-flex',
      alignItems: 'center',
      gap: 10,
      cursor: disabled ? 'not-allowed' : 'pointer',
      fontFamily: 'var(--font-sans)',
      opacity: disabled ? 0.5 : 1,
      ...style
    }
  }, /*#__PURE__*/React.createElement("span", {
    style: {
      width: 18,
      height: 18,
      borderRadius: 5,
      flexShrink: 0,
      border: checked ? 'none' : '1.5px solid var(--border-strong)',
      background: checked ? 'var(--color-primary)' : '#fff',
      display: 'grid',
      placeItems: 'center',
      transition: 'background var(--dur-base) ease, border-color var(--dur-base) ease'
    }
  }, checked && /*#__PURE__*/React.createElement("svg", {
    width: "12",
    height: "12",
    viewBox: "0 0 24 24",
    fill: "none",
    stroke: "#fff",
    strokeWidth: "3.5"
  }, /*#__PURE__*/React.createElement("path", {
    d: "M5 12l5 5L20 6",
    strokeLinecap: "round",
    strokeLinejoin: "round"
  })), /*#__PURE__*/React.createElement("input", {
    id: cbId,
    type: "checkbox",
    checked: checked,
    onChange: onChange,
    disabled: disabled,
    style: {
      position: 'absolute',
      opacity: 0,
      width: 0,
      height: 0
    }
  })), label && /*#__PURE__*/React.createElement("span", {
    style: {
      fontSize: '0.875rem',
      color: 'var(--text-primary)'
    }
  }, label));
}
Object.assign(__ds_scope, { Checkbox });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/forms/Checkbox.jsx", error: String((e && e.message) || e) }); }

// components/forms/Input.jsx
try { (() => {
function _extends() { return _extends = Object.assign ? Object.assign.bind() : function (n) { for (var e = 1; e < arguments.length; e++) { var t = arguments[e]; for (var r in t) ({}).hasOwnProperty.call(t, r) && (n[r] = t[r]); } return n; }, _extends.apply(null, arguments); }
/**
 * Victory Nexus — Input
 * Text field with label, helper/error text, optional leading icon and adornment.
 * Resting fill is neutral-50; focus lifts to white with a primary focus ring.
 */
function Input({
  label,
  placeholder,
  value,
  type = 'text',
  startIcon,
  endAdornment,
  helperText,
  error = false,
  disabled = false,
  required = false,
  id,
  style,
  ...rest
}) {
  const [focus, setFocus] = React.useState(false);
  const inputId = id || (label ? `inp-${label.replace(/\s+/g, '-').toLowerCase()}` : undefined);
  const borderColor = error ? 'var(--color-error)' : focus ? 'var(--color-primary)' : 'var(--border-default)';
  return /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      flexDirection: 'column',
      gap: 6,
      fontFamily: 'var(--font-sans)',
      opacity: disabled ? 0.6 : 1,
      ...style
    }
  }, label && /*#__PURE__*/React.createElement("label", {
    htmlFor: inputId,
    style: {
      fontSize: 'var(--type-label-size)',
      fontWeight: 600,
      letterSpacing: 'var(--type-label-ls)',
      color: 'var(--text-secondary)',
      textTransform: 'uppercase'
    }
  }, label, required && /*#__PURE__*/React.createElement("span", {
    style: {
      color: 'var(--color-error)',
      marginLeft: 3
    }
  }, "*")), /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      alignItems: 'center',
      gap: 10,
      background: disabled ? 'var(--neutral-100)' : focus ? '#fff' : 'var(--neutral-50)',
      border: `${error || focus ? 2 : 1}px solid ${borderColor}`,
      borderRadius: 10,
      padding: error || focus ? '9px 13px' : '10px 14px',
      boxShadow: focus && !error ? 'var(--ring-focus)' : error ? '0 0 0 4px rgba(220,38,38,0.07)' : 'none',
      transition: 'border-color var(--dur-base) ease, background var(--dur-base) ease, box-shadow var(--dur-base) ease'
    }
  }, startIcon && /*#__PURE__*/React.createElement("span", {
    style: {
      color: 'var(--neutral-400)',
      display: 'flex',
      flexShrink: 0
    }
  }, startIcon), /*#__PURE__*/React.createElement("input", _extends({
    id: inputId,
    type: type,
    value: value,
    placeholder: placeholder,
    disabled: disabled,
    onFocus: () => setFocus(true),
    onBlur: () => setFocus(false),
    style: {
      flex: 1,
      border: 'none',
      outline: 'none',
      background: 'transparent',
      fontFamily: 'var(--font-sans)',
      fontSize: '0.9375rem',
      color: 'var(--text-primary)',
      minWidth: 0
    }
  }, rest)), endAdornment && /*#__PURE__*/React.createElement("span", {
    style: {
      display: 'flex',
      flexShrink: 0,
      color: 'var(--neutral-400)'
    }
  }, endAdornment)), helperText && /*#__PURE__*/React.createElement("span", {
    style: {
      fontSize: '0.75rem',
      color: error ? 'var(--color-error)' : 'var(--text-secondary)'
    }
  }, helperText));
}
Object.assign(__ds_scope, { Input });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/forms/Input.jsx", error: String((e && e.message) || e) }); }

// components/forms/Select.jsx
try { (() => {
function _extends() { return _extends = Object.assign ? Object.assign.bind() : function (n) { for (var e = 1; e < arguments.length; e++) { var t = arguments[e]; for (var r in t) ({}).hasOwnProperty.call(t, r) && (n[r] = t[r]); } return n; }, _extends.apply(null, arguments); }
/**
 * Victory Nexus — Select
 * Native dropdown styled to match Input. Same focus ring + error states.
 */
function Select({
  label,
  value,
  options = [],
  placeholder = 'Selecciona…',
  error = false,
  disabled = false,
  required = false,
  id,
  style,
  ...rest
}) {
  const [focus, setFocus] = React.useState(false);
  const selId = id || (label ? `sel-${label.replace(/\s+/g, '-').toLowerCase()}` : undefined);
  const borderColor = error ? 'var(--color-error)' : focus ? 'var(--color-primary)' : 'var(--border-default)';
  return /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      flexDirection: 'column',
      gap: 6,
      fontFamily: 'var(--font-sans)',
      opacity: disabled ? 0.6 : 1,
      ...style
    }
  }, label && /*#__PURE__*/React.createElement("label", {
    htmlFor: selId,
    style: {
      fontSize: 'var(--type-label-size)',
      fontWeight: 600,
      letterSpacing: 'var(--type-label-ls)',
      color: 'var(--text-secondary)',
      textTransform: 'uppercase'
    }
  }, label, required && /*#__PURE__*/React.createElement("span", {
    style: {
      color: 'var(--color-error)',
      marginLeft: 3
    }
  }, "*")), /*#__PURE__*/React.createElement("div", {
    style: {
      position: 'relative',
      display: 'flex',
      alignItems: 'center',
      background: disabled ? 'var(--neutral-100)' : focus ? '#fff' : 'var(--neutral-50)',
      border: `${error || focus ? 2 : 1}px solid ${borderColor}`,
      borderRadius: 10,
      padding: error || focus ? '0 13px' : '0 14px',
      boxShadow: focus && !error ? 'var(--ring-focus)' : 'none',
      transition: 'border-color var(--dur-base) ease, background var(--dur-base) ease, box-shadow var(--dur-base) ease'
    }
  }, /*#__PURE__*/React.createElement("select", _extends({
    id: selId,
    value: value,
    disabled: disabled,
    onFocus: () => setFocus(true),
    onBlur: () => setFocus(false),
    style: {
      flex: 1,
      border: 'none',
      outline: 'none',
      background: 'transparent',
      appearance: 'none',
      fontFamily: 'var(--font-sans)',
      fontSize: '0.9375rem',
      color: value ? 'var(--text-primary)' : 'var(--neutral-400)',
      padding: '11px 0',
      cursor: 'pointer'
    }
  }, rest), /*#__PURE__*/React.createElement("option", {
    value: "",
    disabled: true
  }, placeholder), options.map(o => {
    const val = typeof o === 'string' ? o : o.value;
    const lbl = typeof o === 'string' ? o : o.label;
    return /*#__PURE__*/React.createElement("option", {
      key: val,
      value: val,
      style: {
        color: 'var(--text-primary)'
      }
    }, lbl);
  })), /*#__PURE__*/React.createElement("svg", {
    width: "16",
    height: "16",
    viewBox: "0 0 24 24",
    fill: "none",
    stroke: "var(--neutral-400)",
    strokeWidth: "2.5",
    style: {
      pointerEvents: 'none',
      flexShrink: 0
    }
  }, /*#__PURE__*/React.createElement("path", {
    d: "M6 9l6 6 6-6",
    strokeLinecap: "round",
    strokeLinejoin: "round"
  }))));
}
Object.assign(__ds_scope, { Select });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/forms/Select.jsx", error: String((e && e.message) || e) }); }

// components/navigation/Tabs.jsx
try { (() => {
/**
 * Victory Nexus — Tabs
 * Underline tab bar. Active tab is primary with a sliding indicator.
 * Controlled (value/onChange) or uncontrolled (defaultValue).
 */
function Tabs({
  items = [],
  value,
  defaultValue,
  onChange,
  style
}) {
  const [internal, setInternal] = React.useState(defaultValue ?? (items[0] && items[0].id));
  const active = value !== undefined ? value : internal;
  const select = id => {
    if (value === undefined) setInternal(id);
    onChange && onChange(id);
  };
  return /*#__PURE__*/React.createElement("div", {
    role: "tablist",
    style: {
      display: 'flex',
      gap: 4,
      borderBottom: '1px solid var(--divider)',
      fontFamily: 'var(--font-sans)',
      ...style
    }
  }, items.map(it => {
    const isActive = it.id === active;
    return /*#__PURE__*/React.createElement(Tab, {
      key: it.id,
      item: it,
      isActive: isActive,
      onSelect: () => select(it.id)
    });
  }));
}
function Tab({
  item,
  isActive,
  onSelect
}) {
  const [hover, setHover] = React.useState(false);
  return /*#__PURE__*/React.createElement("button", {
    role: "tab",
    "aria-selected": isActive,
    onClick: onSelect,
    onMouseEnter: () => setHover(true),
    onMouseLeave: () => setHover(false),
    style: {
      position: 'relative',
      display: 'inline-flex',
      alignItems: 'center',
      gap: 8,
      padding: '12px 16px',
      minHeight: 44,
      border: 'none',
      background: 'transparent',
      cursor: 'pointer',
      fontFamily: 'var(--font-sans)',
      fontSize: '0.875rem',
      fontWeight: isActive ? 700 : 500,
      color: isActive ? 'var(--color-primary)' : hover ? 'var(--text-primary)' : 'var(--text-secondary)',
      transition: 'color var(--dur-base) ease'
    }
  }, item.icon, item.label, item.badge !== undefined && /*#__PURE__*/React.createElement("span", {
    style: {
      fontSize: '0.65rem',
      fontWeight: 700,
      padding: '1px 7px',
      borderRadius: 'var(--radius-pill)',
      background: isActive ? 'var(--color-primary-light)' : 'var(--neutral-100)',
      color: isActive ? 'var(--color-primary-dark)' : 'var(--text-secondary)',
      fontVariantNumeric: 'tabular-nums'
    }
  }, item.badge), /*#__PURE__*/React.createElement("span", {
    style: {
      position: 'absolute',
      left: 8,
      right: 8,
      bottom: -1,
      height: 2.5,
      borderRadius: 3,
      background: 'var(--color-primary)',
      transform: isActive ? 'scaleX(1)' : 'scaleX(0)',
      transition: 'transform var(--dur-base) var(--ease-standard)'
    }
  }));
}
Object.assign(__ds_scope, { Tabs });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/navigation/Tabs.jsx", error: String((e && e.message) || e) }); }

// components/overlay/Dialog.jsx
try { (() => {
/**
 * Victory Nexus — Dialog (modal)
 * Centered surface over a navy scrim. Optional semantic icon, title, body and footer actions.
 * Radius 16, shadow-6. Scrim is rgba navy with blur.
 */
function Dialog({
  open = true,
  onClose,
  title,
  description,
  icon,
  tone = 'primary',
  children,
  footer,
  width = 460
}) {
  if (!open) return null;
  const toneColor = {
    primary: 'var(--color-primary)',
    error: 'var(--color-error)',
    success: 'var(--color-success)',
    warning: 'var(--color-warning)'
  }[tone] || 'var(--color-primary)';
  return /*#__PURE__*/React.createElement("div", {
    onClick: onClose,
    style: {
      position: 'fixed',
      inset: 0,
      zIndex: 1000,
      display: 'grid',
      placeItems: 'center',
      padding: 24,
      background: 'rgba(10,17,40,0.55)',
      backdropFilter: 'blur(4px)',
      fontFamily: 'var(--font-sans)'
    }
  }, /*#__PURE__*/React.createElement("div", {
    role: "dialog",
    "aria-modal": "true",
    onClick: e => e.stopPropagation(),
    style: {
      width: '100%',
      maxWidth: width,
      background: '#fff',
      borderRadius: 'var(--radius-lg)',
      boxShadow: 'var(--shadow-6)',
      overflow: 'hidden',
      position: 'relative'
    }
  }, /*#__PURE__*/React.createElement("span", {
    style: {
      position: 'absolute',
      top: 0,
      left: 0,
      right: 0,
      height: 3,
      background: toneColor
    }
  }), onClose && /*#__PURE__*/React.createElement("button", {
    onClick: onClose,
    "aria-label": "Cerrar",
    style: {
      position: 'absolute',
      top: 16,
      right: 16,
      width: 32,
      height: 32,
      borderRadius: 8,
      border: 'none',
      background: 'var(--neutral-50)',
      cursor: 'pointer',
      display: 'grid',
      placeItems: 'center',
      color: 'var(--text-secondary)'
    }
  }, /*#__PURE__*/React.createElement("svg", {
    width: "16",
    height: "16",
    viewBox: "0 0 24 24",
    fill: "none",
    stroke: "currentColor",
    strokeWidth: "2.5",
    strokeLinecap: "round"
  }, /*#__PURE__*/React.createElement("path", {
    d: "M6 6l12 12M18 6L6 18"
  }))), /*#__PURE__*/React.createElement("div", {
    style: {
      padding: '28px 28px 20px'
    }
  }, icon && /*#__PURE__*/React.createElement("div", {
    style: {
      position: 'relative',
      width: 48,
      height: 48,
      borderRadius: 'var(--radius-md)',
      display: 'grid',
      placeItems: 'center',
      color: toneColor,
      marginBottom: 18
    }
  }, /*#__PURE__*/React.createElement("span", {
    style: {
      position: 'absolute',
      inset: 0,
      borderRadius: 'var(--radius-md)',
      background: toneColor,
      opacity: 0.1
    }
  }), /*#__PURE__*/React.createElement("span", {
    style: {
      position: 'relative',
      display: 'flex'
    }
  }, icon)), title && /*#__PURE__*/React.createElement("h2", {
    style: {
      fontSize: '1.25rem',
      fontWeight: 800,
      letterSpacing: '-0.02em',
      margin: '0 0 8px',
      color: 'var(--text-primary)',
      paddingRight: onClose ? 28 : 0
    }
  }, title), description && /*#__PURE__*/React.createElement("p", {
    style: {
      fontSize: '0.9375rem',
      lineHeight: 1.6,
      color: 'var(--text-secondary)',
      margin: 0
    }
  }, description), children), footer && /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      gap: 12,
      justifyContent: 'flex-end',
      padding: '16px 28px',
      borderTop: '1px solid var(--divider)',
      background: 'var(--neutral-50)'
    }
  }, footer)));
}
Object.assign(__ds_scope, { Dialog });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/overlay/Dialog.jsx", error: String((e && e.message) || e) }); }

// components/overlay/Toast.jsx
try { (() => {
/**
 * Victory Nexus — Toast
 * Floating notification: semantic left bar, icon, title + message, optional close.
 * Use one for transient confirmations ("Contrato firmado").
 */
const KIND = {
  success: {
    c: 'var(--color-success)',
    icon: 'M20 6L9 17l-5-5'
  },
  error: {
    c: 'var(--color-error)',
    icon: 'M18 6L6 18M6 6l12 12'
  },
  warning: {
    c: 'var(--color-warning)',
    icon: 'M12 9v4M12 17v.01'
  },
  info: {
    c: 'var(--color-info)',
    icon: 'M12 16v-4M12 8v.01'
  }
};
function Toast({
  kind = 'success',
  title,
  message,
  onClose,
  style
}) {
  const k = KIND[kind] || KIND.info;
  return /*#__PURE__*/React.createElement("div", {
    role: "status",
    style: {
      display: 'flex',
      alignItems: 'flex-start',
      gap: 12,
      position: 'relative',
      overflow: 'hidden',
      minWidth: 300,
      maxWidth: 420,
      padding: '14px 16px 14px 18px',
      background: '#fff',
      borderRadius: 'var(--radius-md)',
      border: '1px solid var(--border-default)',
      boxShadow: 'var(--shadow-4)',
      fontFamily: 'var(--font-sans)',
      ...style
    }
  }, /*#__PURE__*/React.createElement("span", {
    style: {
      position: 'absolute',
      top: 0,
      left: 0,
      bottom: 0,
      width: 4,
      background: k.c
    }
  }), /*#__PURE__*/React.createElement("div", {
    style: {
      position: 'relative',
      width: 22,
      height: 22,
      borderRadius: '50%',
      display: 'grid',
      placeItems: 'center',
      flexShrink: 0,
      marginTop: 1
    }
  }, /*#__PURE__*/React.createElement("span", {
    style: {
      position: 'absolute',
      inset: 0,
      borderRadius: '50%',
      background: k.c,
      opacity: 0.12
    }
  }), /*#__PURE__*/React.createElement("svg", {
    width: "13",
    height: "13",
    viewBox: "0 0 24 24",
    fill: "none",
    stroke: k.c,
    strokeWidth: "3",
    strokeLinecap: "round",
    strokeLinejoin: "round",
    style: {
      position: 'relative'
    }
  }, /*#__PURE__*/React.createElement("path", {
    d: k.icon
  }))), /*#__PURE__*/React.createElement("div", {
    style: {
      flex: 1,
      minWidth: 0
    }
  }, title && /*#__PURE__*/React.createElement("div", {
    style: {
      fontSize: '0.875rem',
      fontWeight: 700,
      color: 'var(--text-primary)',
      marginBottom: message ? 2 : 0
    }
  }, title), message && /*#__PURE__*/React.createElement("div", {
    style: {
      fontSize: '0.8125rem',
      lineHeight: 1.45,
      color: 'var(--text-secondary)'
    }
  }, message)), onClose && /*#__PURE__*/React.createElement("button", {
    onClick: onClose,
    "aria-label": "Cerrar",
    style: {
      border: 'none',
      background: 'transparent',
      cursor: 'pointer',
      color: 'var(--neutral-400)',
      padding: 2,
      display: 'flex',
      flexShrink: 0
    }
  }, /*#__PURE__*/React.createElement("svg", {
    width: "15",
    height: "15",
    viewBox: "0 0 24 24",
    fill: "none",
    stroke: "currentColor",
    strokeWidth: "2.5",
    strokeLinecap: "round"
  }, /*#__PURE__*/React.createElement("path", {
    d: "M6 6l12 12M18 6L6 18"
  }))));
}
Object.assign(__ds_scope, { Toast });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/overlay/Toast.jsx", error: String((e && e.message) || e) }); }

// components/overlay/Tooltip.jsx
try { (() => {
/**
 * Victory Nexus — Tooltip
 * Dark navy bubble on hover/focus, with a caret. Wrap any trigger element.
 */
function Tooltip({
  label,
  placement = 'top',
  children,
  style
}) {
  const [show, setShow] = React.useState(false);
  const pos = {
    top: {
      bottom: '100%',
      left: '50%',
      transform: 'translateX(-50%)',
      marginBottom: 8
    },
    bottom: {
      top: '100%',
      left: '50%',
      transform: 'translateX(-50%)',
      marginTop: 8
    },
    left: {
      right: '100%',
      top: '50%',
      transform: 'translateY(-50%)',
      marginRight: 8
    },
    right: {
      left: '100%',
      top: '50%',
      transform: 'translateY(-50%)',
      marginLeft: 8
    }
  }[placement];
  const caret = {
    top: {
      top: '100%',
      left: '50%',
      marginLeft: -4,
      borderColor: 'var(--color-navy) transparent transparent transparent',
      borderWidth: '5px 5px 0 5px'
    },
    bottom: {
      bottom: '100%',
      left: '50%',
      marginLeft: -4,
      borderColor: 'transparent transparent var(--color-navy) transparent',
      borderWidth: '0 5px 5px 5px'
    },
    left: {
      left: '100%',
      top: '50%',
      marginTop: -4,
      borderColor: 'transparent transparent transparent var(--color-navy)',
      borderWidth: '5px 0 5px 5px'
    },
    right: {
      right: '100%',
      top: '50%',
      marginTop: -4,
      borderColor: 'transparent var(--color-navy) transparent transparent',
      borderWidth: '5px 5px 5px 0'
    }
  }[placement];
  return /*#__PURE__*/React.createElement("span", {
    onMouseEnter: () => setShow(true),
    onMouseLeave: () => setShow(false),
    onFocus: () => setShow(true),
    onBlur: () => setShow(false),
    style: {
      position: 'relative',
      display: 'inline-flex',
      ...style
    }
  }, children, /*#__PURE__*/React.createElement("span", {
    role: "tooltip",
    style: {
      position: 'absolute',
      zIndex: 500,
      whiteSpace: 'nowrap',
      pointerEvents: 'none',
      padding: '6px 10px',
      borderRadius: 'var(--radius-xs)',
      background: 'var(--color-navy)',
      color: '#fff',
      fontFamily: 'var(--font-sans)',
      fontSize: '0.75rem',
      fontWeight: 600,
      boxShadow: 'var(--shadow-4)',
      opacity: show ? 1 : 0,
      transform: `${pos.transform} translateY(${show ? 0 : placement === 'top' ? 2 : -2}px)`,
      transition: 'opacity var(--dur-fast) ease, transform var(--dur-fast) ease',
      ...pos
    }
  }, label, /*#__PURE__*/React.createElement("span", {
    style: {
      position: 'absolute',
      width: 0,
      height: 0,
      borderStyle: 'solid',
      ...caret
    }
  })));
}
Object.assign(__ds_scope, { Tooltip });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/overlay/Tooltip.jsx", error: String((e && e.message) || e) }); }

// ui_kits/admin/AdminChrome.jsx
try { (() => {
/* Super Admin — platform-operator chrome. Dark navy sidebar with ADMIN badge + glass header. */
const {
  Avatar: AdAvatar
} = window.VictoryNexusDesignSystem_51806e;
function AdminSidebar({
  active,
  onNavigate
}) {
  const I = window.Icons;
  const groups = [{
    label: 'Control',
    items: [{
      id: 'overview',
      name: 'Vista general',
      Icon: I.BarChart
    }, {
      id: 'ingresos',
      name: 'Ingresos',
      Icon: I.Wallet
    }, {
      id: 'movimientos',
      name: 'Movimientos',
      Icon: I.Activity
    }]
  }, {
    label: 'Entidades',
    items: [{
      id: 'empresas',
      name: 'Empresas',
      Icon: I.Building
    }, {
      id: 'contratos',
      name: 'Contratos',
      Icon: I.FileText
    }]
  }, {
    label: 'Sistema',
    items: [{
      id: 'ajustes',
      name: 'Configuración',
      Icon: I.Settings
    }]
  }];
  const NavItem = ({
    item
  }) => {
    const [hover, setHover] = React.useState(false);
    const a = active === item.id;
    return /*#__PURE__*/React.createElement("button", {
      onClick: () => onNavigate(item.id),
      onMouseEnter: () => setHover(true),
      onMouseLeave: () => setHover(false),
      style: {
        display: 'flex',
        alignItems: 'center',
        gap: 12,
        width: '100%',
        border: 'none',
        padding: '11px 14px',
        borderRadius: 10,
        minHeight: 44,
        cursor: 'pointer',
        fontFamily: 'var(--font-sans)',
        fontSize: '0.85rem',
        textAlign: 'left',
        fontWeight: a ? 700 : 500,
        background: a ? 'rgba(96,165,250,0.16)' : hover ? 'rgba(255,255,255,0.06)' : 'transparent',
        color: a ? '#93C5FD' : hover ? '#fff' : 'rgba(255,255,255,0.6)',
        transition: 'all var(--dur-base) ease'
      }
    }, /*#__PURE__*/React.createElement(item.Icon, {
      size: 19
    }), item.name);
  };
  return /*#__PURE__*/React.createElement("aside", {
    style: {
      width: 'var(--sidebar-width)',
      flexShrink: 0,
      height: '100%',
      boxSizing: 'border-box',
      background: 'var(--gradient-brand-1, #0A1128)',
      backgroundColor: '#0A1128',
      borderRight: '1px solid rgba(255,255,255,0.08)',
      display: 'flex',
      flexDirection: 'column',
      fontFamily: 'var(--font-sans)'
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      padding: 24,
      display: 'flex',
      alignItems: 'center',
      gap: 12,
      minHeight: 72,
      boxSizing: 'border-box'
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      width: 32,
      height: 32,
      borderRadius: 'var(--radius-sm)',
      background: 'var(--color-primary)',
      display: 'grid',
      placeItems: 'center',
      color: '#fff',
      boxShadow: '0 4px 14px rgba(37,99,235,0.4)'
    }
  }, /*#__PURE__*/React.createElement(I.Shield, {
    size: 18
  })), /*#__PURE__*/React.createElement("div", null, /*#__PURE__*/React.createElement("div", {
    style: {
      fontWeight: 800,
      fontSize: '1.02rem',
      letterSpacing: '-0.02em',
      color: '#fff',
      lineHeight: 1
    }
  }, "Victory"), /*#__PURE__*/React.createElement("div", {
    style: {
      fontSize: '0.56rem',
      fontWeight: 800,
      letterSpacing: '0.16em',
      color: '#60A5FA',
      marginTop: 3
    }
  }, "SUPER ADMIN"))), /*#__PURE__*/React.createElement("div", {
    style: {
      borderTop: '1px solid rgba(255,255,255,0.08)',
      margin: '0 16px'
    }
  }), /*#__PURE__*/React.createElement("nav", {
    style: {
      flex: 1,
      padding: '20px 16px',
      display: 'flex',
      flexDirection: 'column',
      gap: 24,
      overflowY: 'auto'
    }
  }, groups.map(g => /*#__PURE__*/React.createElement("div", {
    key: g.label
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      padding: '0 14px',
      marginBottom: 8,
      fontSize: '0.62rem',
      fontWeight: 800,
      letterSpacing: '0.12em',
      textTransform: 'uppercase',
      color: 'rgba(255,255,255,0.35)'
    }
  }, g.label), /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      flexDirection: 'column',
      gap: 3
    }
  }, g.items.map(i => /*#__PURE__*/React.createElement(NavItem, {
    key: i.id,
    item: i
  })))))), /*#__PURE__*/React.createElement("div", {
    style: {
      padding: 16,
      borderTop: '1px solid rgba(255,255,255,0.08)',
      display: 'flex',
      alignItems: 'center',
      gap: 11
    }
  }, /*#__PURE__*/React.createElement(AdAvatar, {
    name: "Admin Ops",
    size: 34
  }), /*#__PURE__*/React.createElement("div", {
    style: {
      minWidth: 0
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      fontSize: '0.78rem',
      fontWeight: 700,
      color: '#fff'
    }
  }, "Admin Ops"), /*#__PURE__*/React.createElement("div", {
    style: {
      fontSize: '0.65rem',
      color: 'rgba(255,255,255,0.45)'
    }
  }, "Operaciones \xB7 Nivel 5"))));
}
function AdminHeader({
  title
}) {
  const I = window.Icons;
  return /*#__PURE__*/React.createElement("header", {
    style: {
      position: 'sticky',
      top: 0,
      zIndex: 10,
      height: 'var(--header-height)',
      boxSizing: 'border-box',
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'space-between',
      padding: '0 32px',
      background: 'rgba(255,255,255,0.72)',
      backdropFilter: 'blur(12px)',
      borderBottom: '1px solid var(--divider)',
      fontFamily: 'var(--font-sans)'
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      alignItems: 'center',
      gap: 12
    }
  }, /*#__PURE__*/React.createElement("h2", {
    style: {
      fontSize: '1rem',
      fontWeight: 800,
      letterSpacing: '-0.02em',
      margin: 0,
      color: 'var(--text-primary)'
    }
  }, title), /*#__PURE__*/React.createElement("span", {
    style: {
      display: 'inline-flex',
      alignItems: 'center',
      gap: 6,
      padding: '4px 10px',
      borderRadius: 'var(--radius-pill)',
      background: 'rgba(37,99,235,0.1)',
      border: '1px solid rgba(37,99,235,0.2)'
    }
  }, /*#__PURE__*/React.createElement("span", {
    style: {
      width: 7,
      height: 7,
      borderRadius: '50%',
      background: 'var(--accent-live)'
    }
  }), /*#__PURE__*/React.createElement("span", {
    style: {
      fontSize: '0.65rem',
      fontWeight: 700,
      color: 'var(--color-primary-dark)'
    }
  }, "Producci\xF3n \xB7 en vivo"))), /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      alignItems: 'center',
      gap: 14
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      alignItems: 'center',
      gap: 8,
      padding: '8px 14px',
      borderRadius: 10,
      background: 'var(--neutral-50)',
      border: '1px solid var(--border-default)',
      color: 'var(--text-disabled)',
      width: 220
    }
  }, /*#__PURE__*/React.createElement(I.Search, {
    size: 16
  }), /*#__PURE__*/React.createElement("span", {
    style: {
      fontSize: '0.8rem'
    }
  }, "Buscar empresa, contrato\u2026")), /*#__PURE__*/React.createElement("button", {
    "aria-label": "Notificaciones",
    style: {
      position: 'relative',
      width: 40,
      height: 40,
      borderRadius: 10,
      border: '1px solid var(--border-default)',
      background: '#fff',
      cursor: 'pointer',
      display: 'grid',
      placeItems: 'center',
      color: 'var(--text-secondary)'
    }
  }, /*#__PURE__*/React.createElement(I.Bell, {
    size: 18
  }), /*#__PURE__*/React.createElement("span", {
    style: {
      position: 'absolute',
      top: 9,
      right: 9,
      width: 7,
      height: 7,
      borderRadius: '50%',
      background: 'var(--color-error)',
      border: '1.5px solid #fff'
    }
  }))));
}
Object.assign(window, {
  AdminSidebar,
  AdminHeader
});
})(); } catch (e) { __ds_ns.__errors.push({ path: "ui_kits/admin/AdminChrome.jsx", error: String((e && e.message) || e) }); }

// ui_kits/admin/AdminCompanies.jsx
try { (() => {
/* Super Admin — Empresas: company management with KYC, volume & status. */
const {
  Card: EpCard,
  Avatar: EpAvatar,
  Chip: EpChip,
  StatusBadge: EpStatus,
  Button: EpBtn,
  Amount: EpAmount
} = window.VictoryNexusDesignSystem_51806e;
const COMPANIES = [{
  name: 'Construcciones Mediterráneo SL',
  cif: 'B-12345678',
  plan: 'Sign&Pay',
  planColor: 'var(--service-signpay)',
  contratos: 128,
  volumen: 2840000,
  estado: 'activa'
}, {
  name: 'Inmobiliaria Sol SL',
  cif: 'B-87654321',
  plan: 'Inmobiliaria',
  planColor: 'var(--service-re)',
  contratos: 64,
  volumen: 5120000,
  estado: 'activa'
}, {
  name: 'Logística Atlas SA',
  cif: 'A-44556677',
  plan: 'Sign&Pay',
  planColor: 'var(--service-signpay)',
  contratos: 41,
  volumen: 980000,
  estado: 'kyc'
}, {
  name: 'Nubarium Tech SL',
  cif: 'B-99887766',
  plan: 'Sign',
  planColor: 'var(--service-sign)',
  contratos: 23,
  volumen: 145000,
  estado: 'activa'
}, {
  name: 'Mercia Partners',
  cif: 'B-33221100',
  plan: 'QR Nexus',
  planColor: 'var(--service-qr)',
  contratos: 12,
  volumen: 67000,
  estado: 'suspendida'
}, {
  name: 'Grupo Estela SA',
  cif: 'A-10293847',
  plan: 'Sign&Pay',
  planColor: 'var(--service-signpay)',
  contratos: 89,
  volumen: 3310000,
  estado: 'activa'
}];
const ESTADO = {
  activa: {
    tone: 'complete',
    label: 'Activa'
  },
  kyc: {
    tone: 'pending',
    label: 'KYC pendiente'
  },
  suspendida: {
    tone: 'issue',
    label: 'Suspendida'
  }
};
function CompanyKpi({
  label,
  value,
  icon,
  color
}) {
  const I = window.Icons;
  return /*#__PURE__*/React.createElement(EpCard, {
    padding: "md",
    style: {
      display: 'flex',
      alignItems: 'center',
      gap: 14
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      position: 'relative',
      width: 40,
      height: 40,
      borderRadius: 'var(--radius-sm)',
      display: 'grid',
      placeItems: 'center',
      color,
      flexShrink: 0
    }
  }, /*#__PURE__*/React.createElement("span", {
    style: {
      position: 'absolute',
      inset: 0,
      borderRadius: 'var(--radius-sm)',
      background: color,
      opacity: 0.1
    }
  }), /*#__PURE__*/React.createElement("span", {
    style: {
      position: 'relative'
    }
  }, React.createElement(I[icon], {
    size: 18
  }))), /*#__PURE__*/React.createElement("div", null, /*#__PURE__*/React.createElement("div", {
    style: {
      fontSize: '1.4rem',
      fontWeight: 800,
      letterSpacing: '-0.02em',
      color: 'var(--text-primary)',
      fontVariantNumeric: 'tabular-nums',
      lineHeight: 1.1
    }
  }, value), /*#__PURE__*/React.createElement("div", {
    style: {
      fontSize: '0.72rem',
      color: 'var(--text-secondary)',
      fontWeight: 600
    }
  }, label)));
}
function AdminCompanies() {
  const I = window.Icons;
  const [q, setQ] = React.useState('');
  const [estado, setEstado] = React.useState('todas');
  const filters = [{
    id: 'todas',
    label: 'Todas'
  }, {
    id: 'activa',
    label: 'Activas'
  }, {
    id: 'kyc',
    label: 'KYC pendiente'
  }, {
    id: 'suspendida',
    label: 'Suspendidas'
  }];
  const rows = COMPANIES.filter(c => (estado === 'todas' || c.estado === estado) && c.name.toLowerCase().includes(q.toLowerCase()));
  return /*#__PURE__*/React.createElement("div", {
    style: {
      fontFamily: 'var(--font-sans)'
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      justifyContent: 'space-between',
      alignItems: 'flex-end',
      gap: 16,
      flexWrap: 'wrap',
      marginBottom: 22
    }
  }, /*#__PURE__*/React.createElement("div", null, /*#__PURE__*/React.createElement("h1", {
    style: {
      fontSize: '1.6rem',
      fontWeight: 900,
      letterSpacing: '-0.03em',
      margin: '0 0 4px',
      color: 'var(--text-primary)'
    }
  }, "Empresas"), /*#__PURE__*/React.createElement("p", {
    style: {
      fontSize: '0.875rem',
      color: 'var(--text-secondary)',
      margin: 0
    }
  }, "Gesti\xF3n de cuentas, verificaci\xF3n KYC y volumen operado.")), /*#__PURE__*/React.createElement(EpBtn, {
    startIcon: /*#__PURE__*/React.createElement(I.Plus, {
      size: 16
    })
  }, "A\xF1adir empresa")), /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'grid',
      gridTemplateColumns: 'repeat(3,1fr)',
      gap: 16,
      marginBottom: 24
    }
  }, /*#__PURE__*/React.createElement(CompanyKpi, {
    label: "Empresas totales",
    value: "342",
    icon: "Building",
    color: "var(--color-primary)"
  }), /*#__PURE__*/React.createElement(CompanyKpi, {
    label: "Activas / verificadas",
    value: "318",
    icon: "ShieldCheck",
    color: "var(--color-success)"
  }), /*#__PURE__*/React.createElement(CompanyKpi, {
    label: "Volumen gestionado",
    value: "12,4M\u20AC",
    icon: "Landmark",
    color: "var(--service-re)"
  })), /*#__PURE__*/React.createElement(EpCard, {
    padding: "lg"
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      justifyContent: 'space-between',
      alignItems: 'center',
      gap: 12,
      marginBottom: 18,
      flexWrap: 'wrap'
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      alignItems: 'center',
      gap: 8,
      padding: '9px 14px',
      borderRadius: 10,
      background: 'var(--neutral-50)',
      border: '1px solid var(--border-default)',
      width: 280,
      maxWidth: '100%'
    }
  }, /*#__PURE__*/React.createElement(I.Search, {
    size: 16,
    color: "var(--neutral-400)"
  }), /*#__PURE__*/React.createElement("input", {
    value: q,
    onChange: e => setQ(e.target.value),
    placeholder: "Buscar empresa\u2026",
    style: {
      border: 'none',
      outline: 'none',
      background: 'transparent',
      fontFamily: 'var(--font-sans)',
      fontSize: '0.85rem',
      color: 'var(--text-primary)',
      flex: 1,
      minWidth: 0
    }
  })), /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      gap: 4,
      padding: 3,
      background: 'var(--neutral-100)',
      borderRadius: 9
    }
  }, filters.map(f => /*#__PURE__*/React.createElement("button", {
    key: f.id,
    onClick: () => setEstado(f.id),
    style: {
      padding: '6px 12px',
      minHeight: 32,
      borderRadius: 6,
      border: 'none',
      cursor: 'pointer',
      fontFamily: 'var(--font-sans)',
      fontSize: '0.72rem',
      fontWeight: 700,
      background: estado === f.id ? '#fff' : 'transparent',
      color: estado === f.id ? 'var(--color-primary)' : 'var(--text-secondary)',
      boxShadow: estado === f.id ? 'var(--shadow-1)' : 'none',
      transition: 'all .15s'
    }
  }, f.label)))), /*#__PURE__*/React.createElement("table", {
    style: {
      width: '100%',
      borderCollapse: 'collapse'
    }
  }, /*#__PURE__*/React.createElement("thead", null, /*#__PURE__*/React.createElement("tr", null, ['Empresa', 'Plan', 'Contratos', 'Volumen', 'Estado', ''].map((h, i) => /*#__PURE__*/React.createElement("th", {
    key: i,
    style: {
      padding: '0 0 12px',
      fontSize: '0.6rem',
      fontWeight: 900,
      color: 'var(--text-disabled)',
      textTransform: 'uppercase',
      letterSpacing: '0.08em',
      borderBottom: '2px solid var(--neutral-100)',
      textAlign: i === 2 || i === 3 ? 'right' : 'left'
    }
  }, h)))), /*#__PURE__*/React.createElement("tbody", null, rows.map(c => {
    const e = ESTADO[c.estado];
    return /*#__PURE__*/React.createElement("tr", {
      key: c.cif,
      className: "adm-row"
    }, /*#__PURE__*/React.createElement("td", {
      style: {
        padding: '13px 0',
        borderBottom: '1px solid var(--neutral-50)'
      }
    }, /*#__PURE__*/React.createElement("div", {
      style: {
        display: 'flex',
        alignItems: 'center',
        gap: 12
      }
    }, /*#__PURE__*/React.createElement(EpAvatar, {
      name: c.name,
      size: 36
    }), /*#__PURE__*/React.createElement("div", {
      style: {
        minWidth: 0
      }
    }, /*#__PURE__*/React.createElement("div", {
      style: {
        fontSize: '0.85rem',
        fontWeight: 700,
        color: 'var(--text-primary)'
      }
    }, c.name), /*#__PURE__*/React.createElement("div", {
      style: {
        fontSize: '0.7rem',
        color: 'var(--text-disabled)',
        fontFamily: 'var(--font-mono)'
      }
    }, c.cif)))), /*#__PURE__*/React.createElement("td", {
      style: {
        padding: '13px 0',
        borderBottom: '1px solid var(--neutral-50)'
      }
    }, /*#__PURE__*/React.createElement(EpChip, {
      label: c.plan,
      color: c.planColor
    })), /*#__PURE__*/React.createElement("td", {
      style: {
        padding: '13px 0',
        borderBottom: '1px solid var(--neutral-50)',
        textAlign: 'right',
        fontSize: '0.85rem',
        fontWeight: 700,
        color: 'var(--text-primary)',
        fontVariantNumeric: 'tabular-nums'
      }
    }, c.contratos), /*#__PURE__*/React.createElement("td", {
      style: {
        padding: '13px 0',
        borderBottom: '1px solid var(--neutral-50)',
        textAlign: 'right'
      }
    }, /*#__PURE__*/React.createElement(EpAmount, {
      value: c.volumen,
      size: "sm"
    })), /*#__PURE__*/React.createElement("td", {
      style: {
        padding: '13px 0',
        borderBottom: '1px solid var(--neutral-50)'
      }
    }, /*#__PURE__*/React.createElement(EpStatus, {
      tone: e.tone,
      label: e.label
    })), /*#__PURE__*/React.createElement("td", {
      style: {
        padding: '13px 0',
        borderBottom: '1px solid var(--neutral-50)',
        textAlign: 'right'
      }
    }, /*#__PURE__*/React.createElement(EpBtn, {
      variant: "text",
      size: "sm"
    }, "Gestionar")));
  }))), rows.length === 0 && /*#__PURE__*/React.createElement("div", {
    style: {
      textAlign: 'center',
      padding: '32px 0',
      color: 'var(--text-secondary)',
      fontSize: '0.85rem'
    }
  }, "Sin empresas que coincidan con \xAB", q, "\xBB.")));
}
window.AdminCompanies = AdminCompanies;
})(); } catch (e) { __ds_ns.__errors.push({ path: "ui_kits/admin/AdminCompanies.jsx", error: String((e && e.message) || e) }); }

// ui_kits/admin/AdminOverview.jsx
try { (() => {
/* Super Admin — overview: platform KPIs, revenue chart, movements ledger, breakdowns. */
const {
  KpiCard: AKpi,
  Card: ACard,
  Amount: AAmount,
  StatusBadge: AStatus,
  Chip: AChip,
  Button: ABtn
} = window.VictoryNexusDesignSystem_51806e;
const REVENUE = [{
  m: 'Jul',
  v: 28
}, {
  m: 'Ago',
  v: 24
}, {
  m: 'Sep',
  v: 33
}, {
  m: 'Oct',
  v: 38
}, {
  m: 'Nov',
  v: 41
}, {
  m: 'Dic',
  v: 36
}, {
  m: 'Ene',
  v: 44
}, {
  m: 'Feb',
  v: 47
}, {
  m: 'Mar',
  v: 52
}, {
  m: 'Abr',
  v: 49
}, {
  m: 'May',
  v: 55
}, {
  m: 'Jun',
  v: 61
}];
const MOVES = [{
  id: 'MV-90412',
  type: 'comision',
  company: 'Construcciones Mediterráneo SL',
  amount: 1250,
  status: 'completed',
  date: '17/6 09:42'
}, {
  id: 'MV-90411',
  type: 'liberacion',
  company: 'Inmobiliaria Sol SL',
  amount: 250000,
  status: 'completed',
  date: '17/6 09:41'
}, {
  id: 'MV-90408',
  type: 'deposito',
  company: 'Logística Atlas SA',
  amount: 48500,
  status: 'in_progress',
  date: '17/6 08:15'
}, {
  id: 'MV-90402',
  type: 'comision',
  company: 'Nubarium Tech SL',
  amount: 360,
  status: 'completed',
  date: '16/6 19:03'
}, {
  id: 'MV-90399',
  type: 'reembolso',
  company: 'Mercia Partners',
  amount: 12000,
  status: 'pending',
  date: '16/6 17:48'
}, {
  id: 'MV-90391',
  type: 'deposito',
  company: 'Grupo Estela SA',
  amount: 89000,
  status: 'completed',
  date: '16/6 15:20'
}];
const MOVE_META = {
  comision: {
    label: 'Comisión',
    color: 'var(--color-primary)',
    Icon: 'Percent',
    dir: 'in'
  },
  liberacion: {
    label: 'Liberación',
    color: 'var(--color-success)',
    Icon: 'ArrowUpRight',
    dir: 'out'
  },
  deposito: {
    label: 'Depósito',
    color: 'var(--color-info)',
    Icon: 'ArrowDownRight',
    dir: 'in'
  },
  reembolso: {
    label: 'Reembolso',
    color: 'var(--color-warning)',
    Icon: 'RefreshCw',
    dir: 'out'
  }
};
function RevenueChart() {
  const I = window.Icons;
  const max = Math.max(...REVENUE.map(r => r.v));
  const [hover, setHover] = React.useState(null);
  return /*#__PURE__*/React.createElement(ACard, {
    padding: "lg"
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      justifyContent: 'space-between',
      alignItems: 'flex-start',
      marginBottom: 4
    }
  }, /*#__PURE__*/React.createElement("div", null, /*#__PURE__*/React.createElement("h3", {
    style: {
      fontSize: '0.95rem',
      fontWeight: 800,
      letterSpacing: '-0.01em',
      margin: 0,
      color: 'var(--text-primary)'
    }
  }, "Ingresos por comisiones"), /*#__PURE__*/React.createElement("p", {
    style: {
      fontSize: '0.75rem',
      color: 'var(--text-secondary)',
      margin: '4px 0 0'
    }
  }, "\xDAltimos 12 meses \xB7 en miles de \u20AC")), /*#__PURE__*/React.createElement("span", {
    style: {
      display: 'inline-flex',
      alignItems: 'center',
      gap: 5,
      padding: '4px 10px',
      borderRadius: 8,
      background: 'rgba(5,150,105,0.1)',
      color: 'var(--color-success)',
      fontSize: '0.72rem',
      fontWeight: 700
    }
  }, /*#__PURE__*/React.createElement(I.TrendingUp, {
    size: 13
  }), "+18,2% interanual")), /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      alignItems: 'flex-end',
      gap: 10,
      height: 180,
      marginTop: 24,
      paddingTop: 24
    }
  }, REVENUE.map((r, i) => {
    const isLast = i === REVENUE.length - 1;
    const h = r.v / max * 100;
    const active = hover === i || hover === null && isLast;
    return /*#__PURE__*/React.createElement("div", {
      key: r.m,
      onMouseEnter: () => setHover(i),
      onMouseLeave: () => setHover(null),
      style: {
        flex: 1,
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        gap: 8,
        cursor: 'pointer'
      }
    }, /*#__PURE__*/React.createElement("div", {
      style: {
        position: 'relative',
        width: '100%',
        height: 140,
        display: 'flex',
        alignItems: 'flex-end'
      }
    }, active && /*#__PURE__*/React.createElement("span", {
      style: {
        position: 'absolute',
        bottom: `calc(${h}% + 8px)`,
        left: '50%',
        transform: 'translateX(-50%)',
        whiteSpace: 'nowrap',
        background: 'var(--color-navy)',
        color: '#fff',
        fontSize: '0.65rem',
        fontWeight: 700,
        padding: '3px 7px',
        borderRadius: 6,
        fontVariantNumeric: 'tabular-nums'
      }
    }, r.v, ".0k \u20AC"), /*#__PURE__*/React.createElement("div", {
      style: {
        width: '100%',
        height: `${h}%`,
        borderRadius: '6px 6px 2px 2px',
        background: active ? 'linear-gradient(180deg, var(--color-primary), var(--color-primary-dark))' : 'var(--neutral-200)',
        transition: 'background var(--dur-base) ease'
      }
    })), /*#__PURE__*/React.createElement("span", {
      style: {
        fontSize: '0.65rem',
        fontWeight: active ? 700 : 500,
        color: active ? 'var(--text-primary)' : 'var(--text-disabled)'
      }
    }, r.m));
  })));
}
function ServiceRevenue() {
  const rows = [{
    label: 'Sign&Pay',
    color: 'var(--service-signpay)',
    value: 38600,
    pct: 64
  }, {
    label: 'Sign',
    color: 'var(--service-sign)',
    value: 9450,
    pct: 23
  }, {
    label: 'Inmobiliaria',
    color: 'var(--service-re)',
    value: 5300,
    pct: 9
  }, {
    label: 'QR Nexus',
    color: 'var(--service-qr)',
    value: 1900,
    pct: 4
  }];
  return /*#__PURE__*/React.createElement(ACard, {
    padding: "lg"
  }, /*#__PURE__*/React.createElement("h3", {
    style: {
      fontSize: '0.95rem',
      fontWeight: 800,
      letterSpacing: '-0.01em',
      margin: '0 0 4px',
      color: 'var(--text-primary)'
    }
  }, "Ingresos por servicio"), /*#__PURE__*/React.createElement("p", {
    style: {
      fontSize: '0.75rem',
      color: 'var(--text-secondary)',
      margin: '0 0 20px'
    }
  }, "Este mes \xB7 comisiones netas"), /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      flexDirection: 'column',
      gap: 18
    }
  }, rows.map(s => /*#__PURE__*/React.createElement("div", {
    key: s.label
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      justifyContent: 'space-between',
      alignItems: 'baseline',
      marginBottom: 6
    }
  }, /*#__PURE__*/React.createElement("span", {
    style: {
      display: 'inline-flex',
      alignItems: 'center',
      gap: 7,
      fontSize: '0.8125rem',
      fontWeight: 600,
      color: 'var(--text-primary)'
    }
  }, /*#__PURE__*/React.createElement("span", {
    style: {
      width: 8,
      height: 8,
      borderRadius: 3,
      background: s.color
    }
  }), s.label), /*#__PURE__*/React.createElement(AAmount, {
    value: s.value,
    size: "sm"
  })), /*#__PURE__*/React.createElement("div", {
    style: {
      height: 6,
      borderRadius: 4,
      background: 'var(--neutral-100)',
      overflow: 'hidden'
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      height: '100%',
      width: s.pct + '%',
      borderRadius: 4,
      background: s.color
    }
  }))))));
}
function MovementsLedger() {
  const I = window.Icons;
  const [filter, setFilter] = React.useState('todos');
  const filters = [{
    id: 'todos',
    label: 'Todos'
  }, {
    id: 'comision',
    label: 'Comisiones'
  }, {
    id: 'deposito',
    label: 'Depósitos'
  }, {
    id: 'liberacion',
    label: 'Liberaciones'
  }];
  const rows = filter === 'todos' ? MOVES : MOVES.filter(m => m.type === filter);
  return /*#__PURE__*/React.createElement(ACard, {
    padding: "lg"
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      justifyContent: 'space-between',
      alignItems: 'center',
      marginBottom: 18,
      flexWrap: 'wrap',
      gap: 12
    }
  }, /*#__PURE__*/React.createElement("h3", {
    style: {
      fontSize: '0.95rem',
      fontWeight: 800,
      letterSpacing: '-0.01em',
      margin: 0,
      color: 'var(--text-primary)'
    }
  }, "Movimientos recientes"), /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      gap: 4,
      padding: 3,
      background: 'var(--neutral-100)',
      borderRadius: 9
    }
  }, filters.map(f => /*#__PURE__*/React.createElement("button", {
    key: f.id,
    onClick: () => setFilter(f.id),
    style: {
      padding: '6px 12px',
      minHeight: 32,
      borderRadius: 6,
      border: 'none',
      cursor: 'pointer',
      fontFamily: 'var(--font-sans)',
      fontSize: '0.72rem',
      fontWeight: 700,
      background: filter === f.id ? '#fff' : 'transparent',
      color: filter === f.id ? 'var(--color-primary)' : 'var(--text-secondary)',
      boxShadow: filter === f.id ? 'var(--shadow-1)' : 'none',
      transition: 'all .15s'
    }
  }, f.label)))), /*#__PURE__*/React.createElement("table", {
    style: {
      width: '100%',
      borderCollapse: 'collapse'
    }
  }, /*#__PURE__*/React.createElement("thead", null, /*#__PURE__*/React.createElement("tr", null, ['Movimiento', 'Empresa', 'Tipo', 'Estado', 'Importe', 'Fecha'].map((h, i) => /*#__PURE__*/React.createElement("th", {
    key: i,
    style: {
      padding: '0 0 12px',
      fontSize: '0.6rem',
      fontWeight: 900,
      color: 'var(--text-disabled)',
      textTransform: 'uppercase',
      letterSpacing: '0.08em',
      borderBottom: '2px solid var(--neutral-100)',
      textAlign: i >= 4 ? 'right' : 'left'
    }
  }, h)))), /*#__PURE__*/React.createElement("tbody", null, rows.map(m => {
    const meta = MOVE_META[m.type];
    const MIcon = I[meta.Icon];
    return /*#__PURE__*/React.createElement("tr", {
      key: m.id,
      className: "adm-row"
    }, /*#__PURE__*/React.createElement("td", {
      style: {
        padding: '13px 0',
        borderBottom: '1px solid var(--neutral-50)',
        fontFamily: 'var(--font-mono)',
        fontSize: '0.75rem',
        fontWeight: 600,
        color: 'var(--text-secondary)'
      }
    }, m.id), /*#__PURE__*/React.createElement("td", {
      style: {
        padding: '13px 0',
        borderBottom: '1px solid var(--neutral-50)',
        fontSize: '0.8125rem',
        fontWeight: 700,
        color: 'var(--text-primary)'
      }
    }, m.company), /*#__PURE__*/React.createElement("td", {
      style: {
        padding: '13px 0',
        borderBottom: '1px solid var(--neutral-50)'
      }
    }, /*#__PURE__*/React.createElement(AChip, {
      label: meta.label,
      color: meta.color,
      icon: /*#__PURE__*/React.createElement(MIcon, {
        size: 11
      })
    })), /*#__PURE__*/React.createElement("td", {
      style: {
        padding: '13px 0',
        borderBottom: '1px solid var(--neutral-50)'
      }
    }, /*#__PURE__*/React.createElement(AStatus, {
      status: m.status
    })), /*#__PURE__*/React.createElement("td", {
      style: {
        padding: '13px 0',
        borderBottom: '1px solid var(--neutral-50)',
        textAlign: 'right'
      }
    }, /*#__PURE__*/React.createElement("span", {
      style: {
        fontFamily: 'var(--font-sans)',
        fontWeight: 700,
        fontSize: '0.875rem',
        fontVariantNumeric: 'tabular-nums',
        color: meta.dir === 'in' ? 'var(--color-success)' : 'var(--text-primary)'
      }
    }, meta.dir === 'in' ? '+' : '−', m.amount.toLocaleString('es-ES'), "\u20AC")), /*#__PURE__*/React.createElement("td", {
      style: {
        padding: '13px 0',
        borderBottom: '1px solid var(--neutral-50)',
        textAlign: 'right',
        fontSize: '0.72rem',
        color: 'var(--text-disabled)',
        whiteSpace: 'nowrap'
      }
    }, m.date));
  }))));
}
function AdminOverview() {
  const I = window.Icons;
  const kpis = [{
    label: 'Ingresos del mes',
    value: '55.250€',
    icon: 'Wallet',
    color: 'var(--color-primary)',
    trend: 18
  }, {
    label: 'Volumen en custodia',
    value: '12,4M€',
    icon: 'Landmark',
    color: 'var(--service-re)'
  }, {
    label: 'Contratos activos',
    value: 1284,
    icon: 'FileText',
    color: 'var(--color-info)',
    trend: 7
  }, {
    label: 'Empresas',
    value: 342,
    icon: 'Building',
    color: 'var(--service-qr)',
    trend: 4
  }];
  return /*#__PURE__*/React.createElement("div", {
    style: {
      fontFamily: 'var(--font-sans)'
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      marginBottom: 22
    }
  }, /*#__PURE__*/React.createElement("h1", {
    style: {
      fontSize: '1.6rem',
      fontWeight: 900,
      letterSpacing: '-0.03em',
      margin: '0 0 4px',
      color: 'var(--text-primary)'
    }
  }, "Vista general de la plataforma"), /*#__PURE__*/React.createElement("p", {
    style: {
      fontSize: '0.875rem',
      color: 'var(--text-secondary)',
      margin: 0
    }
  }, "Control de ingresos, custodia y movimientos en tiempo real.")), /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'grid',
      gridTemplateColumns: 'repeat(4,1fr)',
      gap: 16,
      marginBottom: 24
    }
  }, kpis.map(k => /*#__PURE__*/React.createElement(AKpi, {
    key: k.label,
    label: k.label,
    value: k.value,
    icon: React.createElement(I[k.icon], {
      size: 17
    }),
    color: k.color,
    trend: k.trend
  }))), /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'grid',
      gridTemplateColumns: '2fr 1fr',
      gap: 24,
      marginBottom: 24,
      alignItems: 'start'
    }
  }, /*#__PURE__*/React.createElement(RevenueChart, null), /*#__PURE__*/React.createElement(ServiceRevenue, null)), /*#__PURE__*/React.createElement(MovementsLedger, null));
}
window.AdminOverview = AdminOverview;
})(); } catch (e) { __ds_ns.__errors.push({ path: "ui_kits/admin/AdminOverview.jsx", error: String((e && e.message) || e) }); }

// ui_kits/banca-mobile/MobileChrome.jsx
try { (() => {
/* Banca Mobile — chrome: status bar, top app bar w/ hamburger, slide-in drawer, bottom tab nav. */
const {
  Avatar: CAvatar
} = window.VictoryNexusDesignSystem_51806e;
function StatusBar() {
  return /*#__PURE__*/React.createElement("div", {
    style: {
      height: 44,
      flexShrink: 0,
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'space-between',
      padding: '0 24px',
      fontFamily: 'var(--font-sans)',
      fontSize: '0.8rem',
      fontWeight: 700,
      color: 'var(--text-primary)',
      background: 'rgba(255,255,255,0.85)'
    }
  }, /*#__PURE__*/React.createElement("span", {
    style: {
      fontVariantNumeric: 'tabular-nums'
    }
  }, "9:41"), /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      alignItems: 'center',
      gap: 6
    }
  }, /*#__PURE__*/React.createElement("svg", {
    width: "17",
    height: "11",
    viewBox: "0 0 17 11",
    fill: "currentColor"
  }, /*#__PURE__*/React.createElement("rect", {
    x: "0",
    y: "7",
    width: "3",
    height: "4",
    rx: "1"
  }), /*#__PURE__*/React.createElement("rect", {
    x: "4.5",
    y: "5",
    width: "3",
    height: "6",
    rx: "1"
  }), /*#__PURE__*/React.createElement("rect", {
    x: "9",
    y: "2.5",
    width: "3",
    height: "8.5",
    rx: "1"
  }), /*#__PURE__*/React.createElement("rect", {
    x: "13.5",
    y: "0",
    width: "3",
    height: "11",
    rx: "1"
  })), /*#__PURE__*/React.createElement("svg", {
    width: "22",
    height: "11",
    viewBox: "0 0 24 12",
    fill: "none"
  }, /*#__PURE__*/React.createElement("rect", {
    x: "1",
    y: "1",
    width: "20",
    height: "10",
    rx: "2.5",
    stroke: "currentColor",
    strokeOpacity: "0.4"
  }), /*#__PURE__*/React.createElement("rect", {
    x: "2.5",
    y: "2.5",
    width: "15",
    height: "7",
    rx: "1.5",
    fill: "currentColor"
  }), /*#__PURE__*/React.createElement("rect", {
    x: "22",
    y: "4",
    width: "1.5",
    height: "4",
    rx: "0.75",
    fill: "currentColor",
    fillOpacity: "0.4"
  }))));
}
function TopBar({
  title,
  onMenu
}) {
  const I = window.Icons;
  return /*#__PURE__*/React.createElement("header", {
    style: {
      height: 56,
      flexShrink: 0,
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'space-between',
      padding: '0 8px 0 16px',
      background: 'rgba(255,255,255,0.8)',
      backdropFilter: 'blur(12px)',
      borderBottom: '1px solid var(--divider)',
      fontFamily: 'var(--font-sans)'
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      alignItems: 'center',
      gap: 10
    }
  }, /*#__PURE__*/React.createElement("button", {
    onClick: onMenu,
    "aria-label": "Men\xFA",
    style: {
      width: 44,
      height: 44,
      display: 'grid',
      placeItems: 'center',
      border: 'none',
      background: 'transparent',
      cursor: 'pointer',
      color: 'var(--text-primary)',
      borderRadius: 10
    }
  }, /*#__PURE__*/React.createElement("svg", {
    width: "22",
    height: "22",
    viewBox: "0 0 24 24",
    fill: "none",
    stroke: "currentColor",
    strokeWidth: "2.2",
    strokeLinecap: "round"
  }, /*#__PURE__*/React.createElement("path", {
    d: "M4 7h16M4 12h16M4 17h16"
  }))), /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      alignItems: 'center',
      gap: 9
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      width: 28,
      height: 28,
      borderRadius: 8,
      background: 'var(--color-primary)',
      display: 'grid',
      placeItems: 'center',
      color: '#fff'
    }
  }, /*#__PURE__*/React.createElement(I.Shield, {
    size: 16
  })), /*#__PURE__*/React.createElement("span", {
    style: {
      fontWeight: 800,
      fontSize: '1.02rem',
      letterSpacing: '-0.02em',
      color: 'var(--text-primary)'
    }
  }, "Victory"))), /*#__PURE__*/React.createElement(CAvatar, {
    name: "Laura Hern\xE1ndez",
    size: 34
  }));
}
function Drawer({
  open,
  active,
  onNavigate,
  onClose,
  onLogout
}) {
  const I = window.Icons;
  const items = [{
    id: 'dashboard',
    name: 'Resumen',
    Icon: I.Home
  }, {
    id: 'soluciones',
    name: 'Soluciones',
    Icon: I.ShieldCheck
  }, {
    id: 'settings',
    name: 'Configuración',
    Icon: I.Settings
  }];
  return /*#__PURE__*/React.createElement("div", {
    style: {
      position: 'absolute',
      inset: 0,
      zIndex: 60,
      pointerEvents: open ? 'auto' : 'none'
    }
  }, /*#__PURE__*/React.createElement("div", {
    onClick: onClose,
    style: {
      position: 'absolute',
      inset: 0,
      background: 'rgba(10,17,40,0.5)',
      opacity: open ? 1 : 0,
      transition: 'opacity var(--dur-base) ease'
    }
  }), /*#__PURE__*/React.createElement("aside", {
    style: {
      position: 'absolute',
      top: 0,
      left: 0,
      bottom: 0,
      width: 280,
      background: 'var(--surface-card)',
      boxShadow: 'var(--shadow-5)',
      transform: open ? 'translateX(0)' : 'translateX(-100%)',
      transition: 'transform var(--dur-slow) var(--ease-drawer)',
      display: 'flex',
      flexDirection: 'column',
      fontFamily: 'var(--font-sans)'
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      padding: '24px 24px 20px',
      display: 'flex',
      alignItems: 'center',
      gap: 12,
      borderBottom: '1px solid var(--divider)'
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      width: 36,
      height: 36,
      borderRadius: 'var(--radius-sm)',
      background: 'var(--color-primary)',
      display: 'grid',
      placeItems: 'center',
      color: '#fff',
      boxShadow: '0 4px 12px rgba(37,99,235,0.25)'
    }
  }, /*#__PURE__*/React.createElement(I.Shield, {
    size: 20
  })), /*#__PURE__*/React.createElement("div", null, /*#__PURE__*/React.createElement("div", {
    style: {
      fontWeight: 800,
      fontSize: '1.05rem',
      letterSpacing: '-0.02em',
      color: 'var(--text-primary)'
    }
  }, "Victory Nexus"), /*#__PURE__*/React.createElement("div", {
    style: {
      fontSize: '0.68rem',
      color: 'var(--text-secondary)'
    }
  }, "Banca empresas"))), /*#__PURE__*/React.createElement("nav", {
    style: {
      flex: 1,
      padding: 16,
      display: 'flex',
      flexDirection: 'column',
      gap: 4
    }
  }, items.map(it => {
    const a = active === it.id;
    return /*#__PURE__*/React.createElement("button", {
      key: it.id,
      onClick: () => {
        onNavigate(it.id);
        onClose();
      },
      style: {
        display: 'flex',
        alignItems: 'center',
        gap: 12,
        width: '100%',
        border: 'none',
        padding: '13px 16px',
        borderRadius: 10,
        minHeight: 48,
        cursor: 'pointer',
        fontFamily: 'var(--font-sans)',
        fontSize: '0.9rem',
        textAlign: 'left',
        fontWeight: a ? 700 : 500,
        background: a ? 'rgba(37,99,235,0.08)' : 'transparent',
        color: a ? 'var(--color-primary)' : 'var(--text-secondary)'
      }
    }, /*#__PURE__*/React.createElement(it.Icon, {
      size: 20
    }), it.name);
  })), /*#__PURE__*/React.createElement("div", {
    style: {
      padding: 16,
      borderTop: '1px solid var(--divider)'
    }
  }, /*#__PURE__*/React.createElement("button", {
    onClick: onLogout,
    style: {
      display: 'flex',
      alignItems: 'center',
      gap: 12,
      width: '100%',
      border: 'none',
      padding: '13px 16px',
      borderRadius: 10,
      minHeight: 48,
      cursor: 'pointer',
      fontFamily: 'var(--font-sans)',
      fontSize: '0.9rem',
      fontWeight: 600,
      textAlign: 'left',
      background: 'transparent',
      color: 'var(--color-error)'
    }
  }, /*#__PURE__*/React.createElement(I.LogOut, {
    size: 20
  }), "Cerrar sesi\xF3n"))));
}
function BottomNav({
  active,
  onNavigate
}) {
  const I = window.Icons;
  const tabs = [{
    id: 'dashboard',
    name: 'Resumen',
    Icon: I.Home
  }, {
    id: 'soluciones',
    name: 'Soluciones',
    Icon: I.ShieldCheck
  }, {
    id: 'settings',
    name: 'Ajustes',
    Icon: I.Settings
  }];
  return /*#__PURE__*/React.createElement("nav", {
    style: {
      flexShrink: 0,
      display: 'flex',
      background: 'rgba(255,255,255,0.92)',
      backdropFilter: 'blur(16px)',
      borderTop: '1px solid var(--divider)',
      paddingBottom: 18,
      fontFamily: 'var(--font-sans)'
    }
  }, tabs.map(t => {
    const a = active === t.id;
    return /*#__PURE__*/React.createElement("button", {
      key: t.id,
      onClick: () => onNavigate(t.id),
      style: {
        flex: 1,
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        gap: 4,
        padding: '10px 0 6px',
        minHeight: 56,
        border: 'none',
        background: 'transparent',
        cursor: 'pointer',
        color: a ? 'var(--color-primary)' : 'var(--neutral-400)'
      }
    }, /*#__PURE__*/React.createElement(t.Icon, {
      size: 22,
      strokeWidth: a ? 2.4 : 2
    }), /*#__PURE__*/React.createElement("span", {
      style: {
        fontSize: '0.62rem',
        fontWeight: a ? 700 : 500
      }
    }, t.name));
  }));
}
Object.assign(window, {
  StatusBar,
  TopBar,
  Drawer,
  BottomNav
});
})(); } catch (e) { __ds_ns.__errors.push({ path: "ui_kits/banca-mobile/MobileChrome.jsx", error: String((e && e.message) || e) }); }

// ui_kits/banca-mobile/MobileContract.jsx
try { (() => {
/* Banca Mobile — contract detail & signing. Compact, sticky action bar, sign dialog. */
const {
  StatusBadge: KStatus,
  Amount: KAmount,
  Card: KCard,
  Button: KBtn,
  Avatar: KAvatar,
  Chip: KChip,
  Dialog: KDialog,
  Toast: KToast
} = window.VictoryNexusDesignSystem_51806e;
function MContract({
  onBack
}) {
  const I = window.Icons;
  const [signed, setSigned] = React.useState(false);
  const [dlg, setDlg] = React.useState(false);
  const [otp, setOtp] = React.useState('');
  const [toast, setToast] = React.useState(false);
  const steps = [{
    label: 'Contrato creado',
    tone: 'complete'
  }, {
    label: 'Firmado por el Emisor',
    tone: 'complete'
  }, {
    label: 'Fondos en custodia',
    tone: 'complete'
  }, {
    label: 'Firma del Receptor',
    tone: signed ? 'complete' : 'active'
  }, {
    label: 'Liberación de fondos',
    tone: signed ? 'complete' : 'idle'
  }];
  const C = {
    complete: 'var(--color-success)',
    active: 'var(--color-primary)',
    idle: 'var(--neutral-300)'
  };
  return /*#__PURE__*/React.createElement("div", {
    style: {
      fontFamily: 'var(--font-sans)',
      display: 'flex',
      flexDirection: 'column',
      minHeight: '100%'
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      flex: 1,
      padding: '14px 16px 20px'
    }
  }, /*#__PURE__*/React.createElement("button", {
    onClick: onBack,
    style: {
      display: 'inline-flex',
      alignItems: 'center',
      gap: 6,
      border: 'none',
      background: 'transparent',
      cursor: 'pointer',
      color: 'var(--text-secondary)',
      fontFamily: 'var(--font-sans)',
      fontSize: '0.8rem',
      fontWeight: 600,
      padding: 0,
      marginBottom: 14
    }
  }, /*#__PURE__*/React.createElement("svg", {
    width: "15",
    height: "15",
    viewBox: "0 0 24 24",
    fill: "none",
    stroke: "currentColor",
    strokeWidth: "2.2",
    strokeLinecap: "round",
    strokeLinejoin: "round"
  }, /*#__PURE__*/React.createElement("path", {
    d: "M19 12H5M11 18l-6-6 6-6"
  })), "Volver"), /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      alignItems: 'center',
      gap: 8,
      marginBottom: 8
    }
  }, /*#__PURE__*/React.createElement(KChip, {
    label: "Sign&Pay",
    color: "var(--service-signpay)",
    icon: /*#__PURE__*/React.createElement(I.Users, {
      size: 11
    })
  }), /*#__PURE__*/React.createElement("span", {
    style: {
      fontSize: '0.68rem',
      color: 'var(--text-disabled)',
      fontFamily: 'var(--font-mono)'
    }
  }, "#a8f3-0192")), /*#__PURE__*/React.createElement("h1", {
    style: {
      fontSize: '1.3rem',
      fontWeight: 800,
      letterSpacing: '-0.02em',
      margin: '0 0 10px',
      color: 'var(--text-primary)'
    }
  }, "Compraventa maquinaria industrial"), /*#__PURE__*/React.createElement(KStatus, {
    status: signed ? 'completed' : 'signed',
    size: "md"
  }), /*#__PURE__*/React.createElement("div", {
    style: {
      position: 'relative',
      overflow: 'hidden',
      borderRadius: 'var(--radius-lg)',
      padding: 18,
      color: '#fff',
      margin: '18px 0',
      background: 'linear-gradient(135deg, #0A1128 0%, #0F1B3D 60%, var(--color-primary-dark) 100%)'
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      position: 'absolute',
      inset: 0,
      backgroundImage: 'radial-gradient(circle, rgba(255,255,255,0.05) 1px, transparent 1px)',
      backgroundSize: '22px 22px'
    }
  }), /*#__PURE__*/React.createElement("div", {
    style: {
      position: 'relative'
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      alignItems: 'center',
      gap: 7,
      marginBottom: 8
    }
  }, /*#__PURE__*/React.createElement(I.Landmark, {
    size: 14,
    color: "#60A5FA"
  }), /*#__PURE__*/React.createElement("span", {
    style: {
      fontSize: '0.58rem',
      fontWeight: 800,
      letterSpacing: '0.08em',
      color: 'rgba(255,255,255,0.6)'
    }
  }, "FONDOS EN CUSTODIA")), /*#__PURE__*/React.createElement("div", {
    style: {
      fontSize: '1.7rem',
      fontWeight: 900,
      letterSpacing: '-0.03em',
      fontVariantNumeric: 'tabular-nums'
    }
  }, "250.000\u20AC"), /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'inline-flex',
      alignItems: 'center',
      gap: 6,
      marginTop: 10,
      padding: '4px 10px',
      borderRadius: 'var(--radius-pill)',
      background: 'rgba(16,185,129,0.14)',
      border: '1px solid rgba(16,185,129,0.25)'
    }
  }, /*#__PURE__*/React.createElement("span", {
    style: {
      width: 6,
      height: 6,
      borderRadius: '50%',
      background: 'var(--accent-live)'
    }
  }), /*#__PURE__*/React.createElement("span", {
    style: {
      fontSize: '0.64rem',
      fontWeight: 700,
      color: '#34D399'
    }
  }, signed ? 'Liberándose al Emisor' : 'Retenido de forma segura')))), /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      flexDirection: 'column',
      gap: 10,
      marginBottom: 18
    }
  }, [{
    role: 'Emisor',
    name: 'Construcciones Mediterráneo SL',
    signer: 'Laura Hernández',
    done: true
  }, {
    role: 'Receptor',
    name: 'Inmobiliaria Sol SL',
    signer: 'Marc Devesa',
    done: signed
  }].map(p => /*#__PURE__*/React.createElement(KCard, {
    key: p.role,
    padding: "sm",
    style: {
      padding: 14,
      display: 'flex',
      alignItems: 'center',
      gap: 12
    }
  }, /*#__PURE__*/React.createElement(KAvatar, {
    name: p.signer,
    size: 38
  }), /*#__PURE__*/React.createElement("div", {
    style: {
      flex: 1,
      minWidth: 0
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      fontSize: '0.6rem',
      fontWeight: 800,
      letterSpacing: '0.06em',
      color: 'var(--text-secondary)',
      textTransform: 'uppercase',
      marginBottom: 2
    }
  }, p.role), /*#__PURE__*/React.createElement("div", {
    style: {
      fontSize: '0.85rem',
      fontWeight: 700,
      color: 'var(--text-primary)',
      whiteSpace: 'nowrap',
      overflow: 'hidden',
      textOverflow: 'ellipsis'
    }
  }, p.name)), p.done ? /*#__PURE__*/React.createElement(KChip, {
    label: "Firmado",
    color: "var(--color-success)",
    icon: /*#__PURE__*/React.createElement(I.CheckCircle, {
      size: 11
    })
  }) : /*#__PURE__*/React.createElement(KChip, {
    label: "Pendiente",
    color: "var(--color-warning)",
    icon: /*#__PURE__*/React.createElement(I.Clock, {
      size: 11
    })
  })))), /*#__PURE__*/React.createElement(KCard, {
    padding: "md"
  }, /*#__PURE__*/React.createElement("h3", {
    style: {
      fontSize: '0.85rem',
      fontWeight: 800,
      margin: '0 0 14px',
      color: 'var(--text-primary)'
    }
  }, "Progreso"), steps.map((s, i) => /*#__PURE__*/React.createElement("div", {
    key: i,
    style: {
      display: 'flex',
      gap: 12
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      flexDirection: 'column',
      alignItems: 'center'
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      width: 22,
      height: 22,
      borderRadius: '50%',
      display: 'grid',
      placeItems: 'center',
      flexShrink: 0,
      background: s.tone === 'idle' ? 'var(--neutral-100)' : `color-mix(in srgb, ${C[s.tone]} 14%, transparent)`,
      color: C[s.tone],
      border: s.tone === 'active' ? `2px solid ${C[s.tone]}` : 'none'
    }
  }, s.tone === 'complete' ? /*#__PURE__*/React.createElement(I.CheckCircle, {
    size: 13
  }) : /*#__PURE__*/React.createElement("span", {
    style: {
      width: 6,
      height: 6,
      borderRadius: '50%',
      background: C[s.tone]
    }
  })), i < steps.length - 1 && /*#__PURE__*/React.createElement("div", {
    style: {
      width: 2,
      flex: 1,
      minHeight: 16,
      background: s.tone === 'complete' ? 'var(--color-success)' : 'var(--neutral-200)',
      margin: '2px 0'
    }
  })), /*#__PURE__*/React.createElement("div", {
    style: {
      paddingBottom: 14,
      fontSize: '0.8rem',
      fontWeight: 600,
      color: s.tone === 'idle' ? 'var(--text-disabled)' : 'var(--text-primary)'
    }
  }, s.label))))), /*#__PURE__*/React.createElement("div", {
    style: {
      position: 'sticky',
      bottom: 0,
      padding: '12px 16px',
      background: 'rgba(255,255,255,0.9)',
      backdropFilter: 'blur(12px)',
      borderTop: '1px solid var(--divider)',
      display: 'flex',
      gap: 10
    }
  }, !signed ? /*#__PURE__*/React.createElement(React.Fragment, null, /*#__PURE__*/React.createElement(KBtn, {
    variant: "outlined",
    color: "error",
    size: "md"
  }, "Rechazar"), /*#__PURE__*/React.createElement(KBtn, {
    size: "md",
    fullWidth: true,
    startIcon: /*#__PURE__*/React.createElement(I.PenTool, {
      size: 16
    }),
    onClick: () => setDlg(true)
  }, "Firmar contrato")) : /*#__PURE__*/React.createElement(KBtn, {
    color: "success",
    variant: "soft",
    size: "md",
    fullWidth: true,
    startIcon: /*#__PURE__*/React.createElement(I.CheckCircle, {
      size: 16
    }),
    disabled: true
  }, "Contrato firmado")), /*#__PURE__*/React.createElement(KDialog, {
    open: dlg,
    onClose: () => setDlg(false),
    icon: /*#__PURE__*/React.createElement(I.PenTool, {
      size: 24
    }),
    title: "Firma el contrato",
    width: 340,
    description: "Introduce el c\xF3digo que enviamos a tu email para firmar con validez eIDAS.",
    footer: /*#__PURE__*/React.createElement(React.Fragment, null, /*#__PURE__*/React.createElement(KBtn, {
      variant: "outlined",
      onClick: () => setDlg(false)
    }, "Cancelar"), /*#__PURE__*/React.createElement(KBtn, {
      onClick: () => {
        setSigned(true);
        setDlg(false);
        setOtp('');
        setToast(true);
      },
      disabled: otp.length < 4
    }, "Firmar"))
  }, /*#__PURE__*/React.createElement("input", {
    value: otp,
    onChange: e => setOtp(e.target.value.replace(/\D/g, '').slice(0, 6)),
    placeholder: "\u2022\u2022\u2022\u2022\u2022\u2022",
    inputMode: "numeric",
    style: {
      display: 'block',
      width: '100%',
      boxSizing: 'border-box',
      marginTop: 16,
      padding: '12px 16px',
      borderRadius: 10,
      border: '2px solid var(--border-default)',
      outline: 'none',
      fontFamily: 'var(--font-mono)',
      fontSize: '1.3rem',
      fontWeight: 700,
      letterSpacing: '0.4em',
      textAlign: 'center',
      color: 'var(--text-primary)'
    }
  })), toast && /*#__PURE__*/React.createElement("div", {
    style: {
      position: 'absolute',
      left: 16,
      right: 16,
      bottom: 84,
      zIndex: 1100
    }
  }, /*#__PURE__*/React.createElement(KToast, {
    kind: "success",
    title: "Contrato firmado",
    message: "Se ha notificado al Emisor.",
    onClose: () => setToast(false)
  })));
}
window.MContract = MContract;
})(); } catch (e) { __ds_ns.__errors.push({ path: "ui_kits/banca-mobile/MobileContract.jsx", error: String((e && e.message) || e) }); }

// ui_kits/banca-mobile/MobileScreens.jsx
try { (() => {
/* Banca Mobile — screens. Reuses window.Icons + DS primitives. Single-column, card-based. */
const {
  KpiCard: MKpi,
  StatusBadge: MStatus,
  Amount: MAmount,
  Card: MCard,
  Button: MBtn,
  Input: MInput,
  Avatar: MAvatar,
  Checkbox: MCheck
} = window.VictoryNexusDesignSystem_51806e;
const M_SELLER = [{
  id: 'total',
  label: 'Totales',
  value: 128,
  icon: 'FileText',
  color: 'var(--color-primary)'
}, {
  id: 'completed',
  label: 'Completados',
  value: 92,
  icon: 'CheckCircle',
  color: 'var(--color-success)'
}, {
  id: 'processing',
  label: 'En trámite',
  value: 24,
  icon: 'Clock',
  color: 'var(--color-warning)'
}, {
  id: 'pending',
  label: 'Firma pend.',
  value: 12,
  icon: 'PenTool',
  color: 'var(--color-info)'
}];
const M_BUYER = [{
  id: 'total',
  label: 'Recibidos',
  value: 36,
  icon: 'FileText',
  color: 'var(--color-primary)'
}, {
  id: 'completed',
  label: 'Firmados',
  value: 28,
  icon: 'CheckCircle',
  color: 'var(--color-success)'
}, {
  id: 'processing',
  label: 'Pendientes',
  value: 6,
  icon: 'Clock',
  color: 'var(--color-warning)'
}, {
  id: 'pending',
  label: 'Por firmar',
  value: 2,
  icon: 'PenTool',
  color: 'var(--color-info)'
}];
const M_ROWS = [{
  id: '#a8f3-0192',
  title: 'Compraventa maquinaria',
  party: 'Inmobiliaria Sol SL',
  status: 'completed',
  amount: 250000,
  svc: 'Sign&Pay',
  color: 'var(--service-signpay)'
}, {
  id: '#b2c1-7741',
  title: 'Distribución 2026',
  party: 'Logística Atlas SA',
  status: 'pending_signature',
  amount: 48500,
  svc: 'Sign&Pay',
  color: 'var(--service-signpay)'
}, {
  id: '#f1a7-5582',
  title: 'NDA proveedor',
  party: 'Mercia Partners',
  status: 'completed',
  svc: 'Sign',
  color: 'var(--service-sign)'
}, {
  id: '#d9e4-3310',
  title: 'Servicios cloud',
  party: 'Nubarium Tech',
  status: 'in_progress',
  amount: 12000,
  svc: 'Sign&Pay',
  color: 'var(--service-signpay)'
}];
function MLogin({
  onLogin
}) {
  const I = window.Icons;
  return /*#__PURE__*/React.createElement("div", {
    style: {
      minHeight: '100%',
      display: 'flex',
      flexDirection: 'column',
      fontFamily: 'var(--font-sans)',
      background: 'var(--surface-page)'
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      position: 'relative',
      overflow: 'hidden',
      padding: '56px 28px 40px',
      background: 'linear-gradient(160deg, #0A1128 0%, #0F1B3D 35%, #1E3A8A 100%)',
      textAlign: 'center',
      borderRadius: '0 0 28px 28px'
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      position: 'absolute',
      inset: 0,
      backgroundImage: 'radial-gradient(circle, rgba(255,255,255,0.06) 1px, transparent 1px)',
      backgroundSize: '26px 26px'
    }
  }), /*#__PURE__*/React.createElement("div", {
    style: {
      position: 'relative'
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      width: 60,
      height: 60,
      borderRadius: 18,
      margin: '0 auto 18px',
      background: 'rgba(255,255,255,0.1)',
      border: '1px solid rgba(255,255,255,0.15)',
      backdropFilter: 'blur(8px)',
      display: 'grid',
      placeItems: 'center',
      color: '#fff'
    }
  }, /*#__PURE__*/React.createElement(I.Shield, {
    size: 30
  })), /*#__PURE__*/React.createElement("div", {
    style: {
      fontSize: '1.5rem',
      fontWeight: 800,
      color: '#fff',
      letterSpacing: '-0.02em'
    }
  }, "Victory Nexus"), /*#__PURE__*/React.createElement("div", {
    style: {
      fontSize: '0.8125rem',
      color: 'rgba(255,255,255,0.5)',
      marginTop: 6
    }
  }, "Plataforma financiera segura"))), /*#__PURE__*/React.createElement("div", {
    style: {
      flex: 1,
      padding: '32px 24px',
      display: 'flex',
      flexDirection: 'column'
    }
  }, /*#__PURE__*/React.createElement("h1", {
    style: {
      fontSize: '1.25rem',
      fontWeight: 800,
      letterSpacing: '-0.02em',
      margin: '0 0 4px',
      color: 'var(--text-primary)'
    }
  }, "Iniciar sesi\xF3n"), /*#__PURE__*/React.createElement("p", {
    style: {
      fontSize: '0.8125rem',
      color: 'var(--neutral-500)',
      margin: '0 0 24px'
    }
  }, "Accede a tu plataforma"), /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      flexDirection: 'column',
      gap: 18
    }
  }, /*#__PURE__*/React.createElement(MInput, {
    label: "Email",
    type: "email",
    value: "laura@empresa.es",
    startIcon: /*#__PURE__*/React.createElement(I.Mail, {
      size: 18
    })
  }), /*#__PURE__*/React.createElement(MInput, {
    label: "Contrase\xF1a",
    type: "password",
    value: "demo1234",
    startIcon: /*#__PURE__*/React.createElement(I.Lock, {
      size: 18
    })
  }), /*#__PURE__*/React.createElement(MBtn, {
    fullWidth: true,
    size: "lg",
    onClick: onLogin,
    endIcon: /*#__PURE__*/React.createElement(I.ArrowRight, {
      size: 18
    }),
    style: {
      marginTop: 4
    }
  }, "Iniciar sesi\xF3n")), /*#__PURE__*/React.createElement("p", {
    style: {
      textAlign: 'center',
      marginTop: 20,
      fontSize: '0.8125rem',
      color: 'var(--neutral-500)'
    }
  }, "\xBFNo tienes cuenta? ", /*#__PURE__*/React.createElement("a", {
    href: "#",
    onClick: e => e.preventDefault(),
    style: {
      color: 'var(--color-primary)',
      fontWeight: 600,
      textDecoration: 'none'
    }
  }, "Reg\xEDstrate")), /*#__PURE__*/React.createElement("div", {
    style: {
      marginTop: 'auto',
      display: 'flex',
      gap: 18,
      justifyContent: 'center',
      paddingTop: 24
    }
  }, [{
    Icon: I.ShieldCheck,
    t: 'Cifrado E2E'
  }, {
    Icon: I.Fingerprint,
    t: 'Conexión segura'
  }].map(x => /*#__PURE__*/React.createElement("span", {
    key: x.t,
    style: {
      display: 'inline-flex',
      alignItems: 'center',
      gap: 6,
      color: 'var(--neutral-400)',
      fontSize: '0.68rem',
      fontWeight: 500
    }
  }, /*#__PURE__*/React.createElement(x.Icon, {
    size: 12
  }), x.t)))));
}
function MDashboard({
  onOpen
}) {
  const I = window.Icons;
  const [role, setRole] = React.useState('seller');
  const metrics = role === 'seller' ? M_SELLER : M_BUYER;
  return /*#__PURE__*/React.createElement("div", {
    style: {
      fontFamily: 'var(--font-sans)',
      padding: '16px 16px 24px'
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      position: 'relative',
      overflow: 'hidden',
      borderRadius: 'var(--radius-lg)',
      padding: '20px',
      marginBottom: 18,
      color: '#fff',
      background: 'linear-gradient(135deg, #0A1128 0%, #0F1B3D 55%, var(--color-primary-dark) 100%)'
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      position: 'absolute',
      inset: 0,
      backgroundImage: 'radial-gradient(circle, rgba(255,255,255,0.05) 1px, transparent 1px)',
      backgroundSize: '24px 24px'
    }
  }), /*#__PURE__*/React.createElement("div", {
    style: {
      position: 'relative'
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      alignItems: 'center',
      gap: 7,
      marginBottom: 10
    }
  }, /*#__PURE__*/React.createElement("span", {
    style: {
      width: 8,
      height: 8,
      borderRadius: '50%',
      background: 'var(--accent-live)',
      boxShadow: '0 0 7px var(--accent-live)'
    }
  }), /*#__PURE__*/React.createElement("span", {
    style: {
      fontSize: '0.58rem',
      fontWeight: 700,
      color: 'rgba(255,255,255,0.55)',
      letterSpacing: '0.06em'
    }
  }, "SISTEMA CUALIFICADO ACTIVO")), /*#__PURE__*/React.createElement("h1", {
    style: {
      fontSize: '1.6rem',
      fontWeight: 900,
      letterSpacing: '-0.03em',
      lineHeight: 1.1,
      margin: '0 0 16px'
    }
  }, "Resumen operativo"), /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      padding: 3,
      gap: 2,
      background: 'rgba(255,255,255,0.08)',
      borderRadius: 10,
      border: '1px solid rgba(255,255,255,0.12)'
    }
  }, [{
    r: 'seller',
    label: 'Emisor',
    Icon: I.Store
  }, {
    r: 'buyer',
    label: 'Receptor',
    Icon: I.ShoppingBag
  }].map(({
    r,
    label,
    Icon
  }) => /*#__PURE__*/React.createElement("button", {
    key: r,
    onClick: () => setRole(r),
    style: {
      flex: 1,
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      gap: 6,
      padding: '9px 0',
      minHeight: 44,
      borderRadius: 7,
      border: 'none',
      cursor: 'pointer',
      fontFamily: 'var(--font-sans)',
      fontSize: '0.78rem',
      fontWeight: 700,
      background: role === r ? 'rgba(255,255,255,0.92)' : 'transparent',
      color: role === r ? '#0A1128' : 'rgba(255,255,255,0.55)',
      transition: 'all .18s'
    }
  }, /*#__PURE__*/React.createElement(Icon, {
    size: 14
  }), label))))), /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'grid',
      gridTemplateColumns: '1fr 1fr',
      gap: 10,
      marginBottom: 22
    }
  }, metrics.map(m => /*#__PURE__*/React.createElement(MKpi, {
    key: m.id,
    label: m.label,
    value: m.value,
    icon: React.createElement(I[m.icon], {
      size: 15
    }),
    color: m.color
  }))), /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'space-between',
      marginBottom: 12
    }
  }, /*#__PURE__*/React.createElement("h2", {
    style: {
      fontSize: '0.95rem',
      fontWeight: 800,
      letterSpacing: '-0.01em',
      margin: 0,
      color: 'var(--text-primary)'
    }
  }, role === 'buyer' ? 'Recibidos' : 'Últimas operaciones'), /*#__PURE__*/React.createElement("a", {
    href: "#",
    onClick: e => e.preventDefault(),
    style: {
      fontSize: '0.78rem',
      fontWeight: 600,
      color: 'var(--color-primary)',
      textDecoration: 'none'
    }
  }, "Ver todas")), /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      flexDirection: 'column',
      gap: 10
    }
  }, M_ROWS.map(r => /*#__PURE__*/React.createElement(MCard, {
    key: r.id,
    padding: "sm",
    interactive: true,
    style: {
      padding: 14
    },
    onClick: () => onOpen && onOpen(r.id)
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      justifyContent: 'space-between',
      alignItems: 'flex-start',
      gap: 10,
      marginBottom: 10
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      minWidth: 0
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      fontSize: '0.875rem',
      fontWeight: 700,
      color: 'var(--text-primary)',
      marginBottom: 3,
      whiteSpace: 'nowrap',
      overflow: 'hidden',
      textOverflow: 'ellipsis'
    }
  }, r.title), /*#__PURE__*/React.createElement("div", {
    style: {
      fontSize: '0.72rem',
      color: 'var(--text-secondary)',
      fontWeight: 600
    }
  }, r.party)), r.amount ? /*#__PURE__*/React.createElement(MAmount, {
    value: r.amount,
    size: "sm"
  }) : /*#__PURE__*/React.createElement("span", {
    style: {
      color: 'var(--text-disabled)',
      fontSize: '0.85rem'
    }
  }, "\u2014")), /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'space-between'
    }
  }, /*#__PURE__*/React.createElement(MStatus, {
    status: r.status
  }), /*#__PURE__*/React.createElement("span", {
    style: {
      display: 'inline-flex',
      alignItems: 'center',
      gap: 5,
      fontSize: '0.65rem',
      fontWeight: 700,
      color: r.color
    }
  }, /*#__PURE__*/React.createElement("span", {
    style: {
      width: 7,
      height: 7,
      borderRadius: 2,
      background: r.color
    }
  }), r.svc))))));
}
function MSettings() {
  const I = window.Icons;
  return /*#__PURE__*/React.createElement("div", {
    style: {
      fontFamily: 'var(--font-sans)',
      padding: '20px 16px 24px'
    }
  }, /*#__PURE__*/React.createElement("h1", {
    style: {
      fontSize: '1.25rem',
      fontWeight: 800,
      letterSpacing: '-0.02em',
      margin: '0 0 18px',
      color: 'var(--text-primary)'
    }
  }, "Configuraci\xF3n"), /*#__PURE__*/React.createElement(MCard, {
    padding: "md",
    style: {
      marginBottom: 14
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      alignItems: 'center',
      gap: 14
    }
  }, /*#__PURE__*/React.createElement(MAvatar, {
    name: "Laura Hern\xE1ndez",
    size: 48
  }), /*#__PURE__*/React.createElement("div", {
    style: {
      minWidth: 0
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      fontSize: '1rem',
      fontWeight: 700,
      color: 'var(--text-primary)'
    }
  }, "Laura Hern\xE1ndez"), /*#__PURE__*/React.createElement("div", {
    style: {
      fontSize: '0.75rem',
      color: 'var(--text-secondary)',
      whiteSpace: 'nowrap',
      overflow: 'hidden',
      textOverflow: 'ellipsis'
    }
  }, "Construcciones Mediterr\xE1neo SL")))), /*#__PURE__*/React.createElement(MCard, {
    padding: "md",
    style: {
      marginBottom: 14
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      flexDirection: 'column',
      gap: 16
    }
  }, /*#__PURE__*/React.createElement(MInput, {
    label: "Nombre",
    value: "Laura Hern\xE1ndez"
  }), /*#__PURE__*/React.createElement(MInput, {
    label: "Email",
    type: "email",
    value: "laura@empresa.es",
    startIcon: /*#__PURE__*/React.createElement(I.Mail, {
      size: 18
    })
  }))), /*#__PURE__*/React.createElement(MCard, {
    padding: "md",
    style: {
      marginBottom: 18
    }
  }, /*#__PURE__*/React.createElement("h3", {
    style: {
      fontSize: '0.9rem',
      fontWeight: 700,
      margin: '0 0 14px',
      color: 'var(--text-primary)'
    }
  }, "Notificaciones"), /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      flexDirection: 'column',
      gap: 14
    }
  }, /*#__PURE__*/React.createElement(MCheck, {
    label: "Contrato firmado",
    checked: true
  }), /*#__PURE__*/React.createElement(MCheck, {
    label: "Pago en custodia",
    checked: true
  }), /*#__PURE__*/React.createElement(MCheck, {
    label: "Resumen semanal",
    checked: false
  }))), /*#__PURE__*/React.createElement(MBtn, {
    fullWidth: true
  }, "Guardar cambios"));
}
Object.assign(window, {
  MLogin,
  MDashboard,
  MSettings
});
})(); } catch (e) { __ds_ns.__errors.push({ path: "ui_kits/banca-mobile/MobileScreens.jsx", error: String((e && e.message) || e) }); }

// ui_kits/banca/AppChrome.jsx
try { (() => {
/* Banca app chrome — Sidebar + Header. Glassmorphic header, slate sidebar with active wash. */
const {
  Avatar
} = window.VictoryNexusDesignSystem_51806e;
function Sidebar({
  active,
  onNavigate,
  onLogout
}) {
  const I = window.Icons;
  const main = [{
    id: 'dashboard',
    name: 'Resumen',
    Icon: I.Home
  }, {
    id: 'soluciones',
    name: 'Soluciones',
    Icon: I.ShieldCheck
  }];
  const system = [{
    id: 'settings',
    name: 'Configuración',
    Icon: I.Settings
  }];
  const NavItem = ({
    item
  }) => {
    const [hover, setHover] = React.useState(false);
    const isActive = active === item.id;
    return /*#__PURE__*/React.createElement("button", {
      onClick: () => onNavigate(item.id),
      onMouseEnter: () => setHover(true),
      onMouseLeave: () => setHover(false),
      style: {
        display: 'flex',
        alignItems: 'center',
        gap: 12,
        width: '100%',
        border: 'none',
        padding: '12px 16px',
        borderRadius: 10,
        minHeight: 48,
        cursor: 'pointer',
        fontFamily: 'var(--font-sans)',
        fontSize: '0.875rem',
        textAlign: 'left',
        fontWeight: isActive ? 700 : 500,
        background: isActive ? 'rgba(37,99,235,0.08)' : hover ? 'rgba(15,23,42,0.04)' : 'transparent',
        color: isActive ? 'var(--color-primary)' : hover ? 'var(--text-primary)' : 'var(--text-secondary)',
        transition: 'background var(--dur-base) ease, color var(--dur-base) ease'
      }
    }, /*#__PURE__*/React.createElement(item.Icon, {
      size: 20
    }), /*#__PURE__*/React.createElement("span", null, item.name));
  };
  const GroupLabel = ({
    children
  }) => /*#__PURE__*/React.createElement("div", {
    style: {
      padding: '0 16px',
      marginBottom: 8,
      fontSize: '0.6875rem',
      fontWeight: 700,
      letterSpacing: '0.1em',
      textTransform: 'uppercase',
      color: 'var(--text-secondary)'
    }
  }, children);
  return /*#__PURE__*/React.createElement("aside", {
    style: {
      width: 'var(--sidebar-width)',
      flexShrink: 0,
      height: '100%',
      boxSizing: 'border-box',
      background: 'var(--surface-card)',
      borderRight: '1px solid var(--divider)',
      display: 'flex',
      flexDirection: 'column',
      fontFamily: 'var(--font-sans)'
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      padding: 24,
      display: 'flex',
      alignItems: 'center',
      gap: 12,
      minHeight: 72,
      boxSizing: 'border-box'
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      width: 32,
      height: 32,
      borderRadius: 'var(--radius-sm)',
      background: 'var(--color-primary)',
      display: 'grid',
      placeItems: 'center',
      color: '#fff',
      boxShadow: '0 4px 12px rgba(37,99,235,0.25)'
    }
  }, /*#__PURE__*/React.createElement(window.Icons.Shield, {
    size: 18
  })), /*#__PURE__*/React.createElement("span", {
    style: {
      fontWeight: 800,
      fontSize: '1.1rem',
      letterSpacing: '-0.02em',
      color: 'var(--text-primary)'
    }
  }, "Victory")), /*#__PURE__*/React.createElement("div", {
    style: {
      borderTop: '1px solid var(--divider)',
      margin: '0 16px',
      opacity: 0.6
    }
  }), /*#__PURE__*/React.createElement("nav", {
    style: {
      flex: 1,
      padding: '24px 16px'
    }
  }, /*#__PURE__*/React.createElement(GroupLabel, null, "Men\xFA principal"), /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      flexDirection: 'column',
      gap: 4,
      marginBottom: 32
    }
  }, main.map(i => /*#__PURE__*/React.createElement(NavItem, {
    key: i.id,
    item: i
  }))), /*#__PURE__*/React.createElement(GroupLabel, null, "Sistema"), /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      flexDirection: 'column',
      gap: 4
    }
  }, system.map(i => /*#__PURE__*/React.createElement(NavItem, {
    key: i.id,
    item: i
  })))), /*#__PURE__*/React.createElement("div", {
    style: {
      padding: 16
    }
  }, /*#__PURE__*/React.createElement("button", {
    onClick: onLogout,
    style: {
      display: 'flex',
      alignItems: 'center',
      gap: 12,
      width: '100%',
      border: 'none',
      padding: '12px 16px',
      borderRadius: 10,
      minHeight: 48,
      cursor: 'pointer',
      fontFamily: 'var(--font-sans)',
      fontSize: '0.875rem',
      fontWeight: 600,
      textAlign: 'left',
      background: 'transparent',
      color: 'var(--color-error)'
    }
  }, /*#__PURE__*/React.createElement(window.Icons.LogOut, {
    size: 20
  }), "Cerrar sesi\xF3n")));
}
function Header({
  userName = 'Laura Hernández'
}) {
  return /*#__PURE__*/React.createElement("header", {
    style: {
      position: 'sticky',
      top: 0,
      zIndex: 10,
      height: 'var(--header-height)',
      boxSizing: 'border-box',
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'space-between',
      padding: '0 32px',
      background: 'rgba(255,255,255,0.7)',
      backdropFilter: 'blur(12px)',
      borderBottom: '1px solid var(--divider)',
      fontFamily: 'var(--font-sans)'
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'inline-flex',
      alignItems: 'center',
      gap: 8,
      padding: '6px 16px',
      borderRadius: 'var(--radius-pill)',
      background: 'rgba(217,119,6,0.12)',
      border: '1px solid rgba(217,119,6,0.35)'
    }
  }, /*#__PURE__*/React.createElement("span", {
    style: {
      width: 8,
      height: 8,
      borderRadius: '50%',
      background: 'var(--color-warning)'
    }
  }), /*#__PURE__*/React.createElement("span", {
    style: {
      fontSize: '0.8rem',
      fontWeight: 700,
      color: 'var(--color-warning-dark)',
      letterSpacing: '0.3px'
    }
  }, "Entorno DEMO de Victory")), /*#__PURE__*/React.createElement(Avatar, {
    name: userName,
    size: 36
  }));
}
Object.assign(window, {
  Sidebar,
  Header
});
})(); } catch (e) { __ds_ns.__errors.push({ path: "ui_kits/banca/AppChrome.jsx", error: String((e && e.message) || e) }); }

// ui_kits/banca/ContractScreen.jsx
try { (() => {
/* Banca — Contract detail & signing screen (Sign&Pay). Composes Tabs, Dialog, Toast,
   StatusBadge, Amount, Card, Button, Avatar, Chip, Tooltip. Faithful to ContratoView domain. */
const {
  Tabs: CTabs,
  Dialog: CDialog,
  Toast: CToast,
  StatusBadge: CStatus,
  Amount: CAmount,
  Card: CCard,
  Button: CBtn,
  Avatar: CAvatar,
  Chip: CChip,
  Tooltip: CTooltip
} = window.VictoryNexusDesignSystem_51806e;
const CONTRACT = {
  id: '#a8f3-0192-VC',
  title: 'Compraventa maquinaria industrial',
  service: 'Sign&Pay',
  amount: 250000,
  iban: 'ES12 0418 5000 0712 3456 7890',
  concept: 'Excavadora CAT 320 + accesorios',
  emisor: {
    name: 'Construcciones Mediterráneo SL',
    cif: 'B-12345678',
    email: 'laura@empresa.es',
    signer: 'Laura Hernández'
  },
  receptor: {
    name: 'Inmobiliaria Sol SL',
    cif: 'B-87654321',
    email: 'firma@inmosol.es',
    signer: 'Marc Devesa'
  }
};
function PartyCard({
  role,
  party,
  signed,
  color
}) {
  const I = window.Icons;
  return /*#__PURE__*/React.createElement("div", {
    style: {
      flex: 1,
      minWidth: 0,
      border: '1px solid var(--border-default)',
      borderRadius: 'var(--radius-md)',
      padding: 18,
      background: 'var(--surface-card)'
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'space-between',
      marginBottom: 14
    }
  }, /*#__PURE__*/React.createElement("span", {
    style: {
      fontSize: '0.62rem',
      fontWeight: 800,
      letterSpacing: '0.08em',
      textTransform: 'uppercase',
      color: 'var(--text-secondary)'
    }
  }, role), signed ? /*#__PURE__*/React.createElement(CChip, {
    label: "Firmado",
    color: "var(--color-success)",
    icon: /*#__PURE__*/React.createElement(I.CheckCircle, {
      size: 11
    })
  }) : /*#__PURE__*/React.createElement(CChip, {
    label: "Pendiente",
    color: "var(--color-warning)",
    icon: /*#__PURE__*/React.createElement(I.Clock, {
      size: 11
    })
  })), /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      alignItems: 'center',
      gap: 12
    }
  }, /*#__PURE__*/React.createElement(CAvatar, {
    name: party.signer,
    size: 42
  }), /*#__PURE__*/React.createElement("div", {
    style: {
      minWidth: 0
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      fontSize: '0.95rem',
      fontWeight: 700,
      color: 'var(--text-primary)',
      whiteSpace: 'nowrap',
      overflow: 'hidden',
      textOverflow: 'ellipsis'
    }
  }, party.name), /*#__PURE__*/React.createElement("div", {
    style: {
      fontSize: '0.72rem',
      color: 'var(--text-secondary)',
      fontFamily: 'var(--font-mono)'
    }
  }, party.cif))), /*#__PURE__*/React.createElement("div", {
    style: {
      marginTop: 14,
      paddingTop: 14,
      borderTop: '1px solid var(--neutral-100)',
      display: 'flex',
      flexDirection: 'column',
      gap: 7
    }
  }, /*#__PURE__*/React.createElement(Row, {
    label: "Firmante",
    value: party.signer
  }), /*#__PURE__*/React.createElement(Row, {
    label: "Email",
    value: party.email,
    mono: true
  }), /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      alignItems: 'center',
      gap: 6,
      marginTop: 2
    }
  }, /*#__PURE__*/React.createElement(I.Fingerprint, {
    size: 13,
    color: "var(--color-success)"
  }), /*#__PURE__*/React.createElement("span", {
    style: {
      fontSize: '0.7rem',
      fontWeight: 600,
      color: 'var(--color-success)'
    }
  }, "Identidad verificada (KYC)"))));
}
function Row({
  label,
  value,
  mono
}) {
  return /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      justifyContent: 'space-between',
      gap: 12,
      alignItems: 'baseline'
    }
  }, /*#__PURE__*/React.createElement("span", {
    style: {
      fontSize: '0.72rem',
      color: 'var(--text-secondary)',
      flexShrink: 0
    }
  }, label), /*#__PURE__*/React.createElement("span", {
    style: {
      fontSize: '0.78rem',
      fontWeight: 600,
      color: 'var(--text-primary)',
      fontFamily: mono ? 'var(--font-mono)' : 'inherit',
      textAlign: 'right',
      whiteSpace: 'nowrap',
      overflow: 'hidden',
      textOverflow: 'ellipsis'
    }
  }, value));
}
function Timeline({
  signed
}) {
  const I = window.Icons;
  const steps = [{
    label: 'Contrato creado',
    sub: 'Emisor · 08/6/2026',
    tone: 'complete'
  }, {
    label: 'Firmado por el Emisor',
    sub: 'Laura Hernández · 08/6/2026',
    tone: 'complete'
  }, {
    label: 'Fondos en custodia',
    sub: 'Escrow · 09/6/2026',
    tone: 'complete'
  }, {
    label: 'Firma del Receptor',
    sub: signed ? 'Marc Devesa · hoy' : 'Pendiente de firma',
    tone: signed ? 'complete' : 'active'
  }, {
    label: 'Liberación de fondos',
    sub: signed ? 'Completado · hoy' : 'Al completar la firma',
    tone: signed ? 'complete' : 'idle'
  }];
  const C = {
    complete: 'var(--color-success)',
    active: 'var(--color-primary)',
    idle: 'var(--neutral-300)'
  };
  return /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      flexDirection: 'column'
    }
  }, steps.map((s, i) => /*#__PURE__*/React.createElement("div", {
    key: i,
    style: {
      display: 'flex',
      gap: 14
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      flexDirection: 'column',
      alignItems: 'center'
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      width: 26,
      height: 26,
      borderRadius: '50%',
      display: 'grid',
      placeItems: 'center',
      flexShrink: 0,
      background: s.tone === 'idle' ? 'var(--neutral-100)' : `color-mix(in srgb, ${C[s.tone]} 14%, transparent)`,
      color: C[s.tone],
      border: s.tone === 'active' ? `2px solid ${C[s.tone]}` : 'none'
    }
  }, s.tone === 'complete' ? /*#__PURE__*/React.createElement(I.CheckCircle, {
    size: 15
  }) : s.tone === 'active' ? /*#__PURE__*/React.createElement("span", {
    style: {
      width: 7,
      height: 7,
      borderRadius: '50%',
      background: C[s.tone]
    }
  }) : /*#__PURE__*/React.createElement("span", {
    style: {
      width: 7,
      height: 7,
      borderRadius: '50%',
      background: C[s.tone]
    }
  })), i < steps.length - 1 && /*#__PURE__*/React.createElement("div", {
    style: {
      width: 2,
      flex: 1,
      minHeight: 22,
      background: s.tone === 'complete' ? 'var(--color-success)' : 'var(--neutral-200)',
      margin: '2px 0'
    }
  })), /*#__PURE__*/React.createElement("div", {
    style: {
      paddingBottom: 18
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      fontSize: '0.82rem',
      fontWeight: 700,
      color: s.tone === 'idle' ? 'var(--text-disabled)' : 'var(--text-primary)'
    }
  }, s.label), /*#__PURE__*/React.createElement("div", {
    style: {
      fontSize: '0.7rem',
      color: 'var(--text-secondary)',
      marginTop: 1
    }
  }, s.sub)))));
}
function ContractScreen({
  onBack
}) {
  const I = window.Icons;
  const c = CONTRACT;
  const [tab, setTab] = React.useState('resumen');
  const [signed, setSigned] = React.useState(false);
  const [dlg, setDlg] = React.useState(false);
  const [rejectDlg, setRejectDlg] = React.useState(false);
  const [toast, setToast] = React.useState(null);
  const [otp, setOtp] = React.useState('');
  const confirmSign = () => {
    setSigned(true);
    setDlg(false);
    setOtp('');
    setToast({
      kind: 'success',
      title: 'Contrato firmado',
      message: 'Se ha notificado al Emisor y se liberarán los fondos.'
    });
  };
  return /*#__PURE__*/React.createElement("div", {
    style: {
      fontFamily: 'var(--font-sans)'
    }
  }, /*#__PURE__*/React.createElement("button", {
    onClick: onBack,
    style: {
      display: 'inline-flex',
      alignItems: 'center',
      gap: 7,
      border: 'none',
      background: 'transparent',
      cursor: 'pointer',
      color: 'var(--text-secondary)',
      fontFamily: 'var(--font-sans)',
      fontSize: '0.8125rem',
      fontWeight: 600,
      padding: 0,
      marginBottom: 18
    }
  }, /*#__PURE__*/React.createElement("svg", {
    width: "16",
    height: "16",
    viewBox: "0 0 24 24",
    fill: "none",
    stroke: "currentColor",
    strokeWidth: "2.2",
    strokeLinecap: "round",
    strokeLinejoin: "round"
  }, /*#__PURE__*/React.createElement("path", {
    d: "M19 12H5M11 18l-6-6 6-6"
  })), "Volver a operaciones"), /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      justifyContent: 'space-between',
      alignItems: 'flex-start',
      gap: 24,
      flexWrap: 'wrap',
      marginBottom: 22
    }
  }, /*#__PURE__*/React.createElement("div", null, /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      alignItems: 'center',
      gap: 10,
      marginBottom: 8
    }
  }, /*#__PURE__*/React.createElement(CChip, {
    label: c.service,
    color: "var(--service-signpay)",
    icon: /*#__PURE__*/React.createElement(I.Users, {
      size: 11
    })
  }), /*#__PURE__*/React.createElement("span", {
    style: {
      fontSize: '0.72rem',
      color: 'var(--text-disabled)',
      fontFamily: 'var(--font-mono)'
    }
  }, c.id)), /*#__PURE__*/React.createElement("h1", {
    style: {
      fontSize: '1.75rem',
      fontWeight: 800,
      letterSpacing: '-0.03em',
      margin: '0 0 10px',
      color: 'var(--text-primary)'
    }
  }, c.title), /*#__PURE__*/React.createElement(CStatus, {
    status: signed ? 'completed' : 'signed',
    size: "md"
  })), /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      gap: 10,
      alignItems: 'center'
    }
  }, /*#__PURE__*/React.createElement(CTooltip, {
    label: "Descargar PDF firmado"
  }, /*#__PURE__*/React.createElement(CBtn, {
    variant: "outlined",
    startIcon: /*#__PURE__*/React.createElement(I.Download, {
      size: 16
    })
  }, "PDF")), !signed && /*#__PURE__*/React.createElement(CBtn, {
    variant: "outlined",
    color: "error",
    onClick: () => setRejectDlg(true)
  }, "Rechazar"), !signed ? /*#__PURE__*/React.createElement(CBtn, {
    startIcon: /*#__PURE__*/React.createElement(I.PenTool, {
      size: 16
    }),
    onClick: () => setDlg(true)
  }, "Firmar contrato") : /*#__PURE__*/React.createElement(CBtn, {
    color: "success",
    variant: "soft",
    startIcon: /*#__PURE__*/React.createElement(I.CheckCircle, {
      size: 16
    }),
    disabled: true
  }, "Firmado"))), /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'grid',
      gridTemplateColumns: '2fr 1fr',
      gap: 24,
      alignItems: 'start'
    }
  }, /*#__PURE__*/React.createElement("div", null, /*#__PURE__*/React.createElement(CTabs, {
    value: tab,
    onChange: setTab,
    items: [{
      id: 'resumen',
      label: 'Resumen'
    }, {
      id: 'firmas',
      label: 'Firmas',
      badge: signed ? 2 : 1
    }, {
      id: 'pagos',
      label: 'Pagos'
    }, {
      id: 'actividad',
      label: 'Actividad'
    }],
    style: {
      marginBottom: 22
    }
  }), tab === 'resumen' && /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      flexDirection: 'column',
      gap: 18
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      gap: 16
    }
  }, /*#__PURE__*/React.createElement(PartyCard, {
    role: "Emisor",
    party: c.emisor,
    signed: true
  }), /*#__PURE__*/React.createElement(PartyCard, {
    role: "Receptor",
    party: c.receptor,
    signed: signed
  })), /*#__PURE__*/React.createElement(CCard, {
    padding: "lg"
  }, /*#__PURE__*/React.createElement("h3", {
    style: {
      fontSize: '0.95rem',
      fontWeight: 800,
      letterSpacing: '-0.01em',
      margin: '0 0 16px',
      color: 'var(--text-primary)'
    }
  }, "T\xE9rminos del contrato"), /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      flexDirection: 'column',
      gap: 12
    }
  }, /*#__PURE__*/React.createElement(Row, {
    label: "Concepto",
    value: c.concept
  }), /*#__PURE__*/React.createElement(Row, {
    label: "Importe",
    value: c.amount.toLocaleString('es-ES') + '€'
  }), /*#__PURE__*/React.createElement(Row, {
    label: "IBAN destino",
    value: c.iban,
    mono: true
  }), /*#__PURE__*/React.createElement(Row, {
    label: "Tipo de operaci\xF3n",
    value: "Firma + Custodia (escrow)"
  }), /*#__PURE__*/React.createElement(Row, {
    label: "Validez legal",
    value: "eIDAS cualificada"
  }))), /*#__PURE__*/React.createElement(CCard, {
    padding: "lg",
    style: {
      display: 'flex',
      alignItems: 'center',
      gap: 14,
      background: 'var(--neutral-50)'
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      width: 44,
      height: 44,
      borderRadius: 'var(--radius-sm)',
      background: '#fff',
      border: '1px solid var(--border-default)',
      display: 'grid',
      placeItems: 'center',
      color: 'var(--color-error)',
      flexShrink: 0
    }
  }, /*#__PURE__*/React.createElement(I.FileText, {
    size: 20
  })), /*#__PURE__*/React.createElement("div", {
    style: {
      flex: 1
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      fontSize: '0.85rem',
      fontWeight: 700,
      color: 'var(--text-primary)'
    }
  }, "contrato-compraventa-VC0192.pdf"), /*#__PURE__*/React.createElement("div", {
    style: {
      fontSize: '0.72rem',
      color: 'var(--text-secondary)'
    }
  }, "4 p\xE1ginas \xB7 318 KB \xB7 Sellado con marca de tiempo")), /*#__PURE__*/React.createElement(CBtn, {
    variant: "soft",
    size: "sm",
    startIcon: /*#__PURE__*/React.createElement(I.Eye, {
      size: 15
    })
  }, "Ver"))), tab !== 'resumen' && /*#__PURE__*/React.createElement(CCard, {
    padding: "lg",
    style: {
      textAlign: 'center',
      padding: '48px 24px'
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      width: 44,
      height: 44,
      borderRadius: '50%',
      background: 'var(--neutral-100)',
      display: 'grid',
      placeItems: 'center',
      margin: '0 auto 14px',
      color: 'var(--text-disabled)'
    }
  }, /*#__PURE__*/React.createElement(I.Clock, {
    size: 22
  })), /*#__PURE__*/React.createElement("p", {
    style: {
      fontSize: '0.875rem',
      color: 'var(--text-secondary)',
      margin: 0
    }
  }, "Secci\xF3n \xAB", tab, "\xBB \u2014 vista de detalle disponible en el producto."))), /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      flexDirection: 'column',
      gap: 20
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      position: 'relative',
      overflow: 'hidden',
      borderRadius: 'var(--radius-lg)',
      padding: 22,
      color: '#fff',
      background: 'linear-gradient(135deg, #0A1128 0%, #0F1B3D 60%, var(--color-primary-dark) 100%)'
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      position: 'absolute',
      inset: 0,
      backgroundImage: 'radial-gradient(circle, rgba(255,255,255,0.05) 1px, transparent 1px)',
      backgroundSize: '24px 24px'
    }
  }), /*#__PURE__*/React.createElement("div", {
    style: {
      position: 'relative'
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      alignItems: 'center',
      gap: 8,
      marginBottom: 12
    }
  }, /*#__PURE__*/React.createElement(I.Landmark, {
    size: 16,
    color: "#60A5FA"
  }), /*#__PURE__*/React.createElement("span", {
    style: {
      fontSize: '0.62rem',
      fontWeight: 800,
      letterSpacing: '0.08em',
      color: 'rgba(255,255,255,0.6)'
    }
  }, "FONDOS EN CUSTODIA")), /*#__PURE__*/React.createElement("div", {
    style: {
      fontSize: '2rem',
      fontWeight: 900,
      letterSpacing: '-0.03em',
      fontVariantNumeric: 'tabular-nums'
    }
  }, c.amount.toLocaleString('es-ES'), "\u20AC"), /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'inline-flex',
      alignItems: 'center',
      gap: 7,
      marginTop: 12,
      padding: '5px 11px',
      borderRadius: 'var(--radius-pill)',
      background: 'rgba(16,185,129,0.14)',
      border: '1px solid rgba(16,185,129,0.25)'
    }
  }, /*#__PURE__*/React.createElement("span", {
    style: {
      width: 7,
      height: 7,
      borderRadius: '50%',
      background: 'var(--accent-live)'
    }
  }), /*#__PURE__*/React.createElement("span", {
    style: {
      fontSize: '0.68rem',
      fontWeight: 700,
      color: '#34D399'
    }
  }, signed ? 'Liberándose al Emisor' : 'Retenido de forma segura')), /*#__PURE__*/React.createElement("p", {
    style: {
      fontSize: '0.72rem',
      lineHeight: 1.5,
      color: 'rgba(255,255,255,0.5)',
      margin: '14px 0 0'
    }
  }, "El importe se libera autom\xE1ticamente al Emisor cuando el Receptor firma."))), /*#__PURE__*/React.createElement(CCard, {
    padding: "lg"
  }, /*#__PURE__*/React.createElement("h3", {
    style: {
      fontSize: '0.95rem',
      fontWeight: 800,
      letterSpacing: '-0.01em',
      margin: '0 0 18px',
      color: 'var(--text-primary)'
    }
  }, "Progreso"), /*#__PURE__*/React.createElement(Timeline, {
    signed: signed
  })))), /*#__PURE__*/React.createElement(CDialog, {
    open: dlg,
    onClose: () => setDlg(false),
    icon: /*#__PURE__*/React.createElement(I.PenTool, {
      size: 24
    }),
    title: "Firma el contrato",
    description: "Hemos enviado un c\xF3digo de verificaci\xF3n a tu email. Introd\xFAcelo para firmar con validez legal eIDAS.",
    footer: /*#__PURE__*/React.createElement(React.Fragment, null, /*#__PURE__*/React.createElement(CBtn, {
      variant: "outlined",
      onClick: () => setDlg(false)
    }, "Cancelar"), /*#__PURE__*/React.createElement(CBtn, {
      onClick: confirmSign,
      disabled: otp.length < 4,
      startIcon: /*#__PURE__*/React.createElement(I.ShieldCheck, {
        size: 16
      })
    }, "Verificar y firmar"))
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      marginTop: 18
    }
  }, /*#__PURE__*/React.createElement("label", {
    style: {
      fontSize: 'var(--type-label-size)',
      fontWeight: 600,
      letterSpacing: 'var(--type-label-ls)',
      color: 'var(--text-secondary)',
      textTransform: 'uppercase'
    }
  }, "C\xF3digo de verificaci\xF3n"), /*#__PURE__*/React.createElement("input", {
    value: otp,
    onChange: e => setOtp(e.target.value.replace(/\D/g, '').slice(0, 6)),
    placeholder: "\u2022\u2022\u2022\u2022\u2022\u2022",
    inputMode: "numeric",
    style: {
      display: 'block',
      width: '100%',
      boxSizing: 'border-box',
      marginTop: 8,
      padding: '12px 16px',
      borderRadius: 10,
      border: '2px solid var(--border-default)',
      outline: 'none',
      fontFamily: 'var(--font-mono)',
      fontSize: '1.4rem',
      fontWeight: 700,
      letterSpacing: '0.4em',
      textAlign: 'center',
      color: 'var(--text-primary)'
    }
  }), /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      alignItems: 'center',
      gap: 7,
      marginTop: 12,
      fontSize: '0.72rem',
      color: 'var(--text-secondary)'
    }
  }, /*#__PURE__*/React.createElement(I.Lock, {
    size: 13
  }), "Firma cifrada y sellada con marca de tiempo."))), /*#__PURE__*/React.createElement(CDialog, {
    open: rejectDlg,
    onClose: () => setRejectDlg(false),
    tone: "error",
    icon: /*#__PURE__*/React.createElement(I.Clock, {
      size: 24
    }),
    title: "\xBFRechazar contrato?",
    description: "Esta acci\xF3n no se puede deshacer. Se notificar\xE1 al Emisor y los fondos en custodia ser\xE1n devueltos.",
    footer: /*#__PURE__*/React.createElement(React.Fragment, null, /*#__PURE__*/React.createElement(CBtn, {
      variant: "outlined",
      onClick: () => setRejectDlg(false)
    }, "Cancelar"), /*#__PURE__*/React.createElement(CBtn, {
      color: "error",
      onClick: () => {
        setRejectDlg(false);
        setToast({
          kind: 'error',
          title: 'Contrato rechazado',
          message: 'Se ha notificado al Emisor.'
        });
      }
    }, "Rechazar contrato"))
  }), toast && /*#__PURE__*/React.createElement("div", {
    style: {
      position: 'fixed',
      bottom: 28,
      right: 28,
      zIndex: 1100
    },
    className: "toast-pop"
  }, /*#__PURE__*/React.createElement(CToast, {
    kind: toast.kind,
    title: toast.title,
    message: toast.message,
    onClose: () => setToast(null)
  })));
}
window.ContractScreen = ContractScreen;
})(); } catch (e) { __ds_ns.__errors.push({ path: "ui_kits/banca/ContractScreen.jsx", error: String((e && e.message) || e) }); }

// ui_kits/banca/DashboardScreen.jsx
try { (() => {
/* Banca Dashboard — navy hero + role switcher, KPI ribbon, activity table, service split. */
const {
  KpiCard: VKpi,
  StatusBadge: VStatus,
  Amount: VAmount,
  Card: VCard,
  Chip: VChip,
  Button: VBtn
} = window.VictoryNexusDesignSystem_51806e;
const SELLER_METRICS = [{
  id: 'total',
  label: 'Contratos Totales',
  value: 128,
  icon: 'FileText',
  color: 'var(--color-primary)',
  trend: 12,
  hero: true
}, {
  id: 'completed',
  label: 'Completados',
  value: 92,
  icon: 'CheckCircle',
  color: 'var(--color-success)'
}, {
  id: 'processing',
  label: 'En Trámite',
  value: 24,
  icon: 'Clock',
  color: 'var(--color-warning)'
}, {
  id: 'pending',
  label: 'Firma Pendiente',
  value: 12,
  icon: 'PenTool',
  color: 'var(--color-info)'
}];
const BUYER_METRICS = [{
  id: 'total',
  label: 'Contratos Recibidos',
  value: 36,
  icon: 'FileText',
  color: 'var(--color-primary)',
  trend: 8,
  hero: true
}, {
  id: 'completed',
  label: 'Firmados',
  value: 28,
  icon: 'CheckCircle',
  color: 'var(--color-success)'
}, {
  id: 'processing',
  label: 'Pendientes',
  value: 6,
  icon: 'Clock',
  color: 'var(--color-warning)'
}, {
  id: 'pending',
  label: 'Por firmar',
  value: 2,
  icon: 'PenTool',
  color: 'var(--color-info)'
}];
const ACTIVITY = {
  signpay: {
    label: 'Sign&Pay',
    color: 'var(--service-signpay)',
    Icon: 'Users',
    rows: [{
      id: '#a8f3-0192',
      title: 'Compraventa maquinaria industrial',
      party: 'Inmobiliaria Sol SL',
      status: 'completed',
      amount: 250000,
      date: '12/6/2026 14:20'
    }, {
      id: '#b2c1-7741',
      title: 'Contrato distribución 2026',
      party: 'Logística Atlas SA',
      status: 'pending_signature',
      amount: 48500,
      date: '11/6/2026 09:05'
    }, {
      id: '#d9e4-3310',
      title: 'Acuerdo de servicios cloud',
      party: 'Nubarium Tech',
      status: 'in_progress',
      amount: 12000,
      date: '10/6/2026 17:42'
    }]
  },
  sign: {
    label: 'Sign',
    color: 'var(--service-sign)',
    Icon: 'PenTool',
    rows: [{
      id: '#f1a7-5582',
      title: 'NDA proveedor estratégico',
      party: 'Mercia Partners',
      status: 'completed',
      date: '09/6/2026 11:30'
    }, {
      id: '#c4b8-9920',
      title: 'Adenda contrato laboral',
      party: 'RR.HH. Internas',
      status: 'pending',
      date: '08/6/2026 16:15'
    }]
  }
};
function ServiceDistribution() {
  const I = window.Icons;
  const services = [{
    label: 'Sign&Pay',
    color: 'var(--service-signpay)',
    pct: 58,
    n: 74
  }, {
    label: 'Sign',
    color: 'var(--service-sign)',
    pct: 27,
    n: 35
  }, {
    label: 'Inmobiliaria',
    color: 'var(--service-re)',
    pct: 11,
    n: 14
  }, {
    label: 'QR Nexus',
    color: 'var(--service-qr)',
    pct: 4,
    n: 5
  }];
  return /*#__PURE__*/React.createElement(VCard, {
    style: {
      height: '100%',
      boxSizing: 'border-box'
    }
  }, /*#__PURE__*/React.createElement("h3", {
    style: {
      fontSize: '1rem',
      fontWeight: 800,
      letterSpacing: '-0.02em',
      margin: '0 0 4px',
      color: 'var(--text-primary)'
    }
  }, "Distribuci\xF3n por servicio"), /*#__PURE__*/React.createElement("p", {
    style: {
      fontSize: '0.75rem',
      color: 'var(--text-secondary)',
      margin: '0 0 20px'
    }
  }, "\xDAltimos 30 d\xEDas"), /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      flexDirection: 'column',
      gap: 18
    }
  }, services.map(s => /*#__PURE__*/React.createElement("div", {
    key: s.label
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      justifyContent: 'space-between',
      alignItems: 'baseline',
      marginBottom: 6
    }
  }, /*#__PURE__*/React.createElement("span", {
    style: {
      display: 'inline-flex',
      alignItems: 'center',
      gap: 7,
      fontSize: '0.8125rem',
      fontWeight: 600,
      color: 'var(--text-primary)'
    }
  }, /*#__PURE__*/React.createElement("span", {
    style: {
      width: 8,
      height: 8,
      borderRadius: 3,
      background: s.color
    }
  }), s.label), /*#__PURE__*/React.createElement("span", {
    style: {
      fontSize: '0.75rem',
      color: 'var(--text-secondary)',
      fontVariantNumeric: 'tabular-nums'
    }
  }, s.n, " \xB7 ", s.pct, "%")), /*#__PURE__*/React.createElement("div", {
    style: {
      height: 6,
      borderRadius: 4,
      background: 'var(--neutral-100)',
      overflow: 'hidden'
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      height: '100%',
      width: s.pct + '%',
      borderRadius: 4,
      background: s.color
    }
  }))))));
}
function ActivityTable({
  role,
  onOpen
}) {
  const I = window.Icons;
  const ActionBtn = ({
    Icon,
    onClick
  }) => {
    const [h, setH] = React.useState(false);
    return /*#__PURE__*/React.createElement("span", {
      onClick: onClick,
      onMouseEnter: () => setH(true),
      onMouseLeave: () => setH(false),
      style: {
        padding: 6,
        borderRadius: 8,
        display: 'flex',
        cursor: 'pointer',
        color: h ? 'var(--color-primary)' : 'var(--text-secondary)',
        background: h ? 'rgba(37,99,235,0.08)' : 'rgba(15,23,42,0.04)',
        transition: 'all .15s'
      }
    }, /*#__PURE__*/React.createElement(Icon, {
      size: 15
    }));
  };
  return /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      flexDirection: 'column',
      gap: 28
    }
  }, Object.values(ACTIVITY).map(grp => {
    const showAmount = grp.label !== 'Sign';
    const GIcon = I[grp.Icon];
    return /*#__PURE__*/React.createElement("div", {
      key: grp.label
    }, /*#__PURE__*/React.createElement("span", {
      style: {
        display: 'inline-flex',
        alignItems: 'center',
        gap: 6,
        padding: '4px 10px',
        borderRadius: 8,
        marginBottom: 14,
        background: `color-mix(in srgb, ${grp.color} 8%, transparent)`,
        border: `1px solid color-mix(in srgb, ${grp.color} 15%, transparent)`
      }
    }, /*#__PURE__*/React.createElement(GIcon, {
      size: 11,
      color: grp.color
    }), /*#__PURE__*/React.createElement("span", {
      style: {
        fontSize: '0.65rem',
        fontWeight: 800,
        color: grp.color
      }
    }, grp.label)), /*#__PURE__*/React.createElement("table", {
      style: {
        width: '100%',
        borderCollapse: 'collapse'
      }
    }, /*#__PURE__*/React.createElement("thead", null, /*#__PURE__*/React.createElement("tr", {
      style: {
        textAlign: 'left'
      }
    }, ['Documento / Referencia', 'Contraparte', 'Estado', ...(showAmount ? ['Cuantía'] : []), 'Fecha', ''].map((h, i) => /*#__PURE__*/React.createElement("th", {
      key: i,
      style: {
        padding: '0 0 12px',
        fontSize: '0.6rem',
        fontWeight: 900,
        color: 'var(--text-disabled)',
        textTransform: 'uppercase',
        letterSpacing: '0.08em',
        borderBottom: '2px solid var(--neutral-100)',
        textAlign: i >= 3 ? 'right' : 'left'
      }
    }, h)))), /*#__PURE__*/React.createElement("tbody", null, grp.rows.map(r => /*#__PURE__*/React.createElement("tr", {
      key: r.id,
      className: "act-row",
      onClick: () => onOpen && onOpen(r.id),
      style: {
        cursor: onOpen ? 'pointer' : 'default'
      }
    }, /*#__PURE__*/React.createElement("td", {
      style: {
        padding: '14px 0',
        borderBottom: '1px solid var(--neutral-50)'
      }
    }, /*#__PURE__*/React.createElement("div", {
      style: {
        fontSize: '0.8125rem',
        fontWeight: 700,
        color: 'var(--text-primary)',
        marginBottom: 2
      }
    }, r.title), /*#__PURE__*/React.createElement("div", {
      style: {
        fontSize: '0.7rem',
        color: 'var(--text-disabled)',
        fontFamily: 'var(--font-mono)'
      }
    }, r.id)), /*#__PURE__*/React.createElement("td", {
      style: {
        padding: '14px 0',
        borderBottom: '1px solid var(--neutral-50)',
        fontSize: '0.8125rem',
        color: 'var(--text-secondary)',
        fontWeight: 600
      }
    }, r.party), /*#__PURE__*/React.createElement("td", {
      style: {
        padding: '14px 0',
        borderBottom: '1px solid var(--neutral-50)'
      }
    }, /*#__PURE__*/React.createElement(VStatus, {
      status: r.status
    })), showAmount && /*#__PURE__*/React.createElement("td", {
      style: {
        padding: '14px 0',
        borderBottom: '1px solid var(--neutral-50)',
        textAlign: 'right'
      }
    }, r.amount ? /*#__PURE__*/React.createElement(VAmount, {
      value: r.amount,
      size: "sm"
    }) : /*#__PURE__*/React.createElement("span", {
      style: {
        color: 'var(--text-disabled)'
      }
    }, "\u2014")), /*#__PURE__*/React.createElement("td", {
      style: {
        padding: '14px 0',
        borderBottom: '1px solid var(--neutral-50)',
        textAlign: 'right',
        fontSize: '0.7rem',
        color: 'var(--text-disabled)',
        whiteSpace: 'nowrap'
      }
    }, r.date), /*#__PURE__*/React.createElement("td", {
      style: {
        padding: '14px 0',
        borderBottom: '1px solid var(--neutral-50)',
        textAlign: 'right'
      }
    }, /*#__PURE__*/React.createElement("div", {
      style: {
        display: 'flex',
        gap: 8,
        justifyContent: 'flex-end'
      }
    }, /*#__PURE__*/React.createElement(ActionBtn, {
      Icon: I.Eye,
      onClick: e => {
        e.stopPropagation();
        onOpen && onOpen(r.id);
      }
    }), /*#__PURE__*/React.createElement(ActionBtn, {
      Icon: I.Download,
      onClick: e => e.stopPropagation()
    }))))))));
  }));
}
function DashboardScreen({
  onOpen
}) {
  const I = window.Icons;
  const [role, setRole] = React.useState('seller');
  const metrics = role === 'seller' ? SELLER_METRICS : BUYER_METRICS;
  return /*#__PURE__*/React.createElement("div", {
    style: {
      fontFamily: 'var(--font-sans)'
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      position: 'relative',
      overflow: 'hidden',
      borderRadius: 'var(--radius-lg)',
      padding: '28px 40px',
      marginBottom: 24,
      color: '#fff',
      background: 'linear-gradient(135deg, #0A1128 0%, #0F1B3D 50%, var(--color-primary-dark) 100%)'
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      position: 'absolute',
      inset: 0,
      backgroundImage: 'radial-gradient(circle, rgba(255,255,255,0.04) 1px, transparent 1px)',
      backgroundSize: '28px 28px'
    }
  }), /*#__PURE__*/React.createElement("div", {
    style: {
      position: 'absolute',
      top: '-50%',
      right: '-15%',
      width: '55%',
      height: '200%',
      background: 'radial-gradient(ellipse, rgba(37,99,235,0.12) 0%, transparent 65%)'
    }
  }), /*#__PURE__*/React.createElement("div", {
    style: {
      position: 'relative',
      zIndex: 1,
      display: 'flex',
      justifyContent: 'space-between',
      alignItems: 'flex-start',
      flexWrap: 'wrap',
      gap: 16
    }
  }, /*#__PURE__*/React.createElement("div", null, /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      alignItems: 'center',
      gap: 6,
      marginBottom: 12,
      opacity: 0.5
    }
  }, /*#__PURE__*/React.createElement("span", {
    style: {
      fontSize: '0.6rem',
      fontWeight: 700,
      letterSpacing: '0.12em'
    }
  }, "BANCA EMPRESAS"), /*#__PURE__*/React.createElement(I.ChevronRight, {
    size: 10
  }), /*#__PURE__*/React.createElement("span", {
    style: {
      fontSize: '0.6rem',
      fontWeight: 700,
      letterSpacing: '0.12em'
    }
  }, "OPERACIONES DIGITALES")), /*#__PURE__*/React.createElement("h1", {
    style: {
      fontSize: '2.5rem',
      fontWeight: 900,
      letterSpacing: '-0.04em',
      lineHeight: 1.05,
      margin: '0 0 14px'
    }
  }, "Resumen operativo"), /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      alignItems: 'center',
      gap: 20,
      flexWrap: 'wrap'
    }
  }, /*#__PURE__*/React.createElement("span", {
    style: {
      display: 'flex',
      alignItems: 'center',
      gap: 8
    }
  }, /*#__PURE__*/React.createElement("span", {
    style: {
      width: 9,
      height: 9,
      borderRadius: '50%',
      background: 'var(--accent-live)',
      boxShadow: '0 0 8px var(--accent-live)'
    }
  }), /*#__PURE__*/React.createElement("span", {
    style: {
      fontSize: '0.65rem',
      fontWeight: 700,
      color: 'rgba(255,255,255,0.55)',
      letterSpacing: '0.06em'
    }
  }, "SISTEMA CUALIFICADO ACTIVO")), /*#__PURE__*/React.createElement("span", {
    style: {
      display: 'inline-flex',
      alignItems: 'center',
      gap: 6,
      padding: '4px 10px',
      borderRadius: 'var(--radius-pill)',
      background: 'rgba(16,185,129,0.12)',
      border: '1px solid rgba(16,185,129,0.2)',
      color: '#34D399',
      fontSize: '0.6rem',
      fontWeight: 700
    }
  }, /*#__PURE__*/React.createElement(I.ShieldCheck, {
    size: 12
  }), "SEGURO"))), /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      padding: 4,
      gap: 2,
      background: 'rgba(255,255,255,0.08)',
      borderRadius: 12,
      border: '1px solid rgba(255,255,255,0.12)'
    }
  }, [{
    r: 'seller',
    label: 'Emisor',
    Icon: I.Store
  }, {
    r: 'buyer',
    label: 'Receptor',
    Icon: I.ShoppingBag
  }].map(({
    r,
    label,
    Icon
  }) => /*#__PURE__*/React.createElement("button", {
    key: r,
    onClick: () => setRole(r),
    style: {
      display: 'flex',
      alignItems: 'center',
      gap: 7,
      padding: '9px 16px',
      borderRadius: 8,
      border: 'none',
      cursor: 'pointer',
      fontFamily: 'var(--font-sans)',
      fontSize: '0.78rem',
      fontWeight: 700,
      background: role === r ? 'rgba(255,255,255,0.92)' : 'transparent',
      color: role === r ? '#0A1128' : 'rgba(255,255,255,0.55)',
      boxShadow: role === r ? '0 2px 8px rgba(0,0,0,0.2)' : 'none',
      transition: 'all .18s ease'
    }
  }, /*#__PURE__*/React.createElement(Icon, {
    size: 13
  }), label))))), /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'grid',
      gridTemplateColumns: '2fr 1fr 1fr 1fr',
      gap: 16,
      marginBottom: 24
    }
  }, metrics.map(m => /*#__PURE__*/React.createElement(VKpi, {
    key: m.id,
    label: m.label,
    value: m.value,
    icon: React.createElement(I[m.icon], {
      size: m.hero ? 18 : 16
    }),
    color: m.color,
    trend: m.trend
  }))), /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'grid',
      gridTemplateColumns: '2fr 1fr',
      gap: 24,
      alignItems: 'start'
    }
  }, /*#__PURE__*/React.createElement(VCard, {
    padding: "lg"
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      justifyContent: 'space-between',
      alignItems: 'center',
      marginBottom: 24
    }
  }, /*#__PURE__*/React.createElement("h2", {
    style: {
      fontSize: '1rem',
      fontWeight: 900,
      letterSpacing: '-0.02em',
      margin: 0,
      color: 'var(--text-primary)'
    }
  }, role === 'buyer' ? 'Contratos recibidos' : 'Últimas operaciones'), /*#__PURE__*/React.createElement(VBtn, {
    variant: "text",
    size: "sm"
  }, "Ver todas \u2192")), /*#__PURE__*/React.createElement(ActivityTable, {
    role: role,
    onOpen: onOpen
  })), /*#__PURE__*/React.createElement(ServiceDistribution, null)));
}
window.DashboardScreen = DashboardScreen;
})(); } catch (e) { __ds_ns.__errors.push({ path: "ui_kits/banca/DashboardScreen.jsx", error: String((e && e.message) || e) }); }

// ui_kits/banca/LoginScreen.jsx
try { (() => {
/* Banca Login — split: navy brand panel (left) + login card (right). */
const {
  Button: VButton,
  Input: VInput
} = window.VictoryNexusDesignSystem_51806e;
function LoginScreen({
  onLogin
}) {
  const I = window.Icons;
  const [email, setEmail] = React.useState('laura@empresa.es');
  const [pw, setPw] = React.useState('demo1234');
  const trust = [{
    Icon: I.ShieldCheck,
    t: 'Cifrado 256-bit'
  }, {
    Icon: I.Fingerprint,
    t: 'Auth 2FA'
  }, {
    Icon: I.Scale,
    t: 'Compliance'
  }];
  return /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      minHeight: '100%',
      fontFamily: 'var(--font-sans)'
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      flex: '0 0 50%',
      position: 'relative',
      overflow: 'hidden',
      display: 'flex',
      flexDirection: 'column',
      alignItems: 'center',
      justifyContent: 'center',
      background: 'linear-gradient(160deg, #0A1128 0%, #0F1B3D 25%, #1E3A8A 55%, #2563EB 100%)'
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      position: 'absolute',
      inset: 0,
      backgroundImage: 'radial-gradient(circle, rgba(255,255,255,0.06) 1px, transparent 1px)',
      backgroundSize: '32px 32px'
    }
  }), /*#__PURE__*/React.createElement("div", {
    style: {
      position: 'relative',
      zIndex: 1,
      textAlign: 'center',
      padding: '0 32px',
      maxWidth: 420
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      gap: 14,
      marginBottom: 24
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      width: 44,
      height: 44,
      borderRadius: 'var(--radius-lg)',
      background: 'rgba(255,255,255,0.12)',
      border: '1px solid rgba(255,255,255,0.15)',
      backdropFilter: 'blur(8px)',
      display: 'grid',
      placeItems: 'center',
      color: '#fff'
    }
  }, /*#__PURE__*/React.createElement(I.Shield, {
    size: 24
  })), /*#__PURE__*/React.createElement("span", {
    style: {
      fontSize: '1.75rem',
      fontWeight: 800,
      color: '#fff',
      letterSpacing: '-0.02em'
    }
  }, "Victory Nexus")), /*#__PURE__*/React.createElement("h2", {
    style: {
      color: 'rgba(255,255,255,0.85)',
      fontWeight: 600,
      fontSize: '1.25rem',
      margin: '0 0 8px'
    }
  }, "Plataforma financiera segura"), /*#__PURE__*/React.createElement("p", {
    style: {
      color: 'rgba(255,255,255,0.5)',
      fontSize: '0.875rem',
      lineHeight: 1.6,
      margin: 0
    }
  }, "Gestiona contratos, pagos y operaciones financieras con la m\xE1xima seguridad."), /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      gap: 24,
      justifyContent: 'center',
      marginTop: 40
    }
  }, trust.map(x => /*#__PURE__*/React.createElement("div", {
    key: x.t,
    style: {
      display: 'flex',
      alignItems: 'center',
      gap: 7,
      color: 'rgba(255,255,255,0.45)',
      fontSize: '0.7rem',
      fontWeight: 500
    }
  }, /*#__PURE__*/React.createElement(x.Icon, {
    size: 15
  }), x.t))))), /*#__PURE__*/React.createElement("div", {
    style: {
      flex: 1,
      display: 'flex',
      flexDirection: 'column',
      alignItems: 'center',
      justifyContent: 'center',
      background: 'var(--surface-page)',
      padding: 40,
      position: 'relative'
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      width: '100%',
      maxWidth: 420,
      background: '#fff',
      borderRadius: 'var(--radius-xl)',
      border: '1px solid var(--border-default)',
      position: 'relative',
      overflow: 'hidden',
      boxShadow: '0 1px 3px rgba(15,23,42,0.04), 0 12px 32px rgba(15,23,42,0.08)',
      padding: 40
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      position: 'absolute',
      top: 0,
      left: 0,
      right: 0,
      height: 2,
      background: 'linear-gradient(90deg, var(--color-primary), rgba(37,99,235,0.3))'
    }
  }), /*#__PURE__*/React.createElement("div", {
    style: {
      textAlign: 'center',
      marginBottom: 32
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      width: 52,
      height: 52,
      borderRadius: 14,
      margin: '0 auto 20px',
      background: 'linear-gradient(135deg, var(--color-primary), var(--color-primary-dark))',
      display: 'grid',
      placeItems: 'center',
      color: '#fff',
      boxShadow: '0 6px 20px rgba(37,99,235,0.3)'
    }
  }, /*#__PURE__*/React.createElement(I.Lock, {
    size: 24
  })), /*#__PURE__*/React.createElement("h1", {
    style: {
      fontSize: '1.5rem',
      fontWeight: 800,
      letterSpacing: '-0.02em',
      margin: '0 0 4px',
      color: 'var(--text-primary)'
    }
  }, "Iniciar sesi\xF3n"), /*#__PURE__*/React.createElement("p", {
    style: {
      fontSize: '0.8125rem',
      color: 'var(--neutral-500)',
      margin: 0
    }
  }, "Accede a tu plataforma financiera")), /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      flexDirection: 'column',
      gap: 20
    }
  }, /*#__PURE__*/React.createElement(VInput, {
    label: "Email",
    type: "email",
    value: email,
    startIcon: /*#__PURE__*/React.createElement(I.Mail, {
      size: 18
    }),
    onChange: e => setEmail(e.target.value)
  }), /*#__PURE__*/React.createElement(VInput, {
    label: "Contrase\xF1a",
    type: "password",
    value: pw,
    startIcon: /*#__PURE__*/React.createElement(I.Lock, {
      size: 18
    }),
    onChange: e => setPw(e.target.value)
  }), /*#__PURE__*/React.createElement(VButton, {
    fullWidth: true,
    onClick: onLogin,
    endIcon: /*#__PURE__*/React.createElement(I.ArrowRight, {
      size: 18
    }),
    style: {
      marginTop: 4
    }
  }, "Iniciar sesi\xF3n")), /*#__PURE__*/React.createElement("p", {
    style: {
      textAlign: 'center',
      marginTop: 24,
      fontSize: '0.8125rem',
      color: 'var(--neutral-500)'
    }
  }, "\xBFNo tienes cuenta? ", /*#__PURE__*/React.createElement("a", {
    href: "#",
    onClick: e => e.preventDefault(),
    style: {
      color: 'var(--color-primary)',
      fontWeight: 600,
      textDecoration: 'none'
    }
  }, "Reg\xEDstrate"))), /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      gap: 24,
      marginTop: 28
    }
  }, [{
    Icon: I.ShieldCheck,
    t: 'Cifrado end-to-end'
  }, {
    Icon: I.Fingerprint,
    t: 'Conexión segura'
  }].map(x => /*#__PURE__*/React.createElement("div", {
    key: x.t,
    style: {
      display: 'flex',
      alignItems: 'center',
      gap: 7,
      color: 'var(--neutral-400)',
      fontSize: '0.7rem',
      fontWeight: 500
    }
  }, /*#__PURE__*/React.createElement(x.Icon, {
    size: 13
  }), x.t)))));
}
window.LoginScreen = LoginScreen;
})(); } catch (e) { __ds_ns.__errors.push({ path: "ui_kits/banca/LoginScreen.jsx", error: String((e && e.message) || e) }); }

// ui_kits/banca/SettingsScreen.jsx
try { (() => {
/* Banca Settings — profile card + preference toggles, composed from DS primitives. */
const {
  Card: SCard,
  Input: SInput,
  Select: SSelect,
  Button: SBtn,
  Avatar: SAvatar,
  Checkbox: SCheck
} = window.VictoryNexusDesignSystem_51806e;
function SettingsScreen() {
  const I = window.Icons;
  return /*#__PURE__*/React.createElement("div", {
    style: {
      fontFamily: 'var(--font-sans)',
      maxWidth: 880
    }
  }, /*#__PURE__*/React.createElement("h1", {
    style: {
      fontSize: '1.5rem',
      fontWeight: 800,
      letterSpacing: '-0.02em',
      margin: '0 0 6px',
      color: 'var(--text-primary)'
    }
  }, "Configuraci\xF3n"), /*#__PURE__*/React.createElement("p", {
    style: {
      fontSize: '0.875rem',
      color: 'var(--text-secondary)',
      margin: '0 0 28px'
    }
  }, "Gestiona tu perfil, tu empresa y tus preferencias de notificaci\xF3n."), /*#__PURE__*/React.createElement(SCard, {
    padding: "lg",
    style: {
      marginBottom: 20
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      alignItems: 'center',
      gap: 16,
      marginBottom: 24
    }
  }, /*#__PURE__*/React.createElement(SAvatar, {
    name: "Laura Hern\xE1ndez",
    size: 56
  }), /*#__PURE__*/React.createElement("div", null, /*#__PURE__*/React.createElement("div", {
    style: {
      fontSize: '1.125rem',
      fontWeight: 700,
      color: 'var(--text-primary)'
    }
  }, "Laura Hern\xE1ndez"), /*#__PURE__*/React.createElement("div", {
    style: {
      fontSize: '0.8125rem',
      color: 'var(--text-secondary)'
    }
  }, "Administradora \xB7 Construcciones Mediterr\xE1neo SL"))), /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'grid',
      gridTemplateColumns: '1fr 1fr',
      gap: 18
    }
  }, /*#__PURE__*/React.createElement(SInput, {
    label: "Nombre",
    value: "Laura Hern\xE1ndez"
  }), /*#__PURE__*/React.createElement(SInput, {
    label: "Email",
    type: "email",
    value: "laura@empresa.es",
    startIcon: /*#__PURE__*/React.createElement(I.Mail, {
      size: 18
    })
  }), /*#__PURE__*/React.createElement(SInput, {
    label: "NIF / CIF empresa",
    value: "B-12345678"
  }), /*#__PURE__*/React.createElement(SSelect, {
    label: "Idioma",
    value: "es",
    options: [{
      value: 'es',
      label: 'Español'
    }, {
      value: 'en',
      label: 'English'
    }, {
      value: 'pt',
      label: 'Português'
    }]
  }))), /*#__PURE__*/React.createElement(SCard, {
    padding: "lg",
    style: {
      marginBottom: 20
    }
  }, /*#__PURE__*/React.createElement("h3", {
    style: {
      fontSize: '1rem',
      fontWeight: 700,
      margin: '0 0 4px',
      color: 'var(--text-primary)'
    }
  }, "Notificaciones"), /*#__PURE__*/React.createElement("p", {
    style: {
      fontSize: '0.8125rem',
      color: 'var(--text-secondary)',
      margin: '0 0 18px'
    }
  }, "Elige cu\xE1ndo quieres que te avisemos."), /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      flexDirection: 'column',
      gap: 14
    }
  }, /*#__PURE__*/React.createElement(SCheck, {
    label: "Contrato firmado por la contraparte",
    checked: true
  }), /*#__PURE__*/React.createElement(SCheck, {
    label: "Pago confirmado en custodia",
    checked: true
  }), /*#__PURE__*/React.createElement(SCheck, {
    label: "Resumen semanal de operaciones",
    checked: false
  }))), /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      gap: 12,
      justifyContent: 'flex-end'
    }
  }, /*#__PURE__*/React.createElement(SBtn, {
    variant: "outlined"
  }, "Cancelar"), /*#__PURE__*/React.createElement(SBtn, {
    variant: "contained"
  }, "Guardar cambios")));
}
window.SettingsScreen = SettingsScreen;
})(); } catch (e) { __ds_ns.__errors.push({ path: "ui_kits/banca/SettingsScreen.jsx", error: String((e && e.message) || e) }); }

// ui_kits/banca/icons.jsx
try { (() => {
/* Lucide-style line icons as React components (matches lucide-react usage in the app). */
const _ic = paths => ({
  size = 20,
  color = 'currentColor',
  strokeWidth = 2,
  style,
  ...rest
}) => React.createElement('svg', {
  width: size,
  height: size,
  viewBox: '0 0 24 24',
  fill: 'none',
  stroke: color,
  strokeWidth,
  strokeLinecap: 'round',
  strokeLinejoin: 'round',
  style,
  ...rest
}, paths.map((d, i) => React.createElement('path', {
  key: i,
  d
})));
const _icRaw = children => ({
  size = 20,
  color = 'currentColor',
  strokeWidth = 2,
  style,
  ...rest
}) => React.createElement('svg', {
  width: size,
  height: size,
  viewBox: '0 0 24 24',
  fill: 'none',
  stroke: color,
  strokeWidth,
  strokeLinecap: 'round',
  strokeLinejoin: 'round',
  style,
  ...rest
}, children);
const Icons = {
  Shield: _ic(['M12 2l8 3v6c0 5-3.5 8.5-8 11-4.5-2.5-8-6-8-11V5l8-3z']),
  ShieldCheck: _icRaw([React.createElement('path', {
    key: 0,
    d: 'M12 2l8 3v6c0 5-3.5 8.5-8 11-4.5-2.5-8-6-8-11V5l8-3z'
  }), React.createElement('path', {
    key: 1,
    d: 'M9 12l2 2 4-4'
  })]),
  Home: _icRaw([React.createElement('path', {
    key: 0,
    d: 'M3 10l9-7 9 7v9a2 2 0 01-2 2H5a2 2 0 01-2-2z'
  }), React.createElement('path', {
    key: 1,
    d: 'M9 21V12h6v9'
  })]),
  Settings: _icRaw([React.createElement('circle', {
    key: 0,
    cx: 12,
    cy: 12,
    r: 3
  }), React.createElement('path', {
    key: 1,
    d: 'M19.4 15a1.65 1.65 0 00.33 1.82l.06.06a2 2 0 11-2.83 2.83l-.06-.06a1.65 1.65 0 00-1.82-.33 1.65 1.65 0 00-1 1.51V21a2 2 0 01-4 0v-.09A1.65 1.65 0 009 19.4a1.65 1.65 0 00-1.82.33l-.06.06a2 2 0 11-2.83-2.83l.06-.06a1.65 1.65 0 00.33-1.82 1.65 1.65 0 00-1.51-1H3a2 2 0 010-4h.09A1.65 1.65 0 004.6 9a1.65 1.65 0 00-.33-1.82l-.06-.06a2 2 0 112.83-2.83l.06.06a1.65 1.65 0 001.82.33H9a1.65 1.65 0 001-1.51V3a2 2 0 014 0v.09a1.65 1.65 0 001 1.51 1.65 1.65 0 001.82-.33l.06-.06a2 2 0 112.83 2.83l-.06.06a1.65 1.65 0 00-.33 1.82V9a1.65 1.65 0 001.51 1H21a2 2 0 010 4h-.09a1.65 1.65 0 00-1.51 1z'
  })]),
  LogOut: _icRaw([React.createElement('path', {
    key: 0,
    d: 'M9 21H5a2 2 0 01-2-2V5a2 2 0 012-2h4'
  }), React.createElement('path', {
    key: 1,
    d: 'M16 17l5-5-5-5'
  }), React.createElement('path', {
    key: 2,
    d: 'M21 12H9'
  })]),
  FileText: _icRaw([React.createElement('path', {
    key: 0,
    d: 'M14 3H6a2 2 0 00-2 2v14a2 2 0 002 2h12a2 2 0 002-2V9z'
  }), React.createElement('path', {
    key: 1,
    d: 'M14 3v6h6'
  }), React.createElement('path', {
    key: 2,
    d: 'M9 13h6M9 17h6'
  })]),
  CheckCircle: _icRaw([React.createElement('circle', {
    key: 0,
    cx: 12,
    cy: 12,
    r: 9
  }), React.createElement('path', {
    key: 1,
    d: 'M8 12l3 3 5-5'
  })]),
  Clock: _icRaw([React.createElement('circle', {
    key: 0,
    cx: 12,
    cy: 12,
    r: 9
  }), React.createElement('path', {
    key: 1,
    d: 'M12 7v5l3 2'
  })]),
  PenTool: _icRaw([React.createElement('path', {
    key: 0,
    d: 'M12 19l7-7 3 3-7 7-3-3z'
  }), React.createElement('path', {
    key: 1,
    d: 'M18 13l-1.5-7.5L2 2l3.5 14.5L13 18z'
  }), React.createElement('path', {
    key: 2,
    d: 'M2 2l7.586 7.586'
  }), React.createElement('circle', {
    key: 3,
    cx: 11,
    cy: 11,
    r: 2
  })]),
  Users: _icRaw([React.createElement('path', {
    key: 0,
    d: 'M17 21v-2a4 4 0 00-4-4H5a4 4 0 00-4 4v2'
  }), React.createElement('circle', {
    key: 1,
    cx: 9,
    cy: 7,
    r: 4
  }), React.createElement('path', {
    key: 2,
    d: 'M23 21v-2a4 4 0 00-3-3.87M16 3.13a4 4 0 010 7.75'
  })]),
  Store: _icRaw([React.createElement('path', {
    key: 0,
    d: 'M3 9l1-5h16l1 5M4 9v11a1 1 0 001 1h14a1 1 0 001-1V9M3 9h18'
  })]),
  ShoppingBag: _icRaw([React.createElement('path', {
    key: 0,
    d: 'M6 2L3 6v14a2 2 0 002 2h14a2 2 0 002-2V6l-3-4z'
  }), React.createElement('path', {
    key: 1,
    d: 'M3 6h18M16 10a4 4 0 01-8 0'
  })]),
  Eye: _icRaw([React.createElement('path', {
    key: 0,
    d: 'M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z'
  }), React.createElement('circle', {
    key: 1,
    cx: 12,
    cy: 12,
    r: 3
  })]),
  Download: _icRaw([React.createElement('path', {
    key: 0,
    d: 'M21 15v4a2 2 0 01-2 2H5a2 2 0 01-2-2v-4'
  }), React.createElement('path', {
    key: 1,
    d: 'M7 10l5 5 5-5M12 15V3'
  })]),
  Lock: _icRaw([React.createElement('rect', {
    key: 0,
    x: 4,
    y: 11,
    width: 16,
    height: 10,
    rx: 2
  }), React.createElement('path', {
    key: 1,
    d: 'M8 11V7a4 4 0 018 0v4'
  })]),
  Mail: _icRaw([React.createElement('rect', {
    key: 0,
    x: 3,
    y: 5,
    width: 18,
    height: 14,
    rx: 2
  }), React.createElement('path', {
    key: 1,
    d: 'M3 7l9 6 9-6'
  })]),
  ArrowRight: _ic(['M5 12h14', 'M13 6l6 6-6 6']),
  ChevronRight: _ic(['M9 6l6 6-6 6']),
  Fingerprint: _icRaw([React.createElement('path', {
    key: 0,
    d: 'M12 11a2 2 0 012 2c0 2-1 5-1 5'
  }), React.createElement('path', {
    key: 1,
    d: 'M8 13c0-2 1.5-4 4-4s4 2 4 4c0 3-1 6-1 6'
  }), React.createElement('path', {
    key: 2,
    d: 'M5 13c0-4 3-7 7-7s7 3 7 7'
  })]),
  Scale: _icRaw([React.createElement('path', {
    key: 0,
    d: 'M12 3v18M7 21h10M5 7h14M5 7l-3 7h6zM19 7l-3 7h6z'
  })]),
  Landmark: _icRaw([React.createElement('path', {
    key: 0,
    d: 'M3 21h18M5 21V10M9 21V10M15 21V10M19 21V10M12 3l9 5H3z'
  })]),
  PanelLeft: _icRaw([React.createElement('rect', {
    key: 0,
    x: 3,
    y: 4,
    width: 18,
    height: 16,
    rx: 2
  }), React.createElement('path', {
    key: 1,
    d: 'M9 4v16'
  })]),
  Bell: _icRaw([React.createElement('path', {
    key: 0,
    d: 'M18 8a6 6 0 00-12 0c0 7-3 9-3 9h18s-3-2-3-9'
  }), React.createElement('path', {
    key: 1,
    d: 'M13.7 21a2 2 0 01-3.4 0'
  })]),
  Plus: _ic(['M12 5v14', 'M5 12h14']),
  TrendingUp: _ic(['M3 17l6-6 4 4 8-8', 'M17 7h4v4']),
  QrCode: _icRaw([React.createElement('rect', {
    key: 0,
    x: 3,
    y: 3,
    width: 7,
    height: 7,
    rx: 1
  }), React.createElement('rect', {
    key: 1,
    x: 14,
    y: 3,
    width: 7,
    height: 7,
    rx: 1
  }), React.createElement('rect', {
    key: 2,
    x: 3,
    y: 14,
    width: 7,
    height: 7,
    rx: 1
  }), React.createElement('path', {
    key: 3,
    d: 'M14 14h3v3M21 14v7M17 21h4'
  })]),
  BarChart: _icRaw([React.createElement('path', {
    key: 0,
    d: 'M3 3v18h18'
  }), React.createElement('rect', {
    key: 1,
    x: 7,
    y: 12,
    width: 3,
    height: 5,
    rx: 0.5
  }), React.createElement('rect', {
    key: 2,
    x: 12,
    y: 8,
    width: 3,
    height: 9,
    rx: 0.5
  }), React.createElement('rect', {
    key: 3,
    x: 17,
    y: 5,
    width: 3,
    height: 12,
    rx: 0.5
  })]),
  Wallet: _icRaw([React.createElement('path', {
    key: 0,
    d: 'M3 7a2 2 0 012-2h12a2 2 0 012 2v1'
  }), React.createElement('path', {
    key: 1,
    d: 'M3 7v10a2 2 0 002 2h14a2 2 0 002-2v-6a2 2 0 00-2-2H6'
  }), React.createElement('circle', {
    key: 2,
    cx: 17,
    cy: 13,
    r: 1.3,
    fill: 'currentColor',
    stroke: 'none'
  })]),
  Building: _icRaw([React.createElement('rect', {
    key: 0,
    x: 4,
    y: 3,
    width: 16,
    height: 18,
    rx: 1.5
  }), React.createElement('path', {
    key: 1,
    d: 'M9 8h.01M15 8h.01M9 12h.01M15 12h.01M9 16h6'
  })]),
  Percent: _ic(['M19 5L5 19', 'M6.5 6.5h.01', 'M17.5 17.5h.01']),
  ArrowUpRight: _ic(['M7 17L17 7', 'M7 7h10v10']),
  ArrowDownRight: _ic(['M7 7l10 10', 'M17 7v10H7']),
  RefreshCw: _icRaw([React.createElement('path', {
    key: 0,
    d: 'M21 12a9 9 0 01-9 9 9 9 0 01-6.7-3M3 12a9 9 0 019-9 9 9 0 016.7 3'
  }), React.createElement('path', {
    key: 1,
    d: 'M21 3v6h-6M3 21v-6h6'
  })]),
  Search: _icRaw([React.createElement('circle', {
    key: 0,
    cx: 11,
    cy: 11,
    r: 7
  }), React.createElement('path', {
    key: 1,
    d: 'M21 21l-4.3-4.3'
  })]),
  Activity: _ic(['M22 12h-4l-3 9L9 3l-3 9H2'])
};
window.Icons = Icons;
})(); } catch (e) { __ds_ns.__errors.push({ path: "ui_kits/banca/icons.jsx", error: String((e && e.message) || e) }); }

// ui_kits/landing/LandingSections.jsx
try { (() => {
/* Victory Nexus — marketing landing sections. Composes DS Button + Chip + Card. */
const {
  Button: LBtn,
  Chip: LChip,
  Card: LCard
} = window.VictoryNexusDesignSystem_51806e;
const svg = (vb, ...children) => props => React.createElement('svg', {
  width: props.size || 20,
  height: props.size || 20,
  viewBox: '0 0 24 24',
  fill: 'none',
  stroke: props.color || 'currentColor',
  strokeWidth: props.strokeWidth || 2,
  strokeLinecap: 'round',
  strokeLinejoin: 'round',
  style: props.style
}, children.map((d, i) => React.createElement('path', {
  key: i,
  d
})));
const L = {
  Shield: svg(0, 'M12 2l8 3v6c0 5-3.5 8.5-8 11-4.5-2.5-8-6-8-11V5l8-3z'),
  Check: svg(0, 'M12 2l8 3v6c0 5-3.5 8.5-8 11-4.5-2.5-8-6-8-11V5l8-3z', 'M9 12l2 2 4-4'),
  Pen: svg(0, 'M12 19l7-7 3 3-7 7-3-3z', 'M18 13l-1.5-7.5L2 2l3.5 14.5L13 18z'),
  Bank: svg(0, 'M3 21h18M5 21V10M9 21V10M15 21V10M19 21V10M12 3l9 5H3z'),
  Lock: svg(0, 'M4 11h16v10H4zM8 11V7a4 4 0 018 0v4'),
  Globe: svg(0, 'M12 3a9 9 0 100 18 9 9 0 000-18zM3 12h18M12 3c2.5 2.5 2.5 13.5 0 18M12 3c-2.5 2.5-2.5 13.5 0 18'),
  Arrow: svg(0, 'M5 12h14', 'M13 6l6 6-6 6'),
  Fingerprint: svg(0, 'M12 11a2 2 0 012 2c0 2-1 5-1 5', 'M8 13c0-2 1.5-4 4-4s4 2 4 4c0 3-1 6-1 6', 'M5 13c0-4 3-7 7-7s7 3 7 7')
};
window.L = L;
function Navbar() {
  return /*#__PURE__*/React.createElement("nav", {
    style: {
      position: 'sticky',
      top: 0,
      zIndex: 50,
      height: 72,
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'space-between',
      padding: '0 48px',
      background: 'rgba(255,255,255,0.92)',
      backdropFilter: 'blur(24px)',
      borderBottom: '1px solid rgba(15,23,42,0.06)',
      fontFamily: 'var(--font-sans)'
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      alignItems: 'center',
      gap: 12
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      width: 36,
      height: 36,
      borderRadius: 'var(--radius-sm)',
      background: 'var(--color-primary)',
      display: 'grid',
      placeItems: 'center',
      color: '#fff',
      boxShadow: '0 4px 14px rgba(37,99,235,0.35)'
    }
  }, /*#__PURE__*/React.createElement(L.Shield, {
    size: 20
  })), /*#__PURE__*/React.createElement("span", {
    style: {
      fontWeight: 800,
      fontSize: '1.15rem',
      letterSpacing: '-0.02em',
      color: 'var(--neutral-900)'
    }
  }, "Victory Nexus")), /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      alignItems: 'center',
      gap: 28
    }
  }, ['Soluciones', 'Seguridad', 'Precios'].map(x => /*#__PURE__*/React.createElement("a", {
    key: x,
    href: "#",
    onClick: e => e.preventDefault(),
    style: {
      fontSize: '0.875rem',
      fontWeight: 600,
      color: 'var(--neutral-600)',
      textDecoration: 'none'
    }
  }, x)), /*#__PURE__*/React.createElement("a", {
    href: "#",
    onClick: e => e.preventDefault(),
    style: {
      fontSize: '0.875rem',
      fontWeight: 600,
      color: 'var(--neutral-600)',
      textDecoration: 'none'
    }
  }, "Banca online"), /*#__PURE__*/React.createElement(LBtn, {
    pill: true,
    size: "sm"
  }, "Login")));
}
function Hero() {
  const pills = [{
    Icon: L.Pen,
    t: '12.847 contratos'
  }, {
    Icon: L.Bank,
    t: '€340M custodiado'
  }, {
    Icon: L.Check,
    t: 'eIDAS Qualified'
  }];
  const nodes = [{
    Icon: L.Pen,
    label: 'Firma',
    x: '50%',
    y: '14%',
    c: '#60A5FA'
  }, {
    Icon: L.Bank,
    label: 'Custodia',
    x: '16%',
    y: '62%',
    c: '#34D399'
  }, {
    Icon: L.Check,
    label: 'Verifica',
    x: '84%',
    y: '62%',
    c: '#A78BFA'
  }];
  return /*#__PURE__*/React.createElement("section", {
    style: {
      position: 'relative',
      overflow: 'hidden',
      minHeight: 600,
      display: 'flex',
      alignItems: 'center',
      background: 'linear-gradient(160deg, #0A1128 0%, #0F1B3D 25%, #1E3A8A 55%, var(--color-primary) 100%)',
      fontFamily: 'var(--font-sans)'
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      position: 'absolute',
      inset: 0,
      opacity: 0.06,
      backgroundImage: 'radial-gradient(circle, #fff 1.2px, transparent 1.5px)',
      backgroundSize: '28px 28px'
    }
  }), /*#__PURE__*/React.createElement("div", {
    style: {
      position: 'relative',
      zIndex: 1,
      display: 'flex',
      alignItems: 'center',
      gap: 64,
      maxWidth: 1280,
      margin: '0 auto',
      padding: '0 48px',
      width: '100%',
      boxSizing: 'border-box'
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      flex: '0 0 48%'
    }
  }, /*#__PURE__*/React.createElement(LChip, {
    label: "Infraestructura de confianza digital",
    icon: /*#__PURE__*/React.createElement(L.Globe, {
      size: 13
    }),
    color: "#ffffff",
    variant: "soft",
    style: {
      marginBottom: 28,
      background: 'rgba(255,255,255,0.08)',
      color: '#fff',
      border: '1px solid rgba(255,255,255,0.12)',
      textTransform: 'uppercase',
      letterSpacing: '0.1em'
    }
  }), /*#__PURE__*/React.createElement("h1", {
    style: {
      fontSize: '4rem',
      fontWeight: 800,
      lineHeight: 1.05,
      letterSpacing: '-0.04em',
      color: '#fff',
      margin: '0 0 24px'
    }
  }, "Firma. ", /*#__PURE__*/React.createElement("span", {
    style: {
      background: 'linear-gradient(90deg,#60A5FA,#A78BFA,#34D399)',
      WebkitBackgroundClip: 'text',
      backgroundClip: 'text',
      WebkitTextFillColor: 'transparent'
    }
  }, "Verifica."), /*#__PURE__*/React.createElement("br", null), "Conf\xEDa."), /*#__PURE__*/React.createElement("p", {
    style: {
      fontSize: '1.1rem',
      lineHeight: 1.7,
      color: 'rgba(255,255,255,0.55)',
      maxWidth: 520,
      margin: '0 0 40px'
    }
  }, "Firma electr\xF3nica cualificada, custodia escrow y verificaci\xF3n criptogr\xE1fica \u2014 el ciclo completo de confianza digital en una sola plataforma."), /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      gap: 16,
      marginBottom: 40
    }
  }, /*#__PURE__*/React.createElement(LBtn, {
    pill: true,
    size: "lg",
    color: "neutral",
    endIcon: /*#__PURE__*/React.createElement(L.Arrow, {
      size: 20
    }),
    style: {
      background: '#fff',
      color: 'var(--color-primary)',
      borderColor: '#fff'
    }
  }, "Ver Firma y Pago"), /*#__PURE__*/React.createElement(LBtn, {
    pill: true,
    size: "lg",
    variant: "outlined",
    style: {
      color: '#fff',
      borderColor: 'rgba(255,255,255,0.25)'
    }
  }, "Dashboard banca")), /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      gap: 12,
      flexWrap: 'wrap'
    }
  }, pills.map(p => /*#__PURE__*/React.createElement("span", {
    key: p.t,
    style: {
      display: 'inline-flex',
      alignItems: 'center',
      gap: 8,
      padding: '8px 16px',
      borderRadius: 'var(--radius-pill)',
      background: 'rgba(255,255,255,0.05)',
      border: '1px solid rgba(255,255,255,0.08)'
    }
  }, /*#__PURE__*/React.createElement(p.Icon, {
    size: 12,
    color: "rgba(255,255,255,0.45)"
  }), /*#__PURE__*/React.createElement("span", {
    style: {
      fontSize: '0.7rem',
      fontWeight: 600,
      color: 'rgba(255,255,255,0.5)'
    }
  }, p.t))))), /*#__PURE__*/React.createElement("div", {
    style: {
      flex: '0 0 52%',
      position: 'relative',
      height: 460
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      position: 'absolute',
      inset: 0,
      background: 'radial-gradient(ellipse, rgba(37,99,235,0.18) 0%, transparent 65%)'
    }
  }), /*#__PURE__*/React.createElement("svg", {
    style: {
      position: 'absolute',
      inset: 0,
      width: '100%',
      height: '100%'
    },
    viewBox: "0 0 100 100",
    preserveAspectRatio: "none"
  }, /*#__PURE__*/React.createElement("line", {
    x1: "50",
    y1: "20",
    x2: "22",
    y2: "62",
    stroke: "rgba(96,165,250,0.3)",
    strokeWidth: "0.4"
  }), /*#__PURE__*/React.createElement("line", {
    x1: "50",
    y1: "20",
    x2: "78",
    y2: "62",
    stroke: "rgba(96,165,250,0.3)",
    strokeWidth: "0.4"
  }), /*#__PURE__*/React.createElement("line", {
    x1: "22",
    y1: "62",
    x2: "78",
    y2: "62",
    stroke: "rgba(96,165,250,0.3)",
    strokeWidth: "0.4"
  })), /*#__PURE__*/React.createElement("div", {
    style: {
      position: 'absolute',
      top: '50%',
      left: '50%',
      transform: 'translate(-50%,-50%)',
      width: 120,
      height: 120,
      borderRadius: '50%',
      background: 'rgba(255,255,255,0.06)',
      border: '1px solid rgba(255,255,255,0.12)',
      backdropFilter: 'blur(8px)',
      display: 'grid',
      placeItems: 'center'
    }
  }, /*#__PURE__*/React.createElement(L.Shield, {
    size: 52,
    color: "#fff"
  })), nodes.map(n => /*#__PURE__*/React.createElement("div", {
    key: n.label,
    style: {
      position: 'absolute',
      left: n.x,
      top: n.y,
      transform: 'translate(-50%,-50%)',
      textAlign: 'center'
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      width: 64,
      height: 64,
      borderRadius: 'var(--radius-lg)',
      background: 'rgba(255,255,255,0.08)',
      border: `1px solid ${n.c}55`,
      backdropFilter: 'blur(8px)',
      display: 'grid',
      placeItems: 'center',
      margin: '0 auto 8px',
      boxShadow: `0 8px 24px ${n.c}33`
    }
  }, /*#__PURE__*/React.createElement(n.Icon, {
    size: 26,
    color: n.c
  })), /*#__PURE__*/React.createElement("span", {
    style: {
      fontSize: '0.7rem',
      fontWeight: 700,
      color: 'rgba(255,255,255,0.7)',
      letterSpacing: '0.04em'
    }
  }, n.label))))));
}
function Features() {
  const items = [{
    Icon: L.Pen,
    color: 'var(--service-signpay)',
    title: 'Firma electrónica cualificada',
    body: 'Firma con validez legal eIDAS. Cada rúbrica queda sellada con marca de tiempo y trazabilidad criptográfica.'
  }, {
    Icon: L.Bank,
    color: 'var(--service-re)',
    title: 'Custodia escrow',
    body: 'El dinero queda retenido de forma segura hasta que ambas partes cumplen. Liberación automática al completar.'
  }, {
    Icon: L.Check,
    color: 'var(--service-qr)',
    title: 'Verificación de identidad',
    body: 'KYC integrado y verificación de las partes antes de firmar. Conformidad regulatoria de extremo a extremo.'
  }];
  return /*#__PURE__*/React.createElement("section", {
    style: {
      padding: '96px 48px',
      background: 'var(--surface-page)',
      fontFamily: 'var(--font-sans)'
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      maxWidth: 1280,
      margin: '0 auto'
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      textAlign: 'center',
      marginBottom: 56
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      fontSize: '0.6875rem',
      fontWeight: 700,
      letterSpacing: '0.1em',
      textTransform: 'uppercase',
      color: 'var(--color-primary)',
      marginBottom: 12
    }
  }, "El ciclo de confianza"), /*#__PURE__*/React.createElement("h2", {
    style: {
      fontSize: '2.25rem',
      fontWeight: 800,
      letterSpacing: '-0.03em',
      color: 'var(--text-primary)',
      margin: '0 0 12px'
    }
  }, "Todo el flujo, una sola plataforma"), /*#__PURE__*/React.createElement("p", {
    style: {
      fontSize: '1.05rem',
      color: 'var(--text-secondary)',
      maxWidth: 600,
      margin: '0 auto',
      lineHeight: 1.6
    }
  }, "Desde la verificaci\xF3n hasta la liberaci\xF3n de fondos, sin salir de Victory Nexus.")), /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'grid',
      gridTemplateColumns: 'repeat(3,1fr)',
      gap: 24
    }
  }, items.map(it => /*#__PURE__*/React.createElement(LCard, {
    key: it.title,
    interactive: true,
    padding: "lg"
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      position: 'relative',
      width: 52,
      height: 52,
      borderRadius: 'var(--radius-md)',
      display: 'grid',
      placeItems: 'center',
      color: it.color,
      marginBottom: 20
    }
  }, /*#__PURE__*/React.createElement("span", {
    style: {
      position: 'absolute',
      inset: 0,
      borderRadius: 'var(--radius-md)',
      background: it.color,
      opacity: 0.1
    }
  }), /*#__PURE__*/React.createElement("span", {
    style: {
      position: 'relative'
    }
  }, /*#__PURE__*/React.createElement(it.Icon, {
    size: 26
  }))), /*#__PURE__*/React.createElement("h3", {
    style: {
      fontSize: '1.125rem',
      fontWeight: 700,
      color: 'var(--text-primary)',
      margin: '0 0 10px',
      letterSpacing: '-0.01em'
    }
  }, it.title), /*#__PURE__*/React.createElement("p", {
    style: {
      fontSize: '0.9375rem',
      lineHeight: 1.6,
      color: 'var(--text-secondary)',
      margin: 0
    }
  }, it.body))))));
}
function Stats() {
  const stats = [{
    n: '12.847',
    l: 'Contratos firmados'
  }, {
    n: '€340M',
    l: 'Custodiado en escrow'
  }, {
    n: '99,98%',
    l: 'Disponibilidad'
  }, {
    n: '< 2 min',
    l: 'Tiempo medio de firma'
  }];
  return /*#__PURE__*/React.createElement("section", {
    style: {
      padding: '64px 48px',
      background: 'var(--color-navy)',
      fontFamily: 'var(--font-sans)'
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      maxWidth: 1100,
      margin: '0 auto',
      display: 'grid',
      gridTemplateColumns: 'repeat(4,1fr)',
      gap: 32
    }
  }, stats.map(s => /*#__PURE__*/React.createElement("div", {
    key: s.l,
    style: {
      textAlign: 'center'
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      fontSize: '2.5rem',
      fontWeight: 900,
      letterSpacing: '-0.03em',
      color: '#fff',
      fontVariantNumeric: 'tabular-nums'
    }
  }, s.n), /*#__PURE__*/React.createElement("div", {
    style: {
      fontSize: '0.8125rem',
      fontWeight: 600,
      color: 'rgba(255,255,255,0.5)',
      marginTop: 6
    }
  }, s.l)))));
}
function CTA() {
  return /*#__PURE__*/React.createElement("section", {
    style: {
      padding: '96px 48px',
      background: 'var(--surface-page)',
      fontFamily: 'var(--font-sans)'
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      maxWidth: 980,
      margin: '0 auto',
      position: 'relative',
      overflow: 'hidden',
      borderRadius: 'var(--radius-xl)',
      padding: '64px 48px',
      textAlign: 'center',
      background: 'linear-gradient(135deg, #0A1128 0%, #0F1B3D 50%, var(--color-primary-dark) 100%)'
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      position: 'absolute',
      inset: 0,
      opacity: 0.06,
      backgroundImage: 'radial-gradient(circle, #fff 1px, transparent 1px)',
      backgroundSize: '28px 28px'
    }
  }), /*#__PURE__*/React.createElement("div", {
    style: {
      position: 'relative',
      zIndex: 1
    }
  }, /*#__PURE__*/React.createElement("h2", {
    style: {
      fontSize: '2.25rem',
      fontWeight: 800,
      letterSpacing: '-0.03em',
      color: '#fff',
      margin: '0 0 14px'
    }
  }, "Empieza a operar con confianza"), /*#__PURE__*/React.createElement("p", {
    style: {
      fontSize: '1.05rem',
      color: 'rgba(255,255,255,0.6)',
      maxWidth: 520,
      margin: '0 auto 32px',
      lineHeight: 1.6
    }
  }, "Crea tu primer contrato en minutos. Sin tarjeta, sin compromiso."), /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      gap: 16,
      justifyContent: 'center'
    }
  }, /*#__PURE__*/React.createElement(LBtn, {
    pill: true,
    size: "lg",
    color: "neutral",
    endIcon: /*#__PURE__*/React.createElement(L.Arrow, {
      size: 20
    }),
    style: {
      background: '#fff',
      color: 'var(--color-primary)',
      borderColor: '#fff'
    }
  }, "Crear cuenta"), /*#__PURE__*/React.createElement(LBtn, {
    pill: true,
    size: "lg",
    variant: "outlined",
    style: {
      color: '#fff',
      borderColor: 'rgba(255,255,255,0.25)'
    }
  }, "Hablar con ventas")))));
}
function Footer() {
  const cols = [{
    h: 'Producto',
    items: ['Sign&Pay', 'Sign', 'Inmobiliaria', 'QR Nexus']
  }, {
    h: 'Empresa',
    items: ['Sobre nosotros', 'Seguridad', 'Compliance', 'Contacto']
  }, {
    h: 'Legal',
    items: ['Privacidad', 'Términos', 'eIDAS', 'Cookies']
  }];
  return /*#__PURE__*/React.createElement("footer", {
    style: {
      background: 'var(--color-navy)',
      color: '#fff',
      padding: '56px 48px 32px',
      fontFamily: 'var(--font-sans)'
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      maxWidth: 1280,
      margin: '0 auto',
      display: 'flex',
      justifyContent: 'space-between',
      gap: 48,
      flexWrap: 'wrap'
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      maxWidth: 280
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      alignItems: 'center',
      gap: 12,
      marginBottom: 16
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      width: 36,
      height: 36,
      borderRadius: 'var(--radius-sm)',
      background: 'var(--color-primary)',
      display: 'grid',
      placeItems: 'center'
    }
  }, /*#__PURE__*/React.createElement(L.Shield, {
    size: 20,
    color: "#fff"
  })), /*#__PURE__*/React.createElement("span", {
    style: {
      fontWeight: 800,
      fontSize: '1.15rem'
    }
  }, "Victory Nexus")), /*#__PURE__*/React.createElement("p", {
    style: {
      fontSize: '0.8125rem',
      color: 'rgba(255,255,255,0.45)',
      lineHeight: 1.6,
      margin: 0
    }
  }, "Infraestructura de confianza digital para contratos, firma y pagos.")), cols.map(c => /*#__PURE__*/React.createElement("div", {
    key: c.h
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      fontSize: '0.6875rem',
      fontWeight: 700,
      letterSpacing: '0.08em',
      textTransform: 'uppercase',
      color: 'rgba(255,255,255,0.4)',
      marginBottom: 16
    }
  }, c.h), /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      flexDirection: 'column',
      gap: 10
    }
  }, c.items.map(i => /*#__PURE__*/React.createElement("a", {
    key: i,
    href: "#",
    onClick: e => e.preventDefault(),
    style: {
      fontSize: '0.875rem',
      color: 'rgba(255,255,255,0.7)',
      textDecoration: 'none'
    }
  }, i)))))), /*#__PURE__*/React.createElement("div", {
    style: {
      maxWidth: 1280,
      margin: '40px auto 0',
      paddingTop: 24,
      borderTop: '1px solid rgba(255,255,255,0.1)',
      display: 'flex',
      justifyContent: 'space-between',
      flexWrap: 'wrap',
      gap: 12
    }
  }, /*#__PURE__*/React.createElement("span", {
    style: {
      fontSize: '0.75rem',
      color: 'rgba(255,255,255,0.4)'
    }
  }, "\xA9 2026 Victory Nexus \xB7 Plataforma financiera segura"), /*#__PURE__*/React.createElement("span", {
    style: {
      display: 'inline-flex',
      alignItems: 'center',
      gap: 8,
      fontSize: '0.75rem',
      color: 'rgba(255,255,255,0.4)'
    }
  }, /*#__PURE__*/React.createElement(L.Lock, {
    size: 13
  }), "Cifrado 256-bit \xB7 eIDAS Qualified")));
}
Object.assign(window, {
  Navbar,
  Hero,
  Features,
  Stats,
  CTA,
  Footer
});
})(); } catch (e) { __ds_ns.__errors.push({ path: "ui_kits/landing/LandingSections.jsx", error: String((e && e.message) || e) }); }

__ds_ns.Button = __ds_scope.Button;

__ds_ns.Amount = __ds_scope.Amount;

__ds_ns.Avatar = __ds_scope.Avatar;

__ds_ns.Card = __ds_scope.Card;

__ds_ns.Chip = __ds_scope.Chip;

__ds_ns.KpiCard = __ds_scope.KpiCard;

__ds_ns.Alert = __ds_scope.Alert;

__ds_ns.StatusBadge = __ds_scope.StatusBadge;

__ds_ns.Checkbox = __ds_scope.Checkbox;

__ds_ns.Input = __ds_scope.Input;

__ds_ns.Select = __ds_scope.Select;

__ds_ns.Tabs = __ds_scope.Tabs;

__ds_ns.Dialog = __ds_scope.Dialog;

__ds_ns.Toast = __ds_scope.Toast;

__ds_ns.Tooltip = __ds_scope.Tooltip;

})();
