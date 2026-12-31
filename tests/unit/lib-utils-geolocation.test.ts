import { describe, it, expect } from 'vitest';
import { isPrivateIp } from '@/lib/utils/geolocation';

describe('isPrivateIp', () => {
  it('should return true for loopback IPv4', () => {
    expect(isPrivateIp('127.0.0.1')).toBe(true);
  });

  it('should return true for private IPv4 class A', () => {
    expect(isPrivateIp('10.0.0.1')).toBe(true);
    expect(isPrivateIp('10.255.255.255')).toBe(true);
  });

  it('should return true for private IPv4 class B', () => {
    expect(isPrivateIp('172.16.0.1')).toBe(true);
    expect(isPrivateIp('172.31.255.255')).toBe(true);
  });

  it('should return true for private IPv4 class C', () => {
    expect(isPrivateIp('192.168.1.1')).toBe(true);
  });

  it('should return false for IPv4 just outside the class B range', () => {
    expect(isPrivateIp('172.15.0.1')).toBe(false);
    expect(isPrivateIp('172.32.0.1')).toBe(false);
  });

  it('should return true for private IPv6 loopback and ranges', () => {
    expect(isPrivateIp('::1')).toBe(true);
    expect(isPrivateIp('fc00::1')).toBe(true);
    expect(isPrivateIp('fe80::1')).toBe(true);
  });

  it('should return false for public IPv4', () => {
    expect(isPrivateIp('8.8.8.8')).toBe(false);
    expect(isPrivateIp('1.1.1.1')).toBe(false);
    expect(isPrivateIp('203.0.113.5')).toBe(false);
  });

  it('should return false for public IPv6 documentation prefix', () => {
    expect(isPrivateIp('2001:db8::1')).toBe(false);
  });

  it('should return false for empty and invalid input', () => {
    expect(isPrivateIp('')).toBe(false);
    expect(isPrivateIp('not-an-ip')).toBe(false);
  });
});
