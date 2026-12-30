import { useEffect, useState } from 'react';
import { AppFooter } from './components/AppFooter';
import { DogMatchTab } from './components/DogMatchTab';
import { RecentDogsTab } from './components/RecentDogsTab';
import { SajuForm } from './components/SajuForm';
import { SajuReportView } from './components/SajuReportView';
import { type ActiveTab, TopBar } from './components/TopBar';
import type {
  DogProfileInput,
  Language,
  RecentDogRecord,
  SajuReport,
} from './types/saju';
import {
  decodeProfileFromQuery,
  encodeProfileToQuery,
  generateSajuReport,
} from './utils/sajuEngine';
import {
  buildRecentRecord,
  clearRecentDogs,
  loadRecentDogs,
  removeRecentDogFromList,
  saveRecentDogs,
  upsertRecentDogList,
} from './utils/storage';

const EMPTY_PROFILE: DogProfileInput = {
  name: '',
  breedId: 'maltese',
  customBreed: '',
  gender: 'male',
  neutered: false,
  date: '',
  isAdoptionDate: false,
  birthTime: 'unknown',
  trait: '',
  ownerBirthDate: '',
};

const SAMPLE_PROFILE: DogProfileInput = {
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

export default function App() {
  const [lang, setLang] = useState<Language>('ko');
  const [activeTab, setActiveTab] = useState<ActiveTab>('saju');
  const [profile, setProfile] = useState<DogProfileInput>(EMPTY_PROFILE);
  const [report, setReport] = useState<SajuReport | null>(null);
  const [photoDataUrl, setPhotoDataUrl] = useState<string | null>(null);
  const [recentDogs, setRecentDogs] = useState<RecentDogRecord[]>(() => loadRecentDogs());
  const [formResetKey, setFormResetKey] = useState(0);
  const [resetNotice, setResetNotice] = useState(false);

  // Only hydrate when an explicit shared result URL query is present.
  // Never auto-restore previous localStorage readings onto the initial empty form.
  useEffect(() => {
    const decoded = decodeProfileFromQuery(window.location.search);
    if (decoded) {
      if (decoded.lang) setLang(decoded.lang);
      setProfile(decoded.profile);
      const nextReport = generateSajuReport(decoded.profile);
      setReport(nextReport);
      setRecentDogs((prev) => {
        const updated = upsertRecentDogList(prev, buildRecentRecord(nextReport));
        saveRecentDogs(updated);
        return updated;
      });
    }
  }, []);

  useEffect(() => {
    document.documentElement.lang = lang;
  }, [lang]);

  const openReportForProfile = (nextProfile: DogProfileInput, keepPhoto: boolean) => {
    if (!keepPhoto) {
      setPhotoDataUrl(null);
    }
    setProfile(nextProfile);
    const nextReport = generateSajuReport(nextProfile);
    setReport(nextReport);
    setActiveTab('saju');

    setRecentDogs((prev) => {
      const updated = upsertRecentDogList(prev, buildRecentRecord(nextReport));
      saveRecentDogs(updated);
      return updated;
    });

    const query = encodeProfileToQuery(nextProfile, lang);
    const nextUrl = `${window.location.pathname}?${query}`;
    window.history.replaceState(null, '', nextUrl);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleEditForm = () => {
    setReport(null);
    window.history.replaceState(null, '', window.location.pathname);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleResetAll = () => {
    clearRecentDogs();
    setRecentDogs([]);
    setReport(null);
    setProfile(EMPTY_PROFILE);
    setPhotoDataUrl(null);
    setFormResetKey((prev) => prev + 1);
    setActiveTab('saju');
    window.history.replaceState(null, '', window.location.pathname);
    setResetNotice(true);
    window.setTimeout(() => setResetNotice(false), 2400);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleSelectRecent = (record: RecentDogRecord) => {
    openReportForProfile(record.profile, false);
  };

  const handleRemoveRecent = (id: string) => {
    setRecentDogs((prev) => {
      const updated = removeRecentDogFromList(prev, id);
      saveRecentDogs(updated);
      return updated;
    });
  };

  const handleToggleLang = () => {
    setLang((prev) => (prev === 'ko' ? 'en' : 'ko'));
  };

  return (
    <div className="flex min-h-[100dvh] flex-col bg-[#F7F6F2] text-[#3A2F2A]">
      <TopBar
        activeTab={activeTab}
        onTabChange={(tab) => {
          setActiveTab(tab);
          window.scrollTo({ top: 0, behavior: 'smooth' });
        }}
        lang={lang}
        onToggleLang={handleToggleLang}
        recentCount={recentDogs.length}
      />

      <main className="flex-1">
        {activeTab === 'saju' &&
          (report ? (
            <SajuReportView
              report={report}
              lang={lang}
              photoDataUrl={photoDataUrl}
              onEdit={handleEditForm}
              onResetAll={handleResetAll}
            />
          ) : (
            <SajuForm
              key={formResetKey}
              lang={lang}
              initialProfile={profile}
              photoDataUrl={photoDataUrl}
              onPhotoChange={setPhotoDataUrl}
              onSubmit={(submitted) => openReportForProfile(submitted, true)}
              onTrySample={() => openReportForProfile(SAMPLE_PROFILE, false)}
              onResetAll={handleResetAll}
              resetNotice={resetNotice}
            />
          ))}

        {activeTab === 'match' && <DogMatchTab lang={lang} />}

        {activeTab === 'recent' && (
          <RecentDogsTab
            lang={lang}
            records={recentDogs}
            onSelect={handleSelectRecent}
            onRemove={handleRemoveRecent}
            onGoToForm={() => {
              setReport(null);
              setActiveTab('saju');
            }}
          />
        )}
      </main>

      <AppFooter lang={lang} />
    </div>
  );
}
