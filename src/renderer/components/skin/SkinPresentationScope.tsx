import './skinPresentation.css';

import React, { type CSSProperties } from 'react';

import type { SkinPresentation } from '../../../shared/skin/presentation';
import { useSkin } from '../../providers/SkinProvider';

type SkinPresentationStyle = CSSProperties & Record<`--gardywork-skin-${string}`, string>;

export const buildSkinPresentationStyle = (
  presentation: SkinPresentation,
): SkinPresentationStyle => ({
  '--gardywork-skin-canvas': presentation.palette.canvas,
  '--gardywork-skin-panel': presentation.palette.panel,
  '--gardywork-skin-panel-raised': presentation.palette.panelRaised,
  '--gardywork-skin-accent': presentation.palette.accent,
  '--gardywork-skin-accent-foreground': presentation.palette.accentForeground,
  '--gardywork-skin-accent-alt': presentation.palette.accentAlt,
  '--gardywork-skin-foreground': presentation.palette.foreground,
  '--gardywork-skin-muted': presentation.palette.muted,
  '--gardywork-skin-border': presentation.palette.border,
  '--gardywork-skin-focus-x': `${(presentation.art?.focusX ?? 0.5) * 100}%`,
  '--gardywork-skin-focus-y': `${(presentation.art?.focusY ?? 0.5) * 100}%`,
});

interface SkinPresentationScopeProps extends React.HTMLAttributes<HTMLDivElement> {
  enabled: boolean;
}

const SkinPresentationScope: React.FC<SkinPresentationScopeProps> = ({
  children,
  enabled,
  style,
  ...props
}) => {
  const { activeSkin } = useSkin();
  const presentation = enabled ? activeSkin?.presentation : undefined;

  return (
    <div
      {...props}
      data-skin-presentation={presentation?.mode}
      style={presentation ? { ...style, ...buildSkinPresentationStyle(presentation) } : style}
    >
      {children}
    </div>
  );
};

export default SkinPresentationScope;
