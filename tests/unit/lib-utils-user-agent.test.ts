import { describe, it, expect } from 'vitest';
import { parseUserAgent } from '@/lib/utils/user-agent';

describe('parseUserAgent', () => {
  it('should return an empty object for empty input', () => {
    expect(parseUserAgent('')).toEqual({});
  });

  it('should detect desktop device type by default', () => {
    expect(parseUserAgent('Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/120.0.0.0 Safari/537.36').deviceType).toBe('desktop');
  });

  it('should detect mobile device type for android', () => {
    expect(parseUserAgent('Mozilla/5.0 (Linux; Android 14; Pixel 8) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/120.0.0.0 Mobile Safari/537.36').deviceType).toBe('mobile');
  });

  it('should detect mobile device type for iphone', () => {
    expect(parseUserAgent('Mozilla/5.0 (iPhone; CPU iPhone OS 17_2 like Mac OS X) AppleWebKit/605.1.15 (KHTML, like Gecko) Version/17.0 Mobile/15E148 Safari/604.1').deviceType).toBe('mobile');
  });

  it('should detect mobile device type for blackberry', () => {
    expect(parseUserAgent('Mozilla/5.0 (BlackBerry; U; BlackBerry 9900; en) AppleWebKit/534.11+ (KHTML, like Gecko) Version/7.1.0.346 Mobile Safari/534.11+').deviceType).toBe('mobile');
  });

  it('should detect mobile device type for windows phone', () => {
    expect(parseUserAgent('Mozilla/5.0 (compatible; MSIE 10.0; Windows Phone 8.0; Trident/6.0; IEMobile/10.0)').deviceType).toBe('mobile');
  });

  it('should detect tablet device type for ipad', () => {
    expect(parseUserAgent('Mozilla/5.0 (iPad; CPU OS 17_2 like Mac OS X) AppleWebKit/605.1.15 (KHTML, like Gecko) Version/17.0 Safari/604.1').deviceType).toBe('tablet');
  });

  it('should detect tablet device type for silk', () => {
    expect(parseUserAgent('Mozilla/5.0 (Linux; Tablet Build/XX) AppleWebKit/537.36 (KHTML, like Gecko) Version/4.0 Chrome/120.0.0.0 Safari/537.36 Silk/120.0.0.0').deviceType).toBe('tablet');
  });

  it('should detect Windows OS with version', () => {
    const result = parseUserAgent('Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/120.0.0.0 Safari/537.36');
    expect(result.osName).toBe('Windows');
    expect(result.osVersion).toBe('10.0');
  });

  it('should detect macOS OS with version', () => {
    const result = parseUserAgent('Mozilla/5.0 (Macintosh; Intel Mac OS X 10_15_7) AppleWebKit/605.1.15 (KHTML, like Gecko) Version/17.0 Safari/605.1.15');
    expect(result.osName).toBe('macOS');
    expect(result.osVersion).toBe('10.15.7');
  });

  it('should detect iOS OS with version', () => {
    const result = parseUserAgent('Mozilla/5.0 (iPhone; CPU iPhone OS 17_2 like Mac OS X) AppleWebKit/605.1.15 (KHTML, like Gecko) Version/17.0 Mobile/15E148 Safari/604.1');
    expect(result.osName).toBe('iOS');
    expect(result.osVersion).toBe('17.2');
  });

  it('should detect Android OS with version', () => {
    const result = parseUserAgent('Mozilla/5.0 (Linux; Android 14; Pixel 8) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/120.0.0.0 Mobile Safari/537.36');
    expect(result.osName).toBe('Android');
    expect(result.osVersion).toBe('14');
  });

  it('should detect Linux OS without version', () => {
    const result = parseUserAgent('Mozilla/5.0 (X11; Linux x86_64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/120.0.0.0 Safari/537.36');
    expect(result.osName).toBe('Linux');
    expect(result.osVersion).toBeUndefined();
  });

  it('should detect Chrome browser with version', () => {
    const result = parseUserAgent('Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/120.0.0.0 Safari/537.36');
    expect(result.browserName).toBe('Chrome');
    expect(result.browserVersion).toBe('120.0.0.0');
  });

  it('should detect Firefox browser with version', () => {
    const result = parseUserAgent('Mozilla/5.0 (Windows NT 10.0; Win64; x64; rv:121.0) Gecko/20100101 Firefox/121.0');
    expect(result.browserName).toBe('Firefox');
    expect(result.browserVersion).toBe('121.0');
  });

  it('should detect Safari browser with version', () => {
    const result = parseUserAgent('Mozilla/5.0 (Macintosh; Intel Mac OS X 10_15_7) AppleWebKit/605.1.15 (KHTML, like Gecko) Version/17.0 Safari/605.1.15');
    expect(result.browserName).toBe('Safari');
    expect(result.browserVersion).toBe('17.0');
  });

  it('should detect Edge browser with version', () => {
    const result = parseUserAgent('Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/120.0.0.0 Safari/537.36 Edg/120.0.0.0');
    expect(result.browserName).toBe('Edge');
    expect(result.browserVersion).toBe('120.0.0.0');
  });

  it('should not treat Chromium as Chrome', () => {
    const result = parseUserAgent('Mozilla/5.0 (X11; Linux x86_64) AppleWebKit/537.36 (KHTML, like Gecko) Chromium/120.0.0.0 Safari/537.36');
    expect(result.browserName).not.toBe('Chrome');
  });

  it('should build deviceName from browser and OS when both are present', () => {
    const result = parseUserAgent('Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/120.0.0.0 Safari/537.36');
    expect(result.deviceName).toBe('Chrome on Windows');
  });
});
