import { describe, expect, it } from 'vitest';
import { groupPosts } from '../src/utils/postIndex';

describe('homepage index', () => {
  it('pairs translations by key across dates without hiding unrelated posts', () => {
    const en = { data: { translationKey: 'pair', locale: 'en', pubDate: new Date('2026-01-02') } } as const;
    const zh = { data: { ...en.data, locale: 'zh', pubDate: new Date('2025-12-30') } } as const;
    const solo = { data: { ...en.data, translationKey: 'solo' } } as const;
    const items = groupPosts([en, zh, solo]);
    expect(items).toEqual([
      { date: '2026-01-02', primary: solo, other: undefined },
      { date: '2025-12-30', primary: zh, other: en }
    ]);
  });
});
