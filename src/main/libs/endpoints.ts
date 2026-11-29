import { app } from 'electron';

import { HtmlSharePublicRoute } from '../../shared/htmlShare/constants';
import type { SqliteStore } from '../sqliteStore';

let cachedTestMode: boolean | null = null;

/**
 * Read testMode from store and cache it.
 * Call once at startup and again whenever app_config changes.
 */
export function refreshEndpointsTestMode(store: SqliteStore): void {
  const appConfig = store.get<any>('app_config');
  cachedTestMode = appConfig?.app?.testMode === true;
}

/**
 * Whether the app is in test mode.
 * Uses cached value after init; falls back to !app.isPackaged before init.
 */
export const isTestModeEnabled = (): boolean => {
  return cachedTestMode ?? !app.isPackaged;
};

/**
 * The legacy server proxy is removed. Models are configured per provider and
 * called directly; there is no account-backed server to reach, so the base URL
 * is empty and account-backed callers degrade gracefully.
 */
export const getServerApiBaseUrl = (): string => '';

export const getHtmlSharePublicBaseUrl = (): string => {
  return `${getServerApiBaseUrl()}${HtmlSharePublicRoute.Root}`;
};

export const getUpdateCheckUrl = (): string => '';
export const getManualUpdateCheckUrl = (): string => '';
export const getFallbackDownloadUrl = (): string => '';
export const getSkillStoreUrl = (): string => '';
export const getPortalTasksUrl = (): string => '';
export const getKitStoreUrl = (): string => '';
export const getExpertStoreUrl = (): string => '';
export const getImageCreationExamplesUrl = (): string => '';
export const getPptCreationExamplesUrl = (): string => '';
