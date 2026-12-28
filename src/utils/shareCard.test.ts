import test from 'node:test';
import assert from 'node:assert/strict';
import {
  buildCardFilename,
  canUseNativeFileShare,
  isInAppBrowser,
} from './shareCard';

test('isInAppBrowser detects KakaoTalk, Instagram, Threads, Naver, and Android WebView', () => {
  assert.equal(
    isInAppBrowser('Mozilla/5.0 (iPhone; CPU iPhone OS 17_0 like Mac OS X) Mobile/15E148 KAKAOTALK 10.5.0'),
    true
  );
  assert.equal(
    isInAppBrowser('Mozilla/5.0 (iPhone; CPU iPhone OS 17_2 like Mac OS X) Instagram 312.0.0'),
    true
  );
  assert.equal(
    isInAppBrowser('Mozilla/5.0 (Linux; Android 14; Pixel 8) Barcelona 320.0'),
    true
  );
  assert.equal(
    isInAppBrowser('Mozilla/5.0 (Linux; Android 14; SM-S918N; wv) AppleWebKit/537.36'),
    true
  );
  assert.equal(
    isInAppBrowser('Mozilla/5.0 (Macintosh; Intel Mac OS X 10_15_7) AppleWebKit/537.36 Chrome/126.0.0.0 Safari/537.36'),
    false
  );
  assert.equal(
    isInAppBrowser('Mozilla/5.0 (iPhone; CPU iPhone OS 17_4 like Mac OS X) AppleWebKit/605.1.15 Version/17.4 Mobile/15E148 Safari/604.1'),
    false
  );
});

test('canUseNativeFileShare checks share and canShare safely', () => {
  const dummyFile = new File(['png'], 'pup.png', { type: 'image/png' });

  assert.equal(canUseNativeFileShare(undefined, dummyFile), false);
  assert.equal(
    canUseNativeFileShare({ share: async () => {}, canShare: () => true }, dummyFile),
    true
  );
  assert.equal(
    canUseNativeFileShare({ share: async () => {}, canShare: () => false }, dummyFile),
    false
  );
  assert.equal(
    canUseNativeFileShare(
      {
        share: async () => {},
        canShare: () => {
          throw new TypeError('unsupported');
        },
      },
      dummyFile
    ),
    false
  );
});

test('buildCardFilename sanitizes dog names cleanly', () => {
  assert.equal(buildCardFilename('보리'), '보리_paw_fortune.png');
  assert.equal(buildCardFilename('Bori / #1'), 'Bori1_paw_fortune.png');
  assert.equal(buildCardFilename('   '), 'pup_paw_fortune.png');
});
