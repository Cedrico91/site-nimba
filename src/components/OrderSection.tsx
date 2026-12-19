import { useState, type FormEvent } from 'react';
import { Check, Copy, Mail, RotateCcw } from 'lucide-react';
import {
  calculateTotal,
  FINISH_LIST,
  FINISHES,
  formatPriceEur,
  IMAGES,
  PACK_PRICE,
  VERSIONS,
  type DroneVersion,
  type FinishKey,
  type PackOption,
} from '../data/nimbaero';
import { StudioImage } from './StudioImage';

interface OrderSectionProps {
  version: DroneVersion;
  pack: PackOption;
  finish: FinishKey;
  onChangeVersion: (version: DroneVersion) => void;
  onChangePack: (pack: PackOption) => void;
  onChangeFinish: (finish: FinishKey) => void;
}

interface SubmittedOrder {
  reference: string;
  version: DroneVersion;
  pack: PackOption;
  finishName: string;
  total: string;
  name: string;
  email: string;
  message: string;
}

export function OrderSection({
  version,
  pack,
  finish,
  onChangeVersion,
  onChangePack,
  onChangeFinish,
}: OrderSectionProps) {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [message, setMessage] = useState('');
  const [error, setError] = useState<string | null>(null);
  const [submitted, setSubmitted] = useState<SubmittedOrder | null>(null);
  const [copied, setCopied] = useState(false);

  const finishItem = FINISHES[finish];
  const total = calculateTotal(version, pack);
  const formattedTotal = formatPriceEur(total);

  const handleSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const trimmedName = name.trim();
    const trimmedEmail = email.trim();

    if (!trimmedName || !trimmedEmail || !trimmedEmail.includes('@')) {
      setError('Veuillez renseigner votre nom complet et une adresse e-mail valide.');
      return;
    }

    setError(null);
    const refNumber = `NMB-2026-${String(Date.now()).slice(-4)}`;
    const record: SubmittedOrder = {
      reference: refNumber,
      version,
      pack,
      finishName: finishItem.name,
      total: formattedTotal,
      name: trimmedName,
      email: trimmedEmail,
      message: message.trim(),
    };
    setSubmitted(record);
    try {
      window.localStorage.setItem('nimbaero_last_inquiry', JSON.stringify(record));
    } catch {
      // Ignore storage errors in restricted contexts
    }
  };

  const buildSummaryText = (order: SubmittedOrder) => {
    const lines = [
      `Référence : ${order.reference}`,
      `Configuration : ${order.version}`,
      `Pack : ${order.pack}`,
      `Finition : ${order.finishName}`,
      `Estimation indicative : ${order.total}`,
      `Client : ${order.name} (${order.email})`,
    ];
    if (order.message) lines.push(`Message : ${order.message}`);
    return lines.join('\n');
  };

  const handleCopy = async () => {
    if (!submitted) return;
    try {
      await navigator.clipboard.writeText(buildSummaryText(submitted));
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2200);
    } catch {
      setCopied(false);
    }
  };

  const mailtoHref = submitted
    ? `mailto:contact@nimbaero.com?subject=${encodeURIComponent(
        `Demande Nimbaero ${submitted.reference} — ${submitted.version}`
      )}&body=${encodeURIComponent(buildSummaryText(submitted))}`
    : 'mailto:contact@nimbaero.com';

  return (
    <section id="commander" className="bg-surface py-20 lg:py-24 border-b border-outline-variant">
      <div className="max-w-7xl mx-auto px-5 sm:px-8 grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-start">
        <div className="lg:col-span-5 flex flex-col gap-6">
          <div className="rounded-xl overflow-hidden border border-outline-variant bg-[#020202]">
            <StudioImage
              src={IMAGES.studioHero}
              alt={`Nimbaero finition ${finishItem.name} prêt à être commandé`}
              className={`w-full aspect-video object-cover transition-[filter] duration-300 ${finishItem.filterClass}`}
            />
          </div>

          <div className="flex flex-col gap-2">
            <h2 className="font-display text-display-lg-mobile md:text-display-lg text-on-surface">
              Commander
            </h2>
            <p className="font-body text-body-lg text-on-surface-variant text-pretty">
              46 min de vol, caméra 6K sur nacelle 3 axes, 895 g pliés. À partir de 1 190 € (à confirmer).
            </p>
          </div>

          <div className="pt-4 border-t border-outline-variant flex items-baseline justify-between gap-4">
            <div className="min-w-0">
              <p className="font-label text-label-sm text-on-surface-variant">
                Total estimé (à confirmer)
              </p>
              <p className="font-body text-body-md text-on-surface truncate mt-0.5">
                {version} · {pack} · {finishItem.name}
              </p>
            </div>
            <p className="font-display text-headline-lg text-on-surface tabular-nums shrink-0">
              {formattedTotal}
            </p>
          </div>
        </div>

        <div className="lg:col-span-7 rounded-xl border border-outline-variant bg-surface-container-low p-6 lg:p-8">
          {submitted ? (
            <div className="flex flex-col gap-6" role="status">
              <div className="flex items-start justify-between gap-4 border-b border-outline-variant pb-5">
                <div>
                  <p className="font-label text-label-sm text-on-surface-variant tabular-nums">
                    Récapitulatif · {submitted.reference}
                  </p>
                  <h3 className="font-headline text-headline-md font-medium text-on-surface mt-1">
                    Demande préparée pour {submitted.name}
                  </h3>
                </div>
                <span className="inline-flex items-center justify-center w-9 h-9 rounded-full bg-primary text-on-primary shrink-0">
                  <Check className="w-5 h-5" aria-hidden="true" />
                </span>
              </div>

              <dl className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-body-md">
                <div>
                  <dt className="text-label-sm text-on-surface-variant">Version</dt>
                  <dd className="text-on-surface font-medium mt-0.5">{submitted.version}</dd>
                </div>
                <div>
                  <dt className="text-label-sm text-on-surface-variant">Pack</dt>
                  <dd className="text-on-surface font-medium mt-0.5">{submitted.pack}</dd>
                </div>
                <div>
                  <dt className="text-label-sm text-on-surface-variant">Finition</dt>
                  <dd className="text-on-surface font-medium mt-0.5">{submitted.finishName}</dd>
                </div>
                <div>
                  <dt className="text-label-sm text-on-surface-variant">Estimation indicative</dt>
                  <dd className="text-on-surface font-medium tabular-nums mt-0.5">
                    {submitted.total}
                  </dd>
                </div>
                <div className="sm:col-span-2">
                  <dt className="text-label-sm text-on-surface-variant">Adresse e-mail</dt>
                  <dd className="text-on-surface font-medium mt-0.5">{submitted.email}</dd>
                </div>
                {submitted.message && (
                  <div className="sm:col-span-2">
                    <dt className="text-label-sm text-on-surface-variant">Message</dt>
                    <dd className="text-on-surface mt-0.5 text-pretty">{submitted.message}</dd>
                  </div>
                )}
              </dl>

              <p className="font-label text-label-sm text-on-surface-variant pt-2 border-t border-outline-variant">
                Aucun paiement effectué dans cette maquette. Vous pouvez ouvrir votre messagerie pour transmettre ce récapitulatif à contact@nimbaero.com.
              </p>

              <div className="flex flex-wrap items-center gap-3">
                <a
                  href={mailtoHref}
                  className="inline-flex items-center justify-center gap-2 rounded-full bg-primary text-on-primary px-6 py-2.5 font-label text-label-lg font-medium hover:bg-on-surface transition-colors whitespace-nowrap"
                >
                  <Mail className="w-4 h-4" aria-hidden="true" />
                  <span>Ouvrir l'e-mail</span>
                </a>
                <button
                  type="button"
                  onClick={handleCopy}
                  className="inline-flex items-center justify-center gap-2 rounded-full border border-outline-variant bg-surface-container text-on-surface px-5 py-2.5 font-label text-label-lg font-medium hover:bg-surface-container-high transition-colors whitespace-nowrap"
                >
                  {copied ? (
                    <>
                      <Check className="w-4 h-4" aria-hidden="true" />
                      <span>Copié</span>
                    </>
                  ) : (
                    <>
                      <Copy className="w-4 h-4" aria-hidden="true" />
                      <span>Copier le résumé</span>
                    </>
                  )}
                </button>
                <button
                  type="button"
                  onClick={() => setSubmitted(null)}
                  className="inline-flex items-center justify-center gap-2 px-4 py-2.5 font-label text-label-lg text-on-surface-variant hover:text-on-surface transition-colors whitespace-nowrap"
                >
                  <RotateCcw className="w-4 h-4" aria-hidden="true" />
                  <span>Modifier</span>
                </button>
              </div>
            </div>
          ) : (
            <form onSubmit={handleSubmit} noValidate className="flex flex-col gap-6">
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                <label className="flex flex-col gap-1.5">
                  <span className="font-label text-label-lg font-medium text-on-surface">
                    Version
                  </span>
                  <select
                    value={version}
                    onChange={(e) => onChangeVersion(e.target.value as DroneVersion)}
                    className="rounded-lg border border-outline-variant bg-surface-container px-3.5 py-2.5 font-body text-body-md text-on-surface focus:border-primary focus:outline-none"
                  >
                    {VERSIONS.map((v) => (
                      <option key={v.id} value={v.id}>
                        {v.id} ({formatPriceEur(v.price)})
                      </option>
                    ))}
                  </select>
                </label>

                <label className="flex flex-col gap-1.5">
                  <span className="font-label text-label-lg font-medium text-on-surface">
                    Pack
                  </span>
                  <select
                    value={pack}
                    onChange={(e) => onChangePack(e.target.value as PackOption)}
                    className="rounded-lg border border-outline-variant bg-surface-container px-3.5 py-2.5 font-body text-body-md text-on-surface focus:border-primary focus:outline-none"
                  >
                    <option value="Essentiel">Essentiel (inclus)</option>
                    <option value="Pack complet">
                      Pack complet (+ {formatPriceEur(PACK_PRICE)})
                    </option>
                  </select>
                </label>

                <label className="flex flex-col gap-1.5">
                  <span className="font-label text-label-lg font-medium text-on-surface">
                    Finition
                  </span>
                  <select
                    value={finish}
                    onChange={(e) => onChangeFinish(e.target.value as FinishKey)}
                    className="rounded-lg border border-outline-variant bg-surface-container px-3.5 py-2.5 font-body text-body-md text-on-surface focus:border-primary focus:outline-none"
                  >
                    {FINISH_LIST.map((f) => (
                      <option key={f.key} value={f.key}>
                        {f.name}
                      </option>
                    ))}
                  </select>
                </label>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <label className="flex flex-col gap-1.5">
                  <span className="font-label text-label-lg font-medium text-on-surface">
                    Nom complet
                  </span>
                  <input
                    type="text"
                    required
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    placeholder="Camille Laurent"
                    className="w-full rounded-lg border border-outline-variant bg-surface-container px-3.5 py-2.5 font-body text-body-md text-on-surface placeholder:text-outline focus:border-primary focus:outline-none"
                  />
                </label>

                <label className="flex flex-col gap-1.5">
                  <span className="font-label text-label-lg font-medium text-on-surface">
                    Adresse e-mail
                  </span>
                  <div className="relative flex items-center">
                    <Mail
                      aria-hidden="true"
                      className="w-4 h-4 text-outline absolute left-3.5 pointer-events-none"
                    />
                    <input
                      type="email"
                      required
                      inputMode="email"
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      placeholder="vous@exemple.fr"
                      className="w-full rounded-lg border border-outline-variant bg-surface-container pl-10 pr-3.5 py-2.5 font-body text-body-md text-on-surface placeholder:text-outline focus:border-primary focus:outline-none"
                    />
                  </div>
                </label>
              </div>

              <label className="flex flex-col gap-1.5">
                <span className="font-label text-label-lg font-medium text-on-surface">
                  Message ou précision (facultatif)
                </span>
                <textarea
                  rows={3}
                  value={message}
                  onChange={(e) => setMessage(e.target.value)}
                  placeholder="Questions sur la disponibilité ou la livraison..."
                  className="w-full rounded-lg border border-outline-variant bg-surface-container px-3.5 py-2.5 font-body text-body-md text-on-surface placeholder:text-outline focus:border-primary focus:outline-none resize-y"
                />
              </label>

              {error && (
                <p role="alert" className="font-body text-body-md text-error">
                  {error}
                </p>
              )}

              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pt-2">
                <p className="font-label text-label-sm text-on-surface-variant text-pretty max-w-sm">
                  Maquette : aucun paiement en ligne. Prépare un e-mail récapitulatif vers contact@nimbaero.com.
                </p>
                <button
                  type="submit"
                  className="inline-flex items-center justify-center rounded-full bg-primary text-on-primary px-7 py-2.5 font-label text-label-lg font-medium transition-colors duration-150 hover:bg-on-surface whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary"
                >
                  Envoyer la demande
                </button>
              </div>
            </form>
          )}
        </div>
      </div>
    </section>
  );
}
