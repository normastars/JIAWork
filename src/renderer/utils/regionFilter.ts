import { PlatformRegistry, REMOVED_PLATFORM_IDS } from '@shared/platform';

/**
 * 根据语言获取可见的 IM 平台（已下线的渠道不展示）
 */
export const getVisibleIMPlatforms = (language: 'zh' | 'en'): readonly string[] => {
  const platforms = language === 'zh'
    ? PlatformRegistry.platformsByRegion('china')
    : PlatformRegistry.platforms;
  return platforms.filter((platform) => !REMOVED_PLATFORM_IDS.has(platform));
};
