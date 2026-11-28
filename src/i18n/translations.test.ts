import test from 'node:test';
import assert from 'node:assert/strict';
import {
  DEFAULT_LANGUAGE,
  SUPPORTED_LANGUAGES,
  TRANSLATIONS,
  getLanguageMeta,
  getTranslations,
  isSupportedLanguage,
  resolveInitialLanguage,
} from './translations';

function collectShapeKeys(value: unknown, prefix = ''): string[] {
  if (Array.isArray(value)) {
    return value.flatMap((item, idx) =>
      collectShapeKeys(item, `${prefix}[${idx}]`)
    );
  }
  if (value && typeof value === 'object') {
    return Object.keys(value as Record<string, unknown>)
      .sort()
      .flatMap((key) =>
        collectShapeKeys(
          (value as Record<string, unknown>)[key],
          prefix ? `${prefix}.${key}` : key
        )
      );
  }
  return [prefix];
}

function collectLeafEntries(
  value: unknown,
  prefix = ''
): Array<{ path: string; val: unknown }> {
  if (Array.isArray(value)) {
    return value.flatMap((item, idx) =>
      collectLeafEntries(item, `${prefix}[${idx}]`)
    );
  }
  if (value && typeof value === 'object') {
    return Object.keys(value as Record<string, unknown>)
      .sort()
      .flatMap((key) =>
        collectLeafEntries(
          (value as Record<string, unknown>)[key],
          prefix ? `${prefix}.${key}` : key
        )
      );
  }
  return [{ path: prefix, val: value }];
}

test('registers 9 popular languages including English, Indic, European, Arabic RTL, and CJK', () => {
  assert.equal(SUPPORTED_LANGUAGES.length, 9);
  const codes = SUPPORTED_LANGUAGES.map((l) => l.code);
  assert.deepEqual(codes, ['en', 'ta', 'hi', 'es', 'fr', 'de', 'ar', 'zh', 'ja']);
});

test('every supported language has exact translation key parity and valid strings', () => {
  const baselineKeys = collectShapeKeys(TRANSLATIONS.en);

  for (const lang of SUPPORTED_LANGUAGES) {
    const bundle = getTranslations(lang.code);
    const keys = collectShapeKeys(bundle);
    assert.deepEqual(
      keys,
      baselineKeys,
      `Key structure mismatch for language "${lang.code}"`
    );

    const leaves = collectLeafEntries(bundle);
    for (const { path, val } of leaves) {
      assert.equal(
        typeof val,
        'string',
        `Expected string at ${lang.code}.${path}`
      );
      if (path !== 'nav.ctaSuffix') {
        assert.ok(
          (val as string).trim().length > 0,
          `Empty translation string at ${lang.code}.${path}`
        );
      }
    }
  }
});

test('marks Arabic as RTL and all other supported languages as LTR', () => {
  assert.equal(getLanguageMeta('ar').dir, 'rtl');
  for (const lang of SUPPORTED_LANGUAGES) {
    if (lang.code !== 'ar') {
      assert.equal(getLanguageMeta(lang.code).dir, 'ltr');
    }
  }
});

test('resolveInitialLanguage prioritizes valid stored language, then browser locale, then English default', () => {
  assert.equal(resolveInitialLanguage('ta', 'fr-FR'), 'ta');
  assert.equal(resolveInitialLanguage('invalid', 'es-MX'), 'es');
  assert.equal(resolveInitialLanguage(null, 'zh-CN'), 'zh');
  assert.equal(resolveInitialLanguage(undefined, 'ar_SA'), 'ar');
  assert.equal(resolveInitialLanguage(null, 'ja-JP'), 'ja');
  assert.equal(resolveInitialLanguage(null, 'pt-BR'), DEFAULT_LANGUAGE);
  assert.equal(resolveInitialLanguage(null, null), DEFAULT_LANGUAGE);
});

test('isSupportedLanguage validates language codes accurately', () => {
  assert.equal(isSupportedLanguage('en'), true);
  assert.equal(isSupportedLanguage('ta'), true);
  assert.equal(isSupportedLanguage('ar'), true);
  assert.equal(isSupportedLanguage('xx'), false);
  assert.equal(isSupportedLanguage(''), false);
  assert.equal(isSupportedLanguage(null), false);
});
