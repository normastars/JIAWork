import React, { useCallback, useState } from 'react';

import { configService } from '../../services/config';
import { i18nService } from '../../services/i18n';
import { MANAGEMENT_PAGE_TITLE_TEXT } from '../common/managementTypography';
import ComposeIcon from '../icons/ComposeIcon';
import SidebarToggleIcon from '../icons/SidebarToggleIcon';
import { NlqModelManager } from '../nlq/NlqModelManager';
import GardyModelConfig from '../settings/GardyModelConfig';
import { MAC_TRAFFIC_LIGHT_INSET_CLASS } from '../window/windowZoom';

interface GardyConfigViewProps {
  isSidebarCollapsed?: boolean;
  onToggleSidebar?: () => void;
  onNewChat?: () => void;
  updateBadge?: React.ReactNode;
}

const GardyConfigView: React.FC<GardyConfigViewProps> = ({
  isSidebarCollapsed,
  onToggleSidebar,
  onNewChat,
  updateBadge,
}) => {
  const [providers, setProviders] = useState(() => configService.getConfig().providers ?? {});
  const openai = providers.openai ?? { apiKey: '', baseUrl: '' };

  const handleChange = useCallback((field: 'baseUrl' | 'apiKey', value: string) => {
    setProviders((prev) => {
      const nextOpenai = { ...(prev.openai ?? { apiKey: '', baseUrl: '' }), [field]: value };
      const nextProviders = { ...prev, openai: nextOpenai };
      void configService.updateConfig({ providers: nextProviders });
      return nextProviders;
    });
  }, []);

  return (
    <div data-skin-management-page="true" className="relative z-10 flex h-full min-w-0 flex-1 flex-col bg-background">
      <div className="draggable flex h-12 shrink-0 items-center gap-3 border-b border-border px-4">
        {isSidebarCollapsed && window.electron.platform !== 'win32' && (
          <div className={`non-draggable flex items-center gap-1 ${window.electron.platform === 'darwin' ? MAC_TRAFFIC_LIGHT_INSET_CLASS : ''}`}>
            <button type="button" aria-label={i18nService.t('expertExpandSidebar')} onClick={onToggleSidebar} className="flex h-8 w-8 items-center justify-center rounded-lg text-secondary hover:bg-surface-raised"><SidebarToggleIcon className="h-4 w-4" isCollapsed /></button>
            <button type="button" aria-label={i18nService.t('newChat')} onClick={onNewChat} className="flex h-8 w-8 items-center justify-center rounded-lg text-secondary hover:bg-surface-raised"><ComposeIcon className="h-4 w-4" /></button>
            {updateBadge}
          </div>
        )}
        <h1 className={`${MANAGEMENT_PAGE_TITLE_TEXT} shrink-0 font-semibold text-foreground`}>{i18nService.t('gardyConfig')}</h1>
      </div>

      <div className="min-h-0 flex-1 overflow-y-auto [scrollbar-gutter:stable]">
        <div className="mx-auto w-full max-w-[1120px] space-y-8 px-8 py-6">
          <NlqModelManager />
          <section className="space-y-4">
            <h2 className="text-lg font-semibold text-foreground">{i18nService.t('gardyModelConfigTitle')}</h2>
            <GardyModelConfig baseUrl={openai.baseUrl} apiKey={openai.apiKey} onChange={handleChange} />
          </section>
        </div>
      </div>
    </div>
  );
};

export default GardyConfigView;
