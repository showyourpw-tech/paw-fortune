import { Camera, Check, RotateCcw, Trash2 } from 'lucide-react';
import { useRef, useState } from 'react';
import {
  BIRTH_TIME_OPTIONS,
  BREED_PRESETS,
  TRAIT_OPTIONS,
  UI_COPY,
} from '../data/sajuContent';
import type {
  BirthTimeSlot,
  DogProfileInput,
  Language,
  TraitKeyword,
} from '../types/saju';

const HERO_IMG_SRC = '/src/assets/images/hero_botanical_pup_1798288252990.jpg';

interface SajuFormProps {
  lang: Language;
  initialProfile: DogProfileInput;
  photoDataUrl: string | null;
  onPhotoChange: (dataUrl: string | null) => void;
  onSubmit: (profile: DogProfileInput) => void;
  onTrySample: () => void;
  onResetAll: () => void;
  resetNotice?: boolean;
}

export function SajuForm({
  lang,
  initialProfile,
  photoDataUrl,
  onPhotoChange,
  onSubmit,
  onTrySample,
  onResetAll,
  resetNotice = false,
}: SajuFormProps) {
  const [form, setForm] = useState<DogProfileInput>(initialProfile);
  const [errorMsg, setErrorMsg] = useState<string>('');
  const [heroImgFailed, setHeroImgFailed] = useState(false);
  const fileInputRef = useRef<HTMLInputElement>(null);

  const handlePhotoSelect = (event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    if (!file) return;
    if (!file.type.startsWith('image/')) return;
    const reader = new FileReader();
    reader.onload = () => {
      if (typeof reader.result === 'string') {
        onPhotoChange(reader.result);
      }
    };
    reader.readAsDataURL(file);
  };

  const handleSubmit = (event: React.FormEvent) => {
    event.preventDefault();
    if (!form.name.trim()) {
      setErrorMsg(UI_COPY.errNameRequired[lang]);
      return;
    }
    if (form.breedId === 'custom' && !form.customBreed.trim()) {
      setErrorMsg(UI_COPY.errBreedRequired[lang]);
      return;
    }
    if (!form.date.trim()) {
      setErrorMsg(UI_COPY.errDateRequired[lang]);
      return;
    }
    setErrorMsg('');
    onSubmit({ ...form, name: form.name.trim(), customBreed: form.customBreed.trim() });
  };

  const toggleTrait = (traitId: TraitKeyword) => {
    setForm((prev) => ({
      ...prev,
      trait: prev.trait === traitId ? '' : traitId,
    }));
  };

  return (
    <section className="mx-auto max-w-6xl px-4 pt-6 pb-12 sm:px-6 md:py-10 lg:px-8">
      <div className="grid grid-cols-1 gap-8 lg:grid-cols-12 lg:items-start lg:gap-12">
        {/* Left Editorial Hero Column */}
        <div className="flex flex-col justify-between lg:col-span-5 lg:sticky lg:top-24">
          <div>
            <p className="text-xs font-medium tracking-wide text-[#70625A]">
              {UI_COPY.heroKicker[lang]}
            </p>
            <h1 className="font-editorial mt-3 text-[2rem] leading-[1.22] font-semibold tracking-tight text-[#3A2F2A] sm:text-[2.5rem] [text-wrap:balance]">
              {UI_COPY.heroTitle[lang]}
            </h1>
            <p className="mt-4 max-w-[46ch] text-[15px] leading-relaxed text-[#70625A]">
              {UI_COPY.heroSubtitle[lang]}
            </p>

            <div className="mt-5">
              <button
                type="button"
                onClick={onTrySample}
                className="inline-flex min-h-[44px] items-center gap-2 rounded-xl border border-[#3A2F2A]/15 bg-[#FDFCFA] px-4 py-2.5 text-sm font-medium text-[#3A2F2A] transition-colors hover:border-[#D97757]/50 hover:text-[#D97757] whitespace-nowrap cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#D97757]"
              >
                {UI_COPY.trySample[lang]}
              </button>
            </div>
          </div>

          <figure className="mt-7 overflow-hidden rounded-3xl border border-[#3A2F2A]/10 bg-[#FDFCFA]">
            {!heroImgFailed ? (
              <img
                src={HERO_IMG_SRC}
                alt={
                  lang === 'ko'
                    ? '유칼립투스 잎과 테라코타 그릇 옆에 앉아 웃고 있는 크림색 강아지 보태니컬 일러스트'
                    : 'Botanical watercolor illustration of a cheerful cream puppy resting beside eucalyptus sprigs and a terracotta bowl'
                }
                referrerPolicy="no-referrer"
                onError={() => setHeroImgFailed(true)}
                className="aspect-[4/3] w-full object-cover"
              />
            ) : (
              <div className="flex aspect-[4/3] w-full flex-col items-center justify-center bg-gradient-to-br from-[#F7F6F2] via-[#EFECE4] to-[#E6DFD3] p-8 text-center">
                <span className="font-editorial text-4xl text-[#D97757]">木 · 火 · 土 · 金 · 水</span>
                <p className="mt-2 text-sm text-[#70625A]">{UI_COPY.brandTitle[lang]}</p>
              </div>
            )}
          </figure>
        </div>

        {/* Right 3-Second Input Form Card */}
        <div className="lg:col-span-7">
          <form
            onSubmit={handleSubmit}
            noValidate
            className="rounded-3xl border border-[#3A2F2A]/10 bg-[#FDFCFA] p-5 sm:p-7"
          >
            <div className="flex flex-wrap items-center justify-between gap-3 border-b border-[#3A2F2A]/8 pb-4">
              <div>
                <h2 className="font-editorial text-2xl font-semibold text-[#3A2F2A]">
                  {UI_COPY.formTitle[lang]}
                </h2>
                <span className="text-xs text-[#70625A]">
                  {lang === 'ko' ? '* 필수 입력' : '* Required'}
                </span>
              </div>

              <button
                type="button"
                onClick={onResetAll}
                className="inline-flex min-h-[40px] items-center gap-1.5 rounded-xl border border-[#3A2F2A]/12 bg-[#F7F6F2] px-3.5 py-2 text-xs font-medium text-[#70625A] transition-colors hover:border-[#D97757]/50 hover:text-[#3A2F2A] whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#D97757]"
              >
                {resetNotice ? (
                  <Check className="h-3.5 w-3.5 text-[#6D8468]" aria-hidden="true" />
                ) : (
                  <RotateCcw className="h-3.5 w-3.5" aria-hidden="true" />
                )}
                <span>
                  {resetNotice ? UI_COPY.resetDoneToast[lang] : UI_COPY.resetAllBtn[lang]}
                </span>
              </button>
            </div>

            <div className="mt-5 space-y-5">
              {/* Row 1: Name & Breed */}
              <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
                <div>
                  <label
                    htmlFor="dog-name"
                    className="block text-sm font-medium text-[#3A2F2A]"
                  >
                    {UI_COPY.dogNameLabel[lang]} <span className="text-[#D97757]">*</span>
                  </label>
                  <input
                    id="dog-name"
                    type="text"
                    required
                    maxLength={24}
                    value={form.name}
                    onChange={(e) => {
                      setForm((prev) => ({ ...prev, name: e.target.value }));
                      if (errorMsg) setErrorMsg('');
                    }}
                    placeholder={UI_COPY.dogNamePlaceholder[lang]}
                    className="mt-2 block min-h-[46px] w-full rounded-xl border border-[#3A2F2A]/15 bg-[#F7F6F2]/70 px-4 py-2.5 text-[15px] text-[#3A2F2A] placeholder:text-[#70625A]/60 transition-colors focus:border-[#D97757] focus:bg-[#FDFCFA] focus:outline-none"
                  />
                </div>

                <div>
                  <label
                    htmlFor="dog-breed"
                    className="block text-sm font-medium text-[#3A2F2A]"
                  >
                    {UI_COPY.breedLabel[lang]}
                  </label>
                  <select
                    id="dog-breed"
                    value={form.breedId}
                    onChange={(e) =>
                      setForm((prev) => ({ ...prev, breedId: e.target.value }))
                    }
                    className="mt-2 block min-h-[46px] w-full rounded-xl border border-[#3A2F2A]/15 bg-[#F7F6F2]/70 px-3.5 py-2.5 text-[15px] text-[#3A2F2A] transition-colors focus:border-[#D97757] focus:bg-[#FDFCFA] focus:outline-none"
                  >
                    {BREED_PRESETS.map((breed) => (
                      <option key={breed.id} value={breed.id}>
                        {breed.label[lang]}
                      </option>
                    ))}
                  </select>
                </div>
              </div>

              {form.breedId === 'custom' && (
                <div>
                  <label
                    htmlFor="custom-breed"
                    className="block text-sm font-medium text-[#3A2F2A]"
                  >
                    {UI_COPY.customBreedPlaceholder[lang]} <span className="text-[#D97757]">*</span>
                  </label>
                  <input
                    id="custom-breed"
                    type="text"
                    maxLength={32}
                    value={form.customBreed}
                    onChange={(e) =>
                      setForm((prev) => ({ ...prev, customBreed: e.target.value }))
                    }
                    placeholder={UI_COPY.customBreedPlaceholder[lang]}
                    className="mt-2 block min-h-[46px] w-full rounded-xl border border-[#3A2F2A]/15 bg-[#F7F6F2]/70 px-4 py-2.5 text-[15px] text-[#3A2F2A] placeholder:text-[#70625A]/60 focus:border-[#D97757] focus:bg-[#FDFCFA] focus:outline-none"
                  />
                </div>
              )}

              {/* Row 2: Gender & Neutered */}
              <div>
                <span className="block text-sm font-medium text-[#3A2F2A]">
                  {UI_COPY.genderLabel[lang]}
                </span>
                <div className="mt-2 flex flex-wrap items-center gap-3">
                  <div
                    role="group"
                    aria-label={UI_COPY.genderLabel[lang]}
                    className="inline-flex rounded-xl bg-[#EFECE4] p-1"
                  >
                    <button
                      type="button"
                      onClick={() => setForm((prev) => ({ ...prev, gender: 'male' }))}
                      aria-pressed={form.gender === 'male'}
                      className={`min-h-[40px] rounded-lg px-5 py-2 text-sm font-medium transition-colors whitespace-nowrap cursor-pointer ${
                        form.gender === 'male'
                          ? 'bg-[#FDFCFA] text-[#3A2F2A] shadow-xs'
                          : 'text-[#70625A] hover:text-[#3A2F2A]'
                      }`}
                    >
                      {UI_COPY.male[lang]}
                    </button>
                    <button
                      type="button"
                      onClick={() => setForm((prev) => ({ ...prev, gender: 'female' }))}
                      aria-pressed={form.gender === 'female'}
                      className={`min-h-[40px] rounded-lg px-5 py-2 text-sm font-medium transition-colors whitespace-nowrap cursor-pointer ${
                        form.gender === 'female'
                          ? 'bg-[#FDFCFA] text-[#3A2F2A] shadow-xs'
                          : 'text-[#70625A] hover:text-[#3A2F2A]'
                      }`}
                    >
                      {UI_COPY.female[lang]}
                    </button>
                  </div>

                  <label className="inline-flex min-h-[44px] items-center gap-2.5 rounded-xl border border-[#3A2F2A]/12 bg-[#F7F6F2]/70 px-4 py-2 text-sm font-medium text-[#3A2F2A] cursor-pointer select-none">
                    <input
                      type="checkbox"
                      checked={form.neutered}
                      onChange={(e) =>
                        setForm((prev) => ({ ...prev, neutered: e.target.checked }))
                      }
                      className="h-4 w-4 accent-[#D97757] rounded"
                    />
                    <span className="whitespace-nowrap">{UI_COPY.neutered[lang]}</span>
                  </label>
                </div>
              </div>

              {/* Row 3: Birthday or Adoption Date Toggle */}
              <div className="space-y-3">
                <div className="flex flex-col gap-2 sm:flex-row sm:items-center sm:justify-between">
                  <label
                    htmlFor="dog-date"
                    className="text-sm font-medium text-[#3A2F2A]"
                  >
                    {form.isAdoptionDate
                      ? UI_COPY.adoptionDateLabel[lang]
                      : UI_COPY.birthDateLabel[lang]}{' '}
                    <span className="text-[#D97757]">*</span>
                  </label>

                  <label className="inline-flex min-h-[40px] items-center gap-2 text-xs font-medium text-[#70625A] cursor-pointer select-none">
                    <input
                      type="checkbox"
                      checked={form.isAdoptionDate}
                      onChange={(e) =>
                        setForm((prev) => ({ ...prev, isAdoptionDate: e.target.checked }))
                      }
                      className="h-4 w-4 accent-[#D97757] rounded"
                    />
                    <span>{UI_COPY.unknownBirthToggle[lang]}</span>
                  </label>
                </div>

                <input
                  id="dog-date"
                  type="date"
                  required
                  max="2030-12-31"
                  value={form.date}
                  onChange={(e) => {
                    setForm((prev) => ({ ...prev, date: e.target.value }));
                    if (errorMsg) setErrorMsg('');
                  }}
                  className="block min-h-[46px] w-full rounded-xl border border-[#3A2F2A]/15 bg-[#F7F6F2]/70 px-4 py-2.5 text-[15px] text-[#3A2F2A] tabular-nums transition-colors focus:border-[#D97757] focus:bg-[#FDFCFA] focus:outline-none"
                />

                {form.isAdoptionDate && (
                  <p
                    role="status"
                    className="rounded-xl bg-[#F9EDE8] px-4 py-3 text-sm font-medium text-[#8C452C]"
                  >
                    {UI_COPY.adoptionWarmNotice[lang]}
                  </p>
                )}
              </div>

              {/* Row 4: Local-only Dog Photo Upload */}
              <div className="border-t border-[#3A2F2A]/8 pt-5">
                <span className="block text-sm font-medium text-[#3A2F2A]">
                  {UI_COPY.photoLabel[lang]}
                </span>
                <div className="mt-3 flex items-center gap-4">
                  <div className="relative flex h-16 w-16 shrink-0 items-center justify-center overflow-hidden rounded-full border-2 border-[#D97757]/50 bg-[#EFECE4]">
                    {photoDataUrl ? (
                      <img
                        src={photoDataUrl}
                        alt={
                          lang === 'ko'
                            ? '첨부한 반려견 원형 미리보기'
                            : 'Uploaded pup circular preview'
                        }
                        className="h-full w-full object-cover"
                      />
                    ) : (
                      <Camera className="h-6 w-6 text-[#70625A]" aria-hidden="true" />
                    )}
                  </div>

                  <div className="min-w-0 flex-1">
                    <div className="flex flex-wrap items-center gap-2.5">
                      <input
                        ref={fileInputRef}
                        type="file"
                        accept="image/*"
                        onChange={handlePhotoSelect}
                        className="sr-only"
                        id="dog-photo-input"
                      />
                      <button
                        type="button"
                        onClick={() => fileInputRef.current?.click()}
                        className="min-h-[40px] rounded-xl border border-[#3A2F2A]/15 bg-[#F7F6F2] px-4 py-2 text-xs font-semibold text-[#3A2F2A] transition-colors hover:border-[#D97757]/50 hover:text-[#D97757] whitespace-nowrap cursor-pointer"
                      >
                        {photoDataUrl
                          ? UI_COPY.photoChangeBtn[lang]
                          : UI_COPY.photoUploadBtn[lang]}
                      </button>

                      {photoDataUrl && (
                        <button
                          type="button"
                          onClick={() => {
                            onPhotoChange(null);
                            if (fileInputRef.current) fileInputRef.current.value = '';
                          }}
                          className="inline-flex min-h-[40px] items-center gap-1.5 rounded-xl px-3 py-2 text-xs font-medium text-[#70625A] transition-colors hover:text-[#3A2F2A] whitespace-nowrap cursor-pointer"
                        >
                          <Trash2 className="h-3.5 w-3.5" aria-hidden="true" />
                          <span>{UI_COPY.photoRemoveBtn[lang]}</span>
                        </button>
                      )}
                    </div>
                    <p className="mt-2 text-xs font-medium leading-relaxed text-[#70625A]">
                      {UI_COPY.photoHint[lang]}
                    </p>
                    <p className="mt-0.5 text-[11px] leading-relaxed text-[#70625A]/80">
                      {UI_COPY.photoCardHint[lang]}
                    </p>
                  </div>
                </div>
              </div>

              {/* Optional Details Section */}
              <div className="border-t border-[#3A2F2A]/8 pt-5 space-y-5">
                <p className="text-xs font-semibold tracking-wide text-[#70625A]">
                  {UI_COPY.optionalDivider[lang]}
                </p>

                {/* Trait keyword single select */}
                <div>
                  <span className="block text-sm font-medium text-[#3A2F2A]">
                    {UI_COPY.traitLabel[lang]}
                  </span>
                  <div className="mt-2.5 grid grid-cols-2 gap-2.5 sm:grid-cols-4">
                    {TRAIT_OPTIONS.map((trait) => {
                      const active = form.trait === trait.id;
                      return (
                        <button
                          key={trait.id}
                          type="button"
                          onClick={() => toggleTrait(trait.id)}
                          aria-pressed={active}
                          className={`flex min-h-[44px] items-center justify-center gap-1.5 rounded-xl border px-3 py-2 text-sm font-medium transition-colors whitespace-nowrap cursor-pointer ${
                            active
                              ? 'border-[#D97757] bg-[#F9EDE8] text-[#B85231]'
                              : 'border-[#3A2F2A]/12 bg-[#F7F6F2]/70 text-[#3A2F2A] hover:border-[#3A2F2A]/30'
                          }`}
                        >
                          {active && <Check className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />}
                          <span>{trait.label[lang]}</span>
                        </button>
                      );
                    })}
                  </div>
                </div>

                {/* Birth time & Guardian birthday */}
                <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
                  <div>
                    <label
                      htmlFor="dog-birth-time"
                      className="block text-sm font-medium text-[#3A2F2A]"
                    >
                      {UI_COPY.birthTimeLabel[lang]}
                    </label>
                    <select
                      id="dog-birth-time"
                      value={form.birthTime}
                      onChange={(e) =>
                        setForm((prev) => ({
                          ...prev,
                          birthTime: e.target.value as BirthTimeSlot,
                        }))
                      }
                      className="mt-2 block min-h-[46px] w-full rounded-xl border border-[#3A2F2A]/15 bg-[#F7F6F2]/70 px-3.5 py-2.5 text-sm text-[#3A2F2A] focus:border-[#D97757] focus:bg-[#FDFCFA] focus:outline-none"
                    >
                      {BIRTH_TIME_OPTIONS.map((slot) => (
                        <option key={slot.id} value={slot.id}>
                          {slot.label[lang]}
                        </option>
                      ))}
                    </select>
                  </div>

                  <div>
                    <label
                      htmlFor="owner-birthdate"
                      className="block text-sm font-medium text-[#3A2F2A]"
                    >
                      {UI_COPY.ownerDateLabel[lang]}
                    </label>
                    <input
                      id="owner-birthdate"
                      type="date"
                      max="2026-12-31"
                      value={form.ownerBirthDate}
                      onChange={(e) =>
                        setForm((prev) => ({ ...prev, ownerBirthDate: e.target.value }))
                      }
                      className="mt-2 block min-h-[46px] w-full rounded-xl border border-[#3A2F2A]/15 bg-[#F7F6F2]/70 px-4 py-2.5 text-sm text-[#3A2F2A] tabular-nums focus:border-[#D97757] focus:bg-[#FDFCFA] focus:outline-none"
                    />
                  </div>
                </div>
              </div>

              {errorMsg && (
                <p
                  role="alert"
                  className="rounded-xl border border-[#D97757]/40 bg-[#F9EDE8] px-4 py-3 text-sm font-medium text-[#9F3F20]"
                >
                  {errorMsg}
                </p>
              )}

              <div className="pt-2">
                <button
                  type="submit"
                  className="flex min-h-[52px] w-full items-center justify-center rounded-2xl bg-[#D97757] px-6 py-3.5 text-base font-semibold text-[#FDFCFA] transition-colors hover:bg-[#C26040] active:scale-[0.99] whitespace-nowrap cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#3A2F2A]"
                >
                  {UI_COPY.submitSaju[lang]}
                </button>
                <p
                  data-testid="form-privacy-line"
                  className="mt-3 text-center text-xs leading-relaxed text-[#70625A]"
                >
                  {UI_COPY.formPrivacyLine[lang]}
                </p>
              </div>
            </div>
          </form>
        </div>
      </div>
    </section>
  );
}
