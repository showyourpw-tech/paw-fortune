import test from 'node:test';
import assert from 'node:assert/strict';
import {
  CANONICAL_SITE_URL,
  calculateDogMatch,
  calculatePillars,
  decodeProfileFromQuery,
  encodeProfileToQuery,
  formatReportTextSummary,
  formatResultLinkShareText,
  formatSiteRecommendShareText,
  generateSajuReport,
} from './sajuEngine';
import { buildRecentRecord, removeRecentDogFromList, upsertRecentDogList } from './storage';
import type { DogProfileInput, RecentDogRecord } from '../types/saju';

const sampleProfile: DogProfileInput = {
  name: '보리',
  breedId: 'maltese',
  customBreed: '',
  gender: 'female',
  neutered: true,
  date: '2022-05-14',
  isAdoptionDate: false,
  birthTime: 'morning',
  trait: 'foodie',
  ownerBirthDate: '1994-08-21',
};

test('Day pillar JDN calculation matches known sexagenary anchor dates', () => {
  // 2000-01-01 is 戊午 (무오)
  const y2k = calculatePillars('2000-01-01', 'unknown');
  assert.equal(y2k.day.stemKo, '무');
  assert.equal(y2k.day.branchKo, '오');
  assert.equal(y2k.day.labelKo, '무오(戊午)');

  // 1984-01-01 is 甲午 (갑오)
  const y1984 = calculatePillars('1984-01-01', 'unknown');
  assert.equal(y1984.day.stemKo, '갑');
  assert.equal(y1984.day.branchKo, '오');
  // Before Ipchun (Feb 4), 1984-01-01 belongs to 1983 (계해)
  assert.equal(y1984.year.labelKo, '계해(癸亥)');

  // After Ipchun, 1984-02-05 belongs to 1984 (갑자)
  const y1984After = calculatePillars('1984-02-05', 'unknown');
  assert.equal(y1984After.year.labelKo, '갑자(甲子)');
});

test('generateSajuReport is 100% deterministic and five elements sum to 100%', () => {
  const report1 = generateSajuReport(sampleProfile, '2026-12-26');
  const report2 = generateSajuReport(sampleProfile, '2026-12-26');

  assert.deepEqual(report1, report2);

  const totalPercent = report1.elements.reduce((acc, el) => acc + el.percent, 0);
  assert.equal(totalPercent, 100);
  assert.equal(report1.elements.length, 5);
  assert.ok(report1.ownerMatch !== null);
  assert.ok(report1.ownerMatch.score >= 78 && report1.ownerMatch.score <= 99);
  assert.ok(report1.tips.play.ko.length > 0);
  assert.ok(report1.tips.treat.ko.length > 0);
  assert.ok(report1.tips.walk.ko.length > 0);
});

test('ownerMatch is null when ownerBirthDate is empty', () => {
  const report = generateSajuReport({ ...sampleProfile, ownerBirthDate: '' }, '2026-12-26');
  assert.equal(report.ownerMatch, null);
});

test('calculateDogMatch is deterministic, order-invariant, and returns 3 play recommendations', () => {
  const matchAB = calculateDogMatch({
    dogAName: '보리',
    dogADate: '2022-05-14',
    dogBName: '두부',
    dogBDate: '2021-11-03',
  });
  const matchBA = calculateDogMatch({
    dogAName: '두부',
    dogADate: '2021-11-03',
    dogBName: '보리',
    dogBDate: '2022-05-14',
  });

  assert.equal(matchAB.score, matchBA.score);
  assert.ok(matchAB.score >= 76 && matchAB.score <= 99);
  assert.equal(matchAB.playRecommendations.length, 3);
});

test('URL query serialization round-trips profile cleanly', () => {
  const query = encodeProfileToQuery(
    { ...sampleProfile, breedId: 'custom', customBreed: '꼬똥 드 툴레아', isAdoptionDate: true },
    'en'
  );
  const decoded = decodeProfileFromQuery(`?${query}`);
  assert.ok(decoded !== null);
  assert.equal(decoded.lang, 'en');
  assert.equal(decoded.profile.name, '보리');
  assert.equal(decoded.profile.breedId, 'custom');
  assert.equal(decoded.profile.customBreed, '꼬똥 드 툴레아');
  assert.equal(decoded.profile.isAdoptionDate, true);
  assert.equal(decoded.profile.neutered, true);
  assert.equal(decoded.profile.ownerBirthDate, '1994-08-21');
});

test('formatReportTextSummary renders both Korean and English cleanly', () => {
  const report = generateSajuReport(sampleProfile, '2026-12-26');
  const koText = formatReportTextSummary(report, 'ko');
  const enText = formatReportTextSummary(report, 'en');
  assert.ok(koText.includes('보리'));
  assert.ok(koText.includes('견주 찰떡 궁합'));
  assert.ok(enText.includes('Paw & Fortune'));
  assert.ok(enText.includes('Guardian Match'));
});

test('formatResultLinkShareText and formatSiteRecommendShareText include service descriptions and correct links', () => {
  const report = generateSajuReport(sampleProfile, '2026-12-26');
  const resultUrl = `${CANONICAL_SITE_URL}/?n=bori&d=2022-05-14`;

  const koResultShare = formatResultLinkShareText(report, resultUrl, 'ko');
  const enResultShare = formatResultLinkShareText(report, resultUrl, 'en');
  assert.ok(koResultShare.includes('보리'));
  assert.ok(koResultShare.includes('무료·가입 없음'));
  assert.ok(koResultShare.includes(resultUrl));
  assert.ok(enResultShare.includes('free, no sign-up'));
  assert.ok(enResultShare.includes(resultUrl));

  const koSiteRec = formatSiteRecommendShareText('ko');
  const enSiteRec = formatSiteRecommendShareText('en');
  assert.ok(koSiteRec.includes('생년월일로 보는 강아지 사주'));
  assert.ok(koSiteRec.includes('무료·가입 없음'));
  assert.ok(koSiteRec.includes(CANONICAL_SITE_URL));
  assert.ok(!koSiteRec.includes('?n='));
  assert.ok(enSiteRec.includes('free, no sign-up'));
  assert.ok(enSiteRec.includes(CANONICAL_SITE_URL));
  assert.ok(!enSiteRec.includes('?n='));
});

test('Recent dogs storage list deduplicates and caps at 5 items', () => {
  let list: RecentDogRecord[] = [];
  for (let i = 1; i <= 7; i += 1) {
    const r = generateSajuReport({ ...sampleProfile, name: `강아지${i}`, date: `2021-01-0${i}` }, '2026-12-26');
    list = upsertRecentDogList(list, buildRecentRecord(r, `2026-12-26T00:00:0${i}Z`));
  }
  assert.equal(list.length, 5);
  assert.equal(list[0].profile.name, '강아지7');
  assert.equal(list[4].profile.name, '강아지3');

  // Re-viewing an existing dog moves it to the top without duplicating
  const existing = generateSajuReport({ ...sampleProfile, name: '강아지4', date: '2021-01-04' }, '2026-12-26');
  list = upsertRecentDogList(list, buildRecentRecord(existing, '2026-12-26T01:00:00Z'));
  assert.equal(list.length, 5);
  assert.equal(list[0].profile.name, '강아지4');

  list = removeRecentDogFromList(list, list[0].id);
  assert.equal(list.length, 4);
});
