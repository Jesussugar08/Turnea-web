import { useRef, useState } from 'react';
import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query';
import { fetchClinicBranding, saveClinicBranding } from '../../lib/api';
import { ApiError } from '../../lib/apiClient';
import { brandStyle, HEX_COLOR, isReadableBrandColor, TURNEA_GREEN } from '../../lib/brand';
import { LOGO_ACCEPT, LogoError, prepareLogo } from '../../lib/logoImage';
import type { ClinicBranding, PlatformClinic } from '../../lib/types';
import { es } from '../../i18n/es';
import { Button } from '../../components/Button';
import { Wordmark } from '../../components/Wordmark';
import { ErrorBlock, LoadingBlock } from '../admin/ui';

const t = es.platform;

/** The clinic's colour and logo on its booking page. Only Turnea sets them. */
export function BrandingEditor({
  clinic,
  onClose,
  onSaved,
}: {
  clinic: PlatformClinic;
  onClose: () => void;
  onSaved: () => void;
}) {
  const branding = useQuery({
    queryKey: ['platform', 'branding', clinic.id],
    queryFn: () => fetchClinicBranding(clinic.id),
    gcTime: 0,
  });

  return (
    <section
      aria-labelledby={`branding-${clinic.id}`}
      className="mt-3 border-l-4 border-border py-1 pl-3"
    >
      <h3 id={`branding-${clinic.id}`} className="text-lg font-semibold">
        {t.brandingTitle}
      </h3>
      <p className="text-muted-foreground">{t.brandingHint}</p>
      {branding.isLoading ? (
        <LoadingBlock />
      ) : branding.isError || !branding.data ? (
        <ErrorBlock onRetry={() => branding.refetch()} />
      ) : (
        <BrandingForm clinic={clinic} initial={branding.data} onClose={onClose} onSaved={onSaved} />
      )}
    </section>
  );
}

function BrandingForm({
  clinic,
  initial,
  onClose,
  onSaved,
}: {
  clinic: PlatformClinic;
  initial: ClinicBranding;
  onClose: () => void;
  onSaved: () => void;
}) {
  const queryClient = useQueryClient();
  const fileRef = useRef<HTMLInputElement>(null);
  const [color, setColor] = useState(initial.brandColor ?? '');
  const [logo, setLogo] = useState(initial.logo);
  const [logoChanged, setLogoChanged] = useState(false);
  const [logoError, setLogoError] = useState<string | null>(null);
  const [reading, setReading] = useState(false);
  const [saved, setSaved] = useState(false);

  const typed = color.trim().toLowerCase();
  const brandColor = typed === '' ? null : typed;
  const colorProblem =
    brandColor === null
      ? null
      : !HEX_COLOR.test(brandColor)
        ? t.colorInvalid
        : !isReadableBrandColor(brandColor)
          ? t.colorUnreadable
          : null;

  const save = useMutation({
    mutationFn: () =>
      saveClinicBranding(clinic.id, { brandColor, ...(logoChanged ? { logo } : {}) }),
    onSuccess: () => {
      setSaved(true);
      setLogoChanged(false);
      void queryClient.invalidateQueries({ queryKey: ['platform', 'branding', clinic.id] });
      onSaved();
    },
  });

  const changed = () => {
    setSaved(false);
    save.reset();
  };

  const pickFile = async (file: File | undefined) => {
    if (!file) return;
    changed();
    setLogoError(null);
    setReading(true);
    try {
      setLogo(await prepareLogo(file));
      setLogoChanged(true);
    } catch (err) {
      setLogoError(
        err instanceof LogoError && err.reason === 'size' ? t.logoErrorSize : t.logoErrorType,
      );
    } finally {
      setReading(false);
      if (fileRef.current) fileRef.current.value = '';
    }
  };

  const colorId = `brand-color-${clinic.id}`;
  const saveError =
    save.error instanceof ApiError && save.error.status === 400
      ? save.error.message
      : save.error
        ? t.actionError
        : null;

  return (
    <div className="mt-4 grid grid-cols-1 gap-6 lg:grid-cols-2">
      <div className="flex flex-col gap-5">
        <div>
          <p className="font-semibold">{t.logoLabel}</p>
          <p className="text-sm text-muted-foreground">{t.logoHint}</p>
          {!logo && <p className="mt-1">{t.logoNone}</p>}
          <input
            ref={fileRef}
            type="file"
            accept={LOGO_ACCEPT}
            hidden
            onChange={(e) => void pickFile(e.target.files?.[0])}
          />
          <div className="mt-2 flex flex-wrap gap-2">
            <Button
              size="sm"
              variant="secondary"
              disabled={reading || save.isPending}
              onClick={() => fileRef.current?.click()}
            >
              {logo ? t.logoChange : t.logoPick}
            </Button>
            {logo && (
              <Button
                size="sm"
                variant="ghost"
                disabled={reading || save.isPending}
                onClick={() => {
                  changed();
                  setLogo(null);
                  setLogoChanged(true);
                  setLogoError(null);
                }}
              >
                {t.logoRemove}
              </Button>
            )}
          </div>
          {logoError && (
            <p role="alert" className="mt-1 font-semibold text-destructive">
              {logoError}
            </p>
          )}
        </div>

        <div>
          <label htmlFor={colorId} className="font-semibold">
            {t.colorLabel}
          </label>
          <p id={`${colorId}-hint`} className="text-sm text-muted-foreground">
            {t.colorHint}
          </p>
          <div className="mt-2 flex flex-wrap items-center gap-2">
            <input
              type="color"
              aria-label={t.colorPicker}
              value={brandColor && HEX_COLOR.test(brandColor) ? brandColor : TURNEA_GREEN}
              onChange={(e) => {
                changed();
                setColor(e.target.value);
              }}
              className="h-11 w-14 cursor-pointer rounded-btn border border-input bg-card p-1"
            />
            <input
              id={colorId}
              type="text"
              inputMode="text"
              autoComplete="off"
              spellCheck={false}
              placeholder={TURNEA_GREEN.toUpperCase()}
              value={color.toUpperCase()}
              onChange={(e) => {
                changed();
                setColor(e.target.value);
              }}
              aria-describedby={`${colorId}-hint${colorProblem ? ` ${colorId}-error` : ''}`}
              aria-invalid={colorProblem ? true : undefined}
              className="input w-36 font-mono uppercase"
            />
            {brandColor !== null && (
              <Button
                size="sm"
                variant="ghost"
                onClick={() => {
                  changed();
                  setColor('');
                }}
              >
                {t.colorTurnea}
              </Button>
            )}
          </div>
          {colorProblem && (
            <p id={`${colorId}-error`} className="mt-1 font-semibold text-destructive">
              {colorProblem}
            </p>
          )}
        </div>
      </div>

      <div>
        <p className="font-semibold">{t.preview}</p>
        <BookingPreview
          name={clinic.name}
          logo={logo}
          brandColor={colorProblem ? null : brandColor}
        />
      </div>

      <div className="lg:col-span-2">
        <div className="flex flex-wrap gap-2">
          <Button
            size="sm"
            disabled={Boolean(colorProblem) || reading || save.isPending}
            onClick={() => save.mutate()}
          >
            {t.brandingSave}
          </Button>
          <Button size="sm" variant="secondary" disabled={save.isPending} onClick={onClose}>
            {t.close}
          </Button>
        </div>
        <div aria-live="polite">
          {saved && <p className="mt-2 font-semibold text-primary">{t.brandingSaved}</p>}
        </div>
        {saveError && (
          <p role="alert" className="mt-2 font-semibold text-destructive">
            {saveError}
          </p>
        )}
      </div>
    </div>
  );
}

/** A small copy of the booking page's top and its main controls. */
function BookingPreview({
  name,
  logo,
  brandColor,
}: {
  name: string;
  logo: string | null;
  brandColor: string | null;
}) {
  return (
    <div
      style={brandStyle(brandColor)}
      className="mt-2 overflow-hidden rounded-sheet border border-border bg-background"
    >
      {logo ? (
        <div className="flex items-center gap-3 border-b-4 border-primary bg-card px-4 py-3">
          <img src={logo} alt="" className="h-10 w-auto max-w-[50%] shrink-0 object-contain" />
          <span className="min-w-0 font-semibold leading-tight">{name}</span>
        </div>
      ) : (
        <div className="flex items-center justify-between gap-3 bg-primary px-4 py-3 text-primary-foreground">
          <Wordmark className="shrink-0 text-xl" />
          <span className="min-w-0 text-right font-semibold leading-tight">{name}</span>
        </div>
      )}
      <div className="flex flex-wrap items-center gap-3 p-4">
        <span className="rounded-btn border-2 border-primary bg-primary-soft px-3 py-2 font-semibold text-primary">
          {es.platform.previewChoice}
        </span>
        <span className="inline-flex min-h-10 items-center rounded-btn bg-primary px-4 font-semibold text-primary-foreground">
          {es.platform.previewButton}
        </span>
      </div>
    </div>
  );
}
