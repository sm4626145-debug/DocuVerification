import Link from 'next/link'
import {
  ArrowDown,
  ArrowRight,
  BadgeCheck,
  Building2,
  Check,
  ChevronRight,
  FileCheck2,
  Fingerprint,
  LockKeyhole,
  QrCode,
  ScanLine,
  Shield,
  ShieldCheck,
  Sparkles,
  Workflow,
} from 'lucide-react'
import Brand from './Brand'

const features = [
  {
    icon: QrCode,
    title: 'QR code verification',
    text: 'Scan a certificate or enter its unique ID to get a clear answer in seconds.',
  },
  {
    icon: Fingerprint,
    title: 'Digital signature proof',
    text: 'Validate issuer signatures and certificate integrity against trusted records.',
  },
  {
    icon: ScanLine,
    title: 'Tampering indicators',
    text: 'Surface visual anomalies as additional risk signals, never as the source of truth.',
  },
  {
    icon: Building2,
    title: 'Trusted institutions',
    text: 'Know who issued a document and whether the institution is verified.',
  },
  {
    icon: Workflow,
    title: 'Transparent history',
    text: 'Keep a clear record of verification activity and its supporting checks.',
  },
  {
    icon: LockKeyhole,
    title: 'Secure by design',
    text: 'Privacy-minded workflows protect sensitive records at every step.',
  },
]

export default function LandingPage() {
  return (
    <main className="overflow-hidden bg-white text-slate-900">
      <header className="relative z-10 border-b border-slate-100 bg-white/90 backdrop-blur">
        <div className="mx-auto flex h-[76px] max-w-7xl items-center justify-between px-5 sm:px-8">
          <Brand />
          <nav
            className="hidden items-center gap-8 text-[13px] font-medium text-slate-600 lg:flex"
            aria-label="Main navigation"
          >
            <a className="transition hover:text-blue-700" href="#home">
              Home
            </a>
            <a className="transition hover:text-blue-700" href="#how-it-works">
              How it works
            </a>
            <a className="transition hover:text-blue-700" href="#features">
              Features
            </a>
            <a className="transition hover:text-blue-700" href="#institutions">
              For institutions
            </a>
            <a className="transition hover:text-blue-700" href="#about">
              About us
            </a>
          </nav>
          <div className="flex items-center gap-3">
            <Link
              href="/login"
              className="hidden px-3 py-2 text-sm font-semibold text-slate-600 transition hover:text-blue-700 sm:inline-flex"
            >
              Log in
            </Link>
            <Link
              href="/register"
              className="inline-flex items-center gap-2 rounded-lg bg-[#142B4A] px-4 py-2.5 text-sm font-semibold text-white shadow-sm transition hover:bg-blue-800"
            >
              Get started <ArrowRight size={15} />
            </Link>
          </div>
        </div>
      </header>

      <section id="home" className="relative isolate">
        <div className="pointer-events-none absolute -right-44 top-2 h-[550px] w-[550px] rounded-full bg-blue-50 blur-3xl" />
        <div className="mx-auto grid max-w-7xl items-center gap-14 px-5 pb-20 pt-14 sm:px-8 md:pb-28 md:pt-20 lg:grid-cols-[1.02fr_.98fr] lg:gap-16">
          <div className="relative z-[1] max-w-[610px]">
            <div className="mb-7 inline-flex items-center gap-2 rounded-full border border-blue-100 bg-blue-50/80 px-3 py-1.5 text-xs font-semibold text-blue-800">
              <span className="size-1.5 rounded-full bg-teal-500" /> Trust, verified.
            </div>
            <h1 className="text-[42px] font-semibold leading-[1.09] tracking-[-.045em] text-[#142B4A] sm:text-6xl lg:text-[64px]">
              Trust every document. <span className="text-blue-600">Verify every identity.</span>
            </h1>
            <p className="mt-6 max-w-[540px] text-base leading-7 text-slate-600 sm:text-[17px]">
              A smarter, more secure way to verify academic certificates and official documents with
              cryptographic signatures, trusted issuer records, and QR codes.
            </p>
            <div className="mt-8 flex flex-col gap-3 sm:flex-row">
              <Link
                href="/verify"
                className="inline-flex h-12 items-center justify-center gap-2 rounded-lg bg-blue-600 px-5 text-sm font-semibold text-white shadow-[0_8px_20px_rgba(37,99,235,.2)] transition hover:-translate-y-0.5 hover:bg-blue-700"
              >
                <ScanLine size={17} /> Verify a document <ArrowRight size={15} />
              </Link>
              <Link
                href="/register"
                className="inline-flex h-12 items-center justify-center gap-2 rounded-lg border border-slate-200 bg-white px-5 text-sm font-semibold text-[#142B4A] transition hover:border-blue-200 hover:bg-blue-50/60"
              >
                Register your institution <ChevronRight size={16} />
              </Link>
            </div>
            <div className="mt-8 flex items-center gap-3 text-xs text-slate-500">
              <div className="flex -space-x-2">
                {['A', 'M', 'J'].map((initial, index) => (
                  <span
                    key={initial}
                    className={`grid size-8 place-items-center rounded-full border-2 border-white text-[10px] font-bold text-white ${['bg-blue-500', 'bg-teal-600', 'bg-indigo-500'][index]}`}
                  >
                    {initial}
                  </span>
                ))}
              </div>
              <span>
                <strong className="text-slate-700">Trusted checks, made simple.</strong>
                <br />
                Built for institutions and the people who rely on them.
              </span>
            </div>
          </div>
          <div className="relative mx-auto w-full max-w-[550px]">
            <div className="absolute inset-5 rounded-[32px] bg-blue-100/50 blur-2xl" />
            <div className="relative rounded-[27px] border border-blue-100/80 bg-gradient-to-br from-[#f4f8ff] via-white to-[#effaf9] p-5 shadow-[0_22px_70px_rgba(31,73,125,.13)] sm:p-8">
              <div className="absolute -left-6 top-[26%] hidden items-center gap-2 rounded-xl border border-slate-100 bg-white px-3 py-2.5 shadow-lg sm:flex">
                <span className="grid size-8 place-items-center rounded-lg bg-teal-50 text-teal-600">
                  <ShieldCheck size={19} />
                </span>
                <span>
                  <span className="block text-[11px] font-bold text-slate-800">
                    Verified issuer
                  </span>
                  <span className="text-[10px] text-slate-500">Signature is valid</span>
                </span>
              </div>
              <div className="absolute -right-4 bottom-[18%] hidden items-center gap-2 rounded-xl border border-slate-100 bg-white px-3 py-2.5 shadow-lg sm:flex">
                <span className="grid size-8 place-items-center rounded-lg bg-blue-50 text-blue-600">
                  <QrCode size={19} />
                </span>
                <span>
                  <span className="block text-[11px] font-bold text-slate-800">Instant result</span>
                  <span className="text-[10px] text-slate-500">Certificate DV-2024</span>
                </span>
              </div>
              <div className="mx-auto max-w-[390px] rounded-2xl border border-slate-200/80 bg-white px-6 py-7 shadow-[0_5px_20px_rgba(15,23,42,.05)] sm:px-8">
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-2.5">
                    <span className="grid size-9 place-items-center rounded-lg bg-[#142B4A] text-white">
                      <Building2 size={18} />
                    </span>
                    <span>
                      <span className="block text-[10px] font-bold text-[#142B4A]">
                        NORTHSTAR UNIVERSITY
                      </span>
                      <span className="block text-[9px] tracking-wide text-slate-400">
                        EST. 1894 · VERIFIED ISSUER
                      </span>
                    </span>
                  </div>
                  <BadgeCheck className="text-teal-600" size={25} />
                </div>
                <div className="mt-8 text-center">
                  <p className="text-[9px] font-bold uppercase tracking-[.22em] text-blue-600">
                    Certificate of achievement
                  </p>
                  <h2 className="mt-3 font-serif text-[27px] italic text-[#142B4A]">
                    Bachelor of Science
                  </h2>
                  <p className="mt-2 text-xs text-slate-500">This certifies that</p>
                  <p className="mt-1 text-[21px] font-semibold tracking-tight text-slate-800">
                    Amelia Morgan
                  </p>
                  <p className="mx-auto mt-2 max-w-[230px] text-[10px] leading-4 text-slate-500">
                    has successfully completed all requirements with distinction.
                  </p>
                </div>
                <div className="mt-7 flex items-end justify-between border-t border-dashed border-slate-200 pt-4">
                  <div>
                    <p className="text-[9px] uppercase tracking-wider text-slate-400">
                      Document ID
                    </p>
                    <p className="mt-1 font-mono text-[11px] font-semibold text-slate-700">
                      DV-2024-084291
                    </p>
                  </div>
                  <div
                    className="grid grid-cols-5 gap-[2px] rounded border border-slate-100 p-1.5"
                    aria-label="QR code illustration"
                  >
                    {Array.from({ length: 25 }, (_, i) => (
                      <span
                        key={i}
                        className={`size-[5px] ${[0, 1, 2, 4, 5, 7, 9, 10, 11, 12, 14, 15, 17, 18, 19, 20, 21, 23, 24].includes(i) ? 'bg-[#142B4A]' : 'bg-white'}`}
                      />
                    ))}
                  </div>
                </div>
              </div>
              <div className="mx-auto mt-4 flex max-w-[390px] items-center gap-3 rounded-xl border border-teal-100 bg-teal-50/80 p-3.5">
                <span className="grid size-9 shrink-0 place-items-center rounded-full bg-teal-100 text-teal-700">
                  <ShieldCheck size={20} />
                </span>
                <div className="min-w-0 flex-1">
                  <div className="flex items-center gap-1.5 text-xs font-bold text-teal-800">
                    <Check size={13} /> Document verified
                  </div>
                  <p className="mt-0.5 text-[10px] text-teal-700/80">
                    Signature matched trusted issuer records
                  </p>
                </div>
                <span className="rounded-md bg-white/80 px-2 py-1 text-[9px] font-semibold text-teal-700">
                  AUTHENTIC
                </span>
              </div>
            </div>
            <div className="mt-4 flex items-center justify-center gap-2 text-[11px] text-slate-500">
              <Sparkles size={13} className="text-blue-500" /> A clear result, backed by
              cryptographic proof.
            </div>
          </div>
        </div>
      </section>

      <section aria-label="Trust indicators" className="border-y border-slate-100 bg-[#f8fafc]">
        <div className="mx-auto grid max-w-7xl grid-cols-2 gap-x-5 gap-y-4 px-5 py-6 sm:grid-cols-4 sm:px-8">
          {[
            { icon: Fingerprint, label: 'Cryptographic proof' },
            { icon: QrCode, label: 'QR authentication' },
            { icon: ScanLine, label: 'Tampering indicators' },
            { icon: Building2, label: 'Verified issuers' },
          ].map(({ icon: Icon, label }) => (
            <div
              key={label}
              className="flex items-center justify-center gap-2 text-xs font-semibold text-slate-600 sm:text-sm"
            >
              <Icon size={17} className="text-blue-600" />
              {label}
            </div>
          ))}
        </div>
      </section>

      <section id="how-it-works" className="mx-auto max-w-7xl px-5 py-20 sm:px-8 sm:py-24">
        <div className="mx-auto max-w-2xl text-center">
          <p className="text-xs font-bold uppercase tracking-[.17em] text-blue-600">
            Simple by design
          </p>
          <h2 className="mt-3 text-3xl font-semibold tracking-tight text-[#142B4A] sm:text-[40px]">
            A little proof goes a long way.
          </h2>
          <p className="mt-4 text-sm leading-6 text-slate-500 sm:text-base">
            From a trusted institution to a confident decision—in three straightforward steps.
          </p>
        </div>
        <div className="mt-14 grid gap-7 md:grid-cols-3">
          {[
            {
              icon: Building2,
              n: '01',
              title: 'Institution issues',
              desc: 'An authorized institution creates a certificate and signs it with its trusted digital identity.',
            },
            {
              icon: FileCheck2,
              n: '02',
              title: 'Proof is attached',
              desc: 'Every document receives a unique ID and QR code connected to its signed issuer record.',
            },
            {
              icon: ShieldCheck,
              n: '03',
              title: 'Anyone can verify',
              desc: 'Employers and authorized verifiers check the signature and record in just a few seconds.',
            },
          ].map(({ icon: Icon, n, title, desc }) => (
            <article
              key={n}
              className="group relative rounded-2xl border border-slate-200/80 bg-white p-7 transition hover:-translate-y-1 hover:border-blue-200 hover:shadow-[0_15px_40px_rgba(20,43,74,.08)]"
            >
              <div className="flex items-center justify-between">
                <span className="grid size-12 place-items-center rounded-xl bg-blue-50 text-blue-600 transition group-hover:bg-blue-600 group-hover:text-white">
                  <Icon size={22} />
                </span>
                <span className="font-mono text-xs font-semibold text-slate-300">{n}</span>
              </div>
              <h3 className="mt-6 text-lg font-semibold text-[#142B4A]">{title}</h3>
              <p className="mt-2 text-sm leading-6 text-slate-500">{desc}</p>
            </article>
          ))}
        </div>
      </section>

      <section id="features" className="bg-[#f8fafc]">
        <div className="mx-auto max-w-7xl px-5 py-20 sm:px-8 sm:py-24">
          <div className="flex flex-col justify-between gap-5 sm:flex-row sm:items-end">
            <div className="max-w-xl">
              <p className="text-xs font-bold uppercase tracking-[.17em] text-blue-600">
                The right checks, together
              </p>
              <h2 className="mt-3 text-3xl font-semibold tracking-tight text-[#142B4A] sm:text-[40px]">
                Not just document scanning.
                <br className="hidden sm:block" /> Cryptographic trust.
              </h2>
            </div>
            <p className="max-w-sm text-sm leading-6 text-slate-500">
              AI can flag visual anomalies. Only trusted issuer records and digital signatures
              establish document authenticity.
            </p>
          </div>
          <div className="mt-12 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {features.map(({ icon: Icon, title, text }) => (
              <article
                key={title}
                className="rounded-xl border border-slate-200/80 bg-white p-6 transition hover:border-blue-200 hover:shadow-md"
              >
                <span className="grid size-10 place-items-center rounded-lg bg-blue-50 text-blue-600">
                  <Icon size={19} />
                </span>
                <h3 className="mt-5 text-[15px] font-semibold text-[#142B4A]">{title}</h3>
                <p className="mt-2 text-sm leading-6 text-slate-500">{text}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section id="institutions" className="mx-auto max-w-7xl px-5 py-20 sm:px-8 sm:py-24">
        <div className="relative overflow-hidden rounded-3xl bg-[#142B4A] px-7 py-12 sm:px-12 sm:py-14">
          <div className="pointer-events-none absolute -right-10 -top-36 size-[400px] rounded-full border border-white/10" />
          <div className="pointer-events-none absolute -right-2 -top-28 size-[300px] rounded-full border border-white/10" />
          <div className="relative flex flex-col justify-between gap-8 md:flex-row md:items-center">
            <div className="max-w-2xl">
              <p className="text-xs font-bold uppercase tracking-[.18em] text-teal-300">
                For institutions
              </p>
              <h2 className="mt-3 text-3xl font-semibold tracking-tight text-white sm:text-[38px]">
                Issue once. Verify with confidence.
              </h2>
              <p className="mt-4 max-w-xl text-sm leading-6 text-blue-100/75">
                Bring your credential program into a trusted verification network. Give every
                graduate proof that travels with them.
              </p>
            </div>
            <Link
              href="/register"
              className="inline-flex shrink-0 items-center justify-center gap-2 rounded-lg bg-white px-5 py-3 text-sm font-semibold text-[#142B4A] transition hover:bg-blue-50"
            >
              Register your institution <ArrowRight size={16} />
            </Link>
          </div>
        </div>
      </section>

      <footer id="about" className="border-t border-slate-100 bg-white">
        <div className="mx-auto grid max-w-7xl gap-10 px-5 py-12 sm:px-8 md:grid-cols-[1.6fr_1fr_1fr_1fr]">
          <div>
            <Brand />
            <p className="mt-4 max-w-xs text-sm leading-6 text-slate-500">
              A trusted way to verify the credentials that move people forward.
            </p>
            <p className="mt-5 text-xs text-slate-400">© 2025 DocuVerify. Built on trust.</p>
          </div>
          <div>
            <p className="text-sm font-semibold text-[#142B4A]">Platform</p>
            <div className="mt-4 flex flex-col gap-3 text-sm text-slate-500">
              <a href="#how-it-works" className="hover:text-blue-700">
                How it works
              </a>
              <a href="#features" className="hover:text-blue-700">
                Features
              </a>
              <Link href="/verify" className="hover:text-blue-700">
                Verify document
              </Link>
            </div>
          </div>
          <div>
            <p className="text-sm font-semibold text-[#142B4A]">Company</p>
            <div className="mt-4 flex flex-col gap-3 text-sm text-slate-500">
              <a href="#about" className="hover:text-blue-700">
                About us
              </a>
              <a href="#institutions" className="hover:text-blue-700">
                For institutions
              </a>
              <a href="mailto:hello@docuverify.example" className="hover:text-blue-700">
                Contact
              </a>
            </div>
          </div>
          <div>
            <p className="text-sm font-semibold text-[#142B4A]">Legal</p>
            <div className="mt-4 flex flex-col gap-3 text-sm text-slate-500">
              <a href="#about" className="hover:text-blue-700">
                Privacy policy
              </a>
              <a href="#about" className="hover:text-blue-700">
                Terms & conditions
              </a>
            </div>
          </div>
        </div>
      </footer>
    </main>
  )
}
