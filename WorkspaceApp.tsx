'use client'

import Link from 'next/link'
import {
  Activity,
  AlertTriangle,
  Award,
  BarChart3,
  Bell,
  Building2,
  Camera,
  Check,
  CheckCircle2,
  ChevronRight,
  CircleUserRound,
  ClipboardCheck,
  Clock3,
  CloudUpload,
  Download,
  Eye,
  FileCheck2,
  FileClock,
  FileSearch,
  FileText,
  Fingerprint,
  History,
  Home,
  KeyRound,
  LockKeyhole,
  LogOut,
  Menu,
  Moon,
  MoreHorizontal,
  QrCode,
  ScanLine,
  Search,
  Settings,
  Shield,
  ShieldAlert,
  ShieldCheck,
  SlidersHorizontal,
  Sparkles,
  Sun,
  Upload,
  UserRound,
  Users,
  X,
  XCircle,
  type LucideIcon,
} from 'lucide-react'
import { useMemo, useRef, useState, type ReactNode } from 'react'

export type WorkspacePage =
  | 'dashboard'
  | 'verify'
  | 'documents'
  | 'issued'
  | 'history'
  | 'institutions'
  | 'profile'
  | 'settings'
  | 'institution-dashboard'
  | 'document-details'

type Status = 'Verified' | 'Suspicious' | 'Pending' | 'Failed'
type NavItem = { label: string; href: string; page: WorkspacePage; icon: LucideIcon }

const navItems: NavItem[] = [
  { label: 'Dashboard', href: '/dashboard', page: 'dashboard', icon: Home },
  { label: 'Verify Document', href: '/verify', page: 'verify', icon: ScanLine },
  { label: 'My Documents', href: '/documents', page: 'documents', icon: FileText },
  { label: 'Issued Certificates', href: '/issued', page: 'issued', icon: Award },
  { label: 'Verification History', href: '/history', page: 'history', icon: History },
  { label: 'Institutions', href: '/institutions', page: 'institutions', icon: Building2 },
]
const secondaryNav: NavItem[] = [
  { label: 'Profile', href: '/profile', page: 'profile', icon: CircleUserRound },
  { label: 'Settings', href: '/settings', page: 'settings', icon: Settings },
]

const activityRows = [
  {
    id: 'DV-2025-8F3A2',
    name: 'B.Tech Degree Certificate',
    institution: 'Northbridge University',
    date: 'Today, 10:42 AM',
    status: 'Verified' as Status,
  },
  {
    id: 'DV-2025-7D91K',
    name: 'Academic Transcript',
    institution: 'Riverstone Institute',
    date: 'Today, 9:18 AM',
    status: 'Suspicious' as Status,
  },
  {
    id: 'DV-2025-19PL8',
    name: 'Cloud Security Certification',
    institution: 'Global Tech Academy',
    date: 'Yesterday, 4:32 PM',
    status: 'Verified' as Status,
  },
  {
    id: 'DV-2025-44QMW',
    name: 'MBA Completion Certificate',
    institution: 'Apex Business School',
    date: 'Jun 18, 2025',
    status: 'Pending' as Status,
  },
  {
    id: 'DV-2025-X91C4',
    name: 'Research Fellowship Letter',
    institution: 'Westport Research Council',
    date: 'Jun 17, 2025',
    status: 'Failed' as Status,
  },
]

const institutionRows = [
  {
    name: 'Northbridge University',
    id: 'INST-NBU-001',
    location: 'New Delhi, India',
    type: 'University',
    documents: '24,890',
    color: 'bg-blue-600',
  },
  {
    name: 'Global Tech Academy',
    id: 'INST-GTA-118',
    location: 'Bengaluru, India',
    type: 'Training Institute',
    documents: '12,406',
    color: 'bg-violet-600',
  },
  {
    name: 'Apex Business School',
    id: 'INST-ABS-029',
    location: 'Mumbai, India',
    type: 'Business School',
    documents: '9,182',
    color: 'bg-teal-600',
  },
  {
    name: 'Riverstone Institute',
    id: 'INST-RSI-077',
    location: 'Pune, India',
    type: 'Technical Institute',
    documents: '7,540',
    color: 'bg-cyan-600',
  },
  {
    name: 'Westport Research Council',
    id: 'INST-WRC-208',
    location: 'Hyderabad, India',
    type: 'Research Council',
    documents: '3,964',
    color: 'bg-indigo-600',
  },
]

function Logo({ compact = false }: { compact?: boolean }) {
  return (
    <Link href="/" className="flex items-center gap-2.5" aria-label="DocuVerify home">
      <span className="grid size-10 shrink-0 place-items-center rounded-xl bg-blue-600 text-white shadow-lg shadow-blue-600/20">
        <ShieldCheck className="size-5" strokeWidth={2.4} />
      </span>
      {!compact && (
        <span className="text-lg font-extrabold tracking-tight text-[#142B4A] dark:text-white">
          Docu<span className="text-blue-600">Verify</span>
        </span>
      )}
    </Link>
  )
}

function StatusBadge({ status }: { status: Status }) {
  const styles: Record<Status, string> = {
    Verified:
      'bg-emerald-50 text-emerald-700 ring-emerald-600/15 dark:bg-emerald-500/10 dark:text-emerald-300',
    Suspicious: 'bg-red-50 text-red-700 ring-red-600/15 dark:bg-red-500/10 dark:text-red-300',
    Pending:
      'bg-amber-50 text-amber-700 ring-amber-600/15 dark:bg-amber-500/10 dark:text-amber-300',
    Failed: 'bg-slate-100 text-slate-600 ring-slate-500/15 dark:bg-slate-700 dark:text-slate-300',
  }
  const icons = {
    Verified: CheckCircle2,
    Suspicious: AlertTriangle,
    Pending: Clock3,
    Failed: XCircle,
  }
  const Icon = icons[status]
  return (
    <span
      className={`inline-flex items-center gap-1.5 rounded-full px-2.5 py-1 text-xs font-bold ring-1 ring-inset ${styles[status]}`}
    >
      <Icon className="size-3.5" />
      {status}
    </span>
  )
}

function PageTitle({
  eyebrow,
  title,
  description,
  actions,
}: {
  eyebrow?: string
  title: string
  description: string
  actions?: ReactNode
}) {
  return (
    <div className="mb-7 flex flex-col gap-4 lg:flex-row lg:items-end lg:justify-between">
      <div>
        {eyebrow && (
          <p className="mb-1 text-xs font-bold uppercase tracking-[.16em] text-blue-600">
            {eyebrow}
          </p>
        )}
        <h1 className="text-2xl font-extrabold tracking-tight text-[#142B4A] dark:text-white sm:text-3xl">
          {title}
        </h1>
        <p className="mt-2 max-w-2xl text-sm leading-6 text-slate-500 dark:text-slate-400">
          {description}
        </p>
      </div>
      {actions && <div className="flex shrink-0 flex-wrap gap-2">{actions}</div>}
    </div>
  )
}

function Card({ children, className = '' }: { children: ReactNode; className?: string }) {
  return (
    <div
      className={`rounded-2xl border border-slate-200/80 bg-white shadow-[0_8px_30px_rgba(20,43,74,.05)] dark:border-slate-700/70 dark:bg-slate-900 ${className}`}
    >
      {children}
    </div>
  )
}

function StatCard({
  title,
  value,
  change,
  icon: Icon,
  tone,
}: {
  title: string
  value: string
  change: string
  icon: LucideIcon
  tone: string
}) {
  return (
    <Card className="group p-5 transition hover:-translate-y-0.5 hover:shadow-lg">
      <div className="flex items-start justify-between">
        <span className={`grid size-11 place-items-center rounded-xl ${tone}`}>
          <Icon className="size-5" />
        </span>
        <MoreHorizontal className="size-5 text-slate-300" />
      </div>
      <p className="mt-5 text-2xl font-extrabold text-[#142B4A] dark:text-white">{value}</p>
      <p className="mt-1 text-sm font-medium text-slate-500 dark:text-slate-400">{title}</p>
      <p className="mt-3 text-xs font-semibold text-emerald-600">
        {change} <span className="font-normal text-slate-400">vs last month</span>
      </p>
    </Card>
  )
}

function Dashboard({ toast }: { toast: (message: string) => void }) {
  return (
    <>
      <PageTitle
        eyebrow="Overview"
        title="Good morning, Arjun"
        description="Monitor document trust signals and verification activity across your organization."
        actions={
          <>
            <Link
              href="/verify"
              className="rounded-xl bg-blue-600 px-4 py-2.5 text-sm font-bold text-white shadow-lg shadow-blue-600/20 transition hover:bg-blue-700"
            >
              Verify document
            </Link>
            <button
              onClick={() => toast('Report downloaded successfully')}
              className="rounded-xl border border-slate-200 bg-white px-4 py-2.5 text-sm font-bold text-slate-700 hover:bg-slate-50 dark:border-slate-700 dark:bg-slate-900 dark:text-white"
            >
              Download report
            </button>
          </>
        }
      />
      <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
        <StatCard
          title="Total Documents"
          value="12,482"
          change="+12.5%"
          icon={FileText}
          tone="bg-blue-50 text-blue-600 dark:bg-blue-500/10"
        />
        <StatCard
          title="Verified Documents"
          value="11,927"
          change="+8.2%"
          icon={ShieldCheck}
          tone="bg-emerald-50 text-emerald-600 dark:bg-emerald-500/10"
        />
        <StatCard
          title="Pending Verification"
          value="341"
          change="+2.1%"
          icon={FileClock}
          tone="bg-amber-50 text-amber-600 dark:bg-amber-500/10"
        />
        <StatCard
          title="Flagged Documents"
          value="214"
          change="-4.3%"
          icon={ShieldAlert}
          tone="bg-red-50 text-red-600 dark:bg-red-500/10"
        />
      </div>
      <div className="mt-5 grid gap-5 xl:grid-cols-[1.45fr_.75fr]">
        <Card className="p-5 sm:p-6">
          <div className="flex items-center justify-between">
            <div>
              <h2 className="font-bold text-[#142B4A] dark:text-white">Verification trends</h2>
              <p className="text-xs text-slate-400">Document status over the last 7 days</p>
            </div>
            <button className="rounded-lg border border-slate-200 px-3 py-1.5 text-xs font-semibold dark:border-slate-700">
              Last 7 days
            </button>
          </div>
          <div className="mt-7 flex h-48 items-end gap-3 border-b border-slate-100 px-2 dark:border-slate-800">
            {[46, 64, 51, 78, 68, 91, 82].map((v, i) => (
              <div key={i} className="flex flex-1 flex-col items-center gap-2">
                <div className="relative flex h-36 w-full max-w-12 items-end overflow-hidden rounded-t-md bg-blue-50 dark:bg-blue-950">
                  <div
                    className="w-full rounded-t-md bg-blue-600 transition-all hover:bg-blue-500"
                    style={{ height: `${v}%` }}
                  />
                </div>
                <span className="text-[10px] text-slate-400">
                  {['M', 'T', 'W', 'T', 'F', 'S', 'S'][i]}
                </span>
              </div>
            ))}
          </div>
          <div className="mt-5 flex gap-6 text-xs font-semibold">
            <span className="flex items-center gap-2">
              <i className="size-2 rounded-full bg-blue-600" />
              Verified 94.2%
            </span>
            <span className="flex items-center gap-2 text-slate-500">
              <i className="size-2 rounded-full bg-amber-400" />
              Pending 3.1%
            </span>
            <span className="flex items-center gap-2 text-slate-500">
              <i className="size-2 rounded-full bg-red-500" />
              Flagged 2.7%
            </span>
          </div>
        </Card>
        <Card className="overflow-hidden p-5 sm:p-6">
          <div className="flex items-center justify-between">
            <h2 className="font-bold text-[#142B4A] dark:text-white">Quick actions</h2>
            <Sparkles className="size-4 text-blue-600" />
          </div>
          <div className="mt-4 space-y-2">
            {[
              ['Verify a document', 'Scan QR or use certificate ID', ScanLine, '/verify'],
              ['Issue certificate', 'Create a signed credential', Award, '/institution-dashboard'],
              ['Browse institutions', 'Explore trusted issuers', Building2, '/institutions'],
            ].map(([title, sub, I, href]) => {
              const Icon = I as LucideIcon
              return (
                <Link
                  key={String(title)}
                  href={String(href)}
                  className="group flex items-center gap-3 rounded-xl border border-slate-100 p-3 transition hover:border-blue-200 hover:bg-blue-50/60 dark:border-slate-800 dark:hover:bg-blue-950/30"
                >
                  <span className="grid size-9 place-items-center rounded-lg bg-slate-50 text-blue-600 dark:bg-slate-800">
                    <Icon className="size-4" />
                  </span>
                  <span className="min-w-0 flex-1">
                    <b className="block text-sm text-[#142B4A] dark:text-white">{String(title)}</b>
                    <small className="text-xs text-slate-400">{String(sub)}</small>
                  </span>
                  <ChevronRight className="size-4 text-slate-300 transition group-hover:translate-x-0.5" />
                </Link>
              )
            })}
          </div>
        </Card>
      </div>
      <div className="mt-5 grid gap-5 xl:grid-cols-[1.45fr_.75fr]">
        <ActivityTable rows={activityRows.slice(0, 4)} />
        <Card className="p-5 sm:p-6">
          <div className="flex items-center justify-between">
            <h2 className="font-bold text-[#142B4A] dark:text-white">Notifications</h2>
            <span className="rounded-full bg-blue-600 px-2 py-0.5 text-[10px] font-bold text-white">
              3 new
            </span>
          </div>
          <div className="mt-4 space-y-4">
            {[
              [
                'Security alert resolved',
                'Flagged transcript reviewed by Trust Team',
                'bg-emerald-500',
              ],
              ['New issuer connected', 'Apex Business School is now verified', 'bg-blue-500'],
              ['Certificate expiring', 'Cloud certification expires in 30 days', 'bg-amber-500'],
            ].map(([t, s, c]) => (
              <div key={t} className="flex gap-3">
                <i className={`mt-1.5 size-2 shrink-0 rounded-full ${c}`} />
                <div>
                  <p className="text-sm font-semibold text-[#142B4A] dark:text-white">{t}</p>
                  <p className="mt-0.5 text-xs leading-5 text-slate-400">{s}</p>
                </div>
              </div>
            ))}
          </div>
        </Card>
      </div>
    </>
  )
}

function ActivityTable({ rows = activityRows }: { rows?: typeof activityRows }) {
  return (
    <Card className="overflow-hidden">
      <div className="flex items-center justify-between border-b border-slate-100 p-5 dark:border-slate-800 sm:px-6">
        <div>
          <h2 className="font-bold text-[#142B4A] dark:text-white">Recent verification activity</h2>
          <p className="text-xs text-slate-400">Latest checks across your workspace</p>
        </div>
        <Link href="/history" className="text-xs font-bold text-blue-600">
          View all
        </Link>
      </div>
      <div className="overflow-x-auto">
        <table className="w-full min-w-[680px] text-left">
          <thead className="bg-slate-50/70 text-[10px] uppercase tracking-wider text-slate-400 dark:bg-slate-800/50">
            <tr>
              <th className="px-6 py-3 font-bold">Document</th>
              <th className="px-4 py-3 font-bold">Institution</th>
              <th className="px-4 py-3 font-bold">Date</th>
              <th className="px-4 py-3 font-bold">Status</th>
              <th />
            </tr>
          </thead>
          <tbody>
            {rows.map((r) => (
              <tr key={r.id} className="border-t border-slate-100 text-sm dark:border-slate-800">
                <td className="px-6 py-4">
                  <p className="font-semibold text-[#142B4A] dark:text-white">{r.name}</p>
                  <p className="text-[11px] text-slate-400">{r.id}</p>
                </td>
                <td className="px-4 py-4 text-slate-500 dark:text-slate-300">{r.institution}</td>
                <td className="px-4 py-4 text-xs text-slate-400">{r.date}</td>
                <td className="px-4 py-4">
                  <StatusBadge status={r.status} />
                </td>
                <td className="pr-5">
                  <Link href="/document-details" aria-label="View document">
                    <Eye className="size-4 text-slate-400 hover:text-blue-600" />
                  </Link>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </Card>
  )
}

function VerifyPage({ toast }: { toast: (message: string) => void }) {
  const [tab, setTab] = useState<'qr' | 'id'>('id')
  const [documentId, setDocumentId] = useState('DV-2025-8F3A2')
  const [file, setFile] = useState('')
  const [result, setResult] = useState<'none' | 'loading' | 'verified' | 'suspicious'>('none')
  const verify = () => {
    if (tab === 'id' && !documentId.trim()) {
      toast('Enter a valid document ID')
      return
    }
    setResult('loading')
    setTimeout(
      () => setResult(documentId.toLowerCase().includes('risk') ? 'suspicious' : 'verified'),
      900,
    )
  }
  return (
    <>
      <PageTitle
        eyebrow="Trust engine"
        title="Verify Document Authenticity"
        description="Validate cryptographic signatures and trusted issuer records, with optional AI-assisted tamper analysis."
      />
      <div className="grid gap-5 xl:grid-cols-[1.06fr_.94fr]">
        <Card className="overflow-hidden">
          <div className="border-b border-slate-100 p-2 dark:border-slate-800">
            <div className="grid grid-cols-2 rounded-xl bg-slate-50 p-1 dark:bg-slate-800">
              {(
                [
                  ['qr', 'QR Code', QrCode],
                  ['id', 'Document ID', Fingerprint],
                ] as const
              ).map(([key, label, I]) => (
                <button
                  key={key}
                  onClick={() => {
                    setTab(key)
                    setResult('none')
                  }}
                  className={`flex items-center justify-center gap-2 rounded-lg px-3 py-2.5 text-sm font-bold transition ${tab === key ? 'bg-white text-blue-600 shadow-sm dark:bg-slate-700' : 'text-slate-500'}`}
                >
                  <I className="size-4" />
                  {label}
                </button>
              ))}
            </div>
          </div>
          <div className="p-5 sm:p-7">
            {tab === 'qr' ? (
              <div>
                <div className="grid min-h-64 place-items-center rounded-2xl border-2 border-dashed border-blue-200 bg-blue-50/40 p-7 text-center dark:border-blue-800 dark:bg-blue-950/20">
                  <div>
                    <span className="relative mx-auto grid size-20 place-items-center rounded-2xl bg-white text-blue-600 shadow-sm dark:bg-slate-800">
                      <Camera className="size-8" />
                      <i className="absolute -right-2 -top-2 size-4 rounded-full border-2 border-white bg-emerald-500" />
                    </span>
                    <h3 className="mt-5 font-bold text-[#142B4A] dark:text-white">
                      Position QR code in frame
                    </h3>
                    <p className="mt-2 max-w-xs text-sm leading-6 text-slate-400">
                      Allow camera access to scan, or upload a clear QR image.
                    </p>
                    <label className="mt-5 inline-flex cursor-pointer items-center gap-2 rounded-xl bg-blue-600 px-4 py-2.5 text-sm font-bold text-white">
                      <Upload className="size-4" />
                      Upload QR image
                      <input
                        type="file"
                        accept="image/*"
                        className="hidden"
                        onChange={(e) => {
                          setFile(e.target.files?.[0]?.name || '')
                          toast('QR image ready to scan')
                        }}
                      />
                    </label>
                    {file && <p className="mt-3 text-xs font-semibold text-emerald-600">{file}</p>}
                  </div>
                </div>
              </div>
            ) : (
              <div>
                <label className="text-sm font-bold text-[#142B4A] dark:text-white">
                  Unique Document ID
                </label>
                <div className="relative mt-2">
                  <Fingerprint className="absolute left-4 top-1/2 size-5 -translate-y-1/2 text-slate-400" />
                  <input
                    value={documentId}
                    onChange={(e) => setDocumentId(e.target.value)}
                    placeholder="e.g. DV-2025-8F3A2"
                    className="w-full rounded-xl border border-slate-200 bg-white py-3.5 pl-12 pr-4 text-sm font-semibold outline-none transition focus:border-blue-500 focus:ring-4 focus:ring-blue-500/10 dark:border-slate-700 dark:bg-slate-800"
                  />
                </div>
                <p className="mt-2 text-xs text-slate-400">
                  Try an ID containing “risk” to preview a suspicious result.
                </p>
              </div>
            )}
            <div className="my-6 flex items-center gap-3">
              <i className="h-px flex-1 bg-slate-100 dark:bg-slate-800" />
              <span className="text-[10px] font-bold uppercase tracking-wider text-slate-400">
                Optional analysis
              </span>
              <i className="h-px flex-1 bg-slate-100 dark:bg-slate-800" />
            </div>
            <label className="flex cursor-pointer items-center gap-4 rounded-xl border border-slate-200 p-4 transition hover:border-blue-300 dark:border-slate-700">
              <span className="grid size-10 place-items-center rounded-lg bg-violet-50 text-violet-600 dark:bg-violet-500/10">
                <CloudUpload className="size-5" />
              </span>
              <span className="min-w-0 flex-1">
                <b className="block truncate text-sm text-[#142B4A] dark:text-white">
                  {file || 'Upload document for tamper analysis'}
                </b>
                <small className="text-xs text-slate-400">PDF, JPG or PNG · Max 10 MB</small>
              </span>
              <input
                type="file"
                accept=".pdf,.jpg,.jpeg,.png"
                className="hidden"
                onChange={(e) => setFile(e.target.files?.[0]?.name || '')}
              />
            </label>
            <button
              onClick={verify}
              disabled={result === 'loading'}
              className="mt-5 flex w-full items-center justify-center gap-2 rounded-xl bg-[#142B4A] py-3.5 text-sm font-bold text-white shadow-lg transition hover:bg-blue-900 disabled:opacity-70 dark:bg-blue-600"
            >
              <ScanLine className={`size-4 ${result === 'loading' ? 'animate-spin' : ''}`} />
              {result === 'loading' ? 'Verifying cryptographic records…' : 'Verify now'}
            </button>
            <div className="mt-5 flex items-start gap-2 rounded-xl bg-slate-50 p-3 text-xs leading-5 text-slate-500 dark:bg-slate-800/60 dark:text-slate-400">
              <LockKeyhole className="mt-0.5 size-4 shrink-0 text-teal-600" />
              <span>
                <b className="text-slate-700 dark:text-slate-200">Cryptographic trust first.</b> AI
                visual analysis is an additional risk indicator and never determines authenticity on
                its own.
              </span>
            </div>
          </div>
        </Card>
        <VerificationResult state={result} />
      </div>
    </>
  )
}

function VerificationResult({ state }: { state: 'none' | 'loading' | 'verified' | 'suspicious' }) {
  if (state === 'none')
    return (
      <Card className="grid min-h-[520px] place-items-center p-8 text-center">
        <div>
          <span className="mx-auto grid size-20 place-items-center rounded-full bg-slate-50 text-slate-300 dark:bg-slate-800">
            <Shield className="size-9" />
          </span>
          <h2 className="mt-5 font-bold text-[#142B4A] dark:text-white">
            Verification results appear here
          </h2>
          <p className="mx-auto mt-2 max-w-sm text-sm leading-6 text-slate-400">
            Submit a QR code or unique document ID to begin a secure trust check.
          </p>
        </div>
      </Card>
    )
  if (state === 'loading')
    return (
      <Card className="grid min-h-[520px] place-items-center p-8 text-center">
        <div>
          <span className="mx-auto grid size-20 animate-pulse place-items-center rounded-full bg-blue-50 text-blue-600 dark:bg-blue-500/10">
            <Fingerprint className="size-9" />
          </span>
          <h2 className="mt-5 font-bold text-[#142B4A] dark:text-white">
            Checking trusted records
          </h2>
          <div className="mx-auto mt-5 h-1.5 w-48 overflow-hidden rounded-full bg-slate-100 dark:bg-slate-800">
            <div className="h-full w-2/3 animate-pulse rounded-full bg-blue-600" />
          </div>
          <p className="mt-3 text-xs text-slate-400">
            Signature · Issuer · Integrity · Revocation status
          </p>
        </div>
      </Card>
    )
  const good = state === 'verified'
  const checks = good
    ? [
        ['Trusted issuer record', 'Verified'],
        ['Digital signature', 'Valid'],
        ['Document integrity', 'Hash matched'],
        ['QR code status', 'Active'],
      ]
    : [
        ['Issuer record', 'Unverified'],
        ['Digital signature', 'Invalid'],
        ['Document integrity', 'Hash mismatch'],
        ['AI risk signal', 'Possible edit detected'],
      ]
  return (
    <Card
      className={`overflow-hidden border-t-4 ${good ? 'border-t-emerald-500' : 'border-t-red-500'}`}
    >
      <div
        className={`p-6 ${good ? 'bg-emerald-50/70 dark:bg-emerald-950/20' : 'bg-red-50/70 dark:bg-red-950/20'}`}
      >
        <div className="flex items-start gap-4">
          <span
            className={`grid size-12 shrink-0 place-items-center rounded-full ${good ? 'bg-emerald-500 text-white' : 'bg-red-500 text-white'}`}
          >
            {good ? <CheckCircle2 className="size-6" /> : <AlertTriangle className="size-6" />}
          </span>
          <div>
            <span
              className={`text-xs font-extrabold uppercase tracking-wider ${good ? 'text-emerald-700 dark:text-emerald-300' : 'text-red-700 dark:text-red-300'}`}
            >
              {good ? 'Authentic document' : 'Suspicious document'}
            </span>
            <h2 className="mt-1 text-lg font-extrabold text-[#142B4A] dark:text-white">
              {good ? 'Document successfully verified' : 'Possible tampering detected'}
            </h2>
            <p className="mt-2 text-xs leading-5 text-slate-500 dark:text-slate-400">
              {good
                ? 'Digitally signed by a trusted issuing institution.'
                : 'Do not accept this document until reviewed by its stated issuer.'}
            </p>
          </div>
        </div>
      </div>
      <div className="p-6">
        <dl className="grid grid-cols-2 gap-x-4 gap-y-4 text-sm">
          <div>
            <dt className="text-xs text-slate-400">Document title</dt>
            <dd className="mt-1 font-semibold dark:text-white">B.Tech Degree Certificate</dd>
          </div>
          <div>
            <dt className="text-xs text-slate-400">Certificate ID</dt>
            <dd className="mt-1 font-semibold dark:text-white">DV-2025-8F3A2</dd>
          </div>
          <div>
            <dt className="text-xs text-slate-400">Student name</dt>
            <dd className="mt-1 font-semibold dark:text-white">Priya Sharma</dd>
          </div>
          <div>
            <dt className="text-xs text-slate-400">Issue date</dt>
            <dd className="mt-1 font-semibold dark:text-white">May 28, 2025</dd>
          </div>
          <div className="col-span-2">
            <dt className="text-xs text-slate-400">Issuing institution</dt>
            <dd className="mt-1 flex items-center gap-1.5 font-semibold dark:text-white">
              Northbridge University {good && <ShieldCheck className="size-4 text-blue-600" />}
            </dd>
          </div>
        </dl>
        <div className="my-5 h-px bg-slate-100 dark:bg-slate-800" />
        <div className="space-y-3">
          {checks.map(([a, b]) => (
            <div key={a} className="flex items-center justify-between text-sm">
              <span className="text-slate-500 dark:text-slate-400">{a}</span>
              <span
                className={`flex items-center gap-1.5 font-bold ${good ? 'text-emerald-600' : 'text-red-600'}`}
              >
                {good ? <Check className="size-4" /> : <X className="size-4" />}
                {b}
              </span>
            </div>
          ))}
        </div>
        <p className="mt-5 text-[11px] text-slate-400">
          Verified on Jun 20, 2025 at 10:42:18 UTC · Trust ledger #845981
        </p>
      </div>
    </Card>
  )
}

function DocumentsPage({
  issued = false,
  toast,
}: {
  issued?: boolean
  toast: (m: string) => void
}) {
  const docs = issued ? activityRows.filter((r) => r.status !== 'Failed') : activityRows
  const [revoking, setRevoking] = useState<string | null>(null)
  return (
    <>
      <PageTitle
        eyebrow={issued ? 'Issuer workspace' : 'Secure vault'}
        title={issued ? 'Issued Certificates' : 'My Documents'}
        description={
          issued
            ? 'Manage digitally signed certificates issued by your institution.'
            : 'Your verified documents and credentials in one secure place.'
        }
        actions={
          issued ? (
            <Link
              href="/institution-dashboard"
              className="rounded-xl bg-blue-600 px-4 py-2.5 text-sm font-bold text-white"
            >
              Issue certificate
            </Link>
          ) : (
            <button
              onClick={() => toast('Upload panel ready')}
              className="rounded-xl bg-blue-600 px-4 py-2.5 text-sm font-bold text-white"
            >
              Upload document
            </button>
          )
        }
      />
      <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-3">
        {docs.map((d, i) => (
          <Card key={d.id} className="p-5 transition hover:-translate-y-0.5 hover:shadow-lg">
            <div className="flex items-start justify-between">
              <span className="grid size-11 place-items-center rounded-xl bg-blue-50 text-blue-600 dark:bg-blue-500/10">
                <FileCheck2 className="size-5" />
              </span>
              <StatusBadge status={d.status} />
            </div>
            <h3 className="mt-5 font-bold text-[#142B4A] dark:text-white">{d.name}</h3>
            <p className="mt-1 text-xs text-slate-400">{d.id}</p>
            <div className="mt-4 flex items-center gap-2 text-xs text-slate-500">
              <Building2 className="size-3.5" />
              {d.institution}
            </div>
            <div className="mt-5 flex gap-2">
              <Link
                href="/document-details"
                className="flex-1 rounded-lg bg-slate-50 px-3 py-2 text-center text-xs font-bold text-slate-700 hover:bg-blue-50 hover:text-blue-600 dark:bg-slate-800 dark:text-white"
              >
                View details
              </Link>
              {issued && (
                <button
                  onClick={() => setRevoking(d.id)}
                  className="rounded-lg border border-red-100 px-3 py-2 text-xs font-bold text-red-600 dark:border-red-900"
                >
                  Revoke
                </button>
              )}
            </div>
          </Card>
        ))}
      </div>
      {revoking && (
        <div className="fixed inset-0 z-[80] grid place-items-center bg-slate-950/50 p-4 backdrop-blur-sm">
          <Card className="w-full max-w-md p-6">
            <span className="grid size-11 place-items-center rounded-full bg-red-50 text-red-600">
              <AlertTriangle className="size-5" />
            </span>
            <h3 className="mt-4 text-lg font-bold dark:text-white">Revoke this certificate?</h3>
            <p className="mt-2 text-sm leading-6 text-slate-500">
              This is a security-sensitive action. The certificate will be marked invalid for all
              future verification requests.
            </p>
            <div className="mt-6 flex justify-end gap-2">
              <button
                onClick={() => setRevoking(null)}
                className="rounded-lg border border-slate-200 px-4 py-2 text-sm font-bold dark:border-slate-700"
              >
                Cancel
              </button>
              <button
                onClick={() => {
                  setRevoking(null)
                  toast('Certificate revoked and trust ledger updated')
                }}
                className="rounded-lg bg-red-600 px-4 py-2 text-sm font-bold text-white"
              >
                Confirm revoke
              </button>
            </div>
          </Card>
        </div>
      )}
    </>
  )
}

function HistoryPage() {
  const [query, setQuery] = useState('')
  const [filter, setFilter] = useState<'All' | Status>('All')
  const rows = activityRows.filter(
    (r) =>
      (filter === 'All' || r.status === filter) &&
      `${r.id} ${r.name} ${r.institution}`.toLowerCase().includes(query.toLowerCase()),
  )
  return (
    <>
      <PageTitle
        eyebrow="Audit trail"
        title="Verification History"
        description="Search every document verification event across your workspace."
      />
      <Card>
        <div className="flex flex-col gap-3 border-b border-slate-100 p-4 dark:border-slate-800 sm:flex-row">
          <label className="relative flex-1">
            <Search className="absolute left-3 top-1/2 size-4 -translate-y-1/2 text-slate-400" />
            <input
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Search document ID, name or institution…"
              className="w-full rounded-xl border border-slate-200 bg-slate-50 py-2.5 pl-10 pr-3 text-sm outline-none focus:border-blue-500 dark:border-slate-700 dark:bg-slate-800"
            />
          </label>
          <div className="flex flex-wrap gap-1 rounded-xl bg-slate-50 p-1 dark:bg-slate-800">
            {(['All', 'Verified', 'Suspicious', 'Failed'] as const).map((v) => (
              <button
                key={v}
                onClick={() => setFilter(v)}
                className={`rounded-lg px-3 py-2 text-xs font-bold ${filter === v ? 'bg-white text-blue-600 shadow-sm dark:bg-slate-700' : 'text-slate-500'}`}
              >
                {v}
              </button>
            ))}
          </div>
        </div>
        <div className="overflow-x-auto">
          <table className="w-full min-w-[800px] text-left">
            <thead className="text-[10px] uppercase tracking-wider text-slate-400">
              <tr>
                {[
                  'Document ID',
                  'Document Name',
                  'Institution',
                  'Verification Date',
                  'Status',
                  'Verifier',
                  '',
                ].map((x) => (
                  <th key={x} className="px-5 py-3 font-bold">
                    {x}
                  </th>
                ))}
              </tr>
            </thead>
            <tbody>
              {rows.map((r) => (
                <tr key={r.id} className="border-t border-slate-100 text-sm dark:border-slate-800">
                  <td className="px-5 py-4 font-mono text-xs text-slate-500">{r.id}</td>
                  <td className="px-5 py-4 font-semibold dark:text-white">{r.name}</td>
                  <td className="px-5 py-4 text-slate-500">{r.institution}</td>
                  <td className="px-5 py-4 text-xs text-slate-400">{r.date}</td>
                  <td className="px-5 py-4">
                    <StatusBadge status={r.status} />
                  </td>
                  <td className="px-5 py-4 text-slate-500">Arjun Mehta</td>
                  <td>
                    <Link href="/document-details" className="font-bold text-blue-600">
                      Details
                    </Link>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
          {!rows.length && (
            <div className="py-16 text-center text-sm text-slate-400">
              No verification records match your filters.
            </div>
          )}
        </div>
      </Card>
    </>
  )
}

function InstitutionsPage() {
  const [query, setQuery] = useState('')
  const [type, setType] = useState('All')
  const filtered = institutionRows.filter(
    (x) =>
      (type === 'All' || x.type.includes(type)) &&
      `${x.name} ${x.id} ${x.location}`.toLowerCase().includes(query.toLowerCase()),
  )
  return (
    <>
      <PageTitle
        eyebrow="Trusted network"
        title="Institution Directory"
        description="Explore verified educational institutions and authorized certificate issuers."
      />
      <Card className="mb-5 p-4">
        <div className="flex flex-col gap-3 sm:flex-row">
          <label className="relative flex-1">
            <Search className="absolute left-3 top-1/2 size-4 -translate-y-1/2 text-slate-400" />
            <input
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              className="w-full rounded-xl border border-slate-200 bg-slate-50 py-2.5 pl-10 pr-3 text-sm outline-none focus:border-blue-500 dark:border-slate-700 dark:bg-slate-800"
              placeholder="Search institutions…"
            />
          </label>
          <select
            value={type}
            onChange={(e) => setType(e.target.value)}
            className="rounded-xl border border-slate-200 bg-white px-4 py-2.5 text-sm dark:border-slate-700 dark:bg-slate-800"
          >
            <option>All</option>
            <option>University</option>
            <option>Institute</option>
            <option>School</option>
            <option>Research</option>
          </select>
        </div>
      </Card>
      <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-3">
        {filtered.map((x, i) => (
          <Card key={x.id} className="p-5">
            <div className="flex items-start gap-4">
              <span
                className={`grid size-12 shrink-0 place-items-center rounded-xl text-lg font-extrabold text-white ${x.color}`}
              >
                {x.name
                  .split(' ')
                  .map((n) => n[0])
                  .slice(0, 2)
                  .join('')}
              </span>
              <div className="min-w-0">
                <div className="flex items-center gap-1.5">
                  <h3 className="truncate font-bold text-[#142B4A] dark:text-white">{x.name}</h3>
                  <ShieldCheck className="size-4 shrink-0 text-blue-600" />
                </div>
                <p className="mt-1 text-xs text-slate-400">{x.id}</p>
              </div>
            </div>
            <div className="mt-5 grid grid-cols-2 gap-3 rounded-xl bg-slate-50 p-3 text-xs dark:bg-slate-800">
              <div>
                <span className="text-slate-400">Location</span>
                <p className="mt-1 font-semibold dark:text-white">{x.location}</p>
              </div>
              <div>
                <span className="text-slate-400">Documents</span>
                <p className="mt-1 font-semibold dark:text-white">{x.documents}</p>
              </div>
            </div>
            <button className="mt-4 w-full rounded-lg border border-slate-200 py-2 text-xs font-bold text-slate-600 hover:border-blue-300 hover:text-blue-600 dark:border-slate-700 dark:text-slate-200">
              View institution profile
            </button>
          </Card>
        ))}
      </div>
    </>
  )
}

function InstitutionDashboard({ toast }: { toast: (m: string) => void }) {
  const [preview, setPreview] = useState(false)
  const [form, setForm] = useState({
    name: 'Priya Sharma',
    studentId: 'NBU/2021/0482',
    degree: 'Bachelor of Technology',
    dept: 'Computer Science',
    year: '2025',
    date: '2025-05-28',
  })
  return (
    <>
      <PageTitle
        eyebrow="Institution workspace"
        title="Issue a Digital Certificate"
        description="Create a cryptographically signed credential with a unique trust ID and QR verification code."
        actions={
          <Link
            href="/issued"
            className="rounded-xl border border-slate-200 bg-white px-4 py-2.5 text-sm font-bold dark:border-slate-700 dark:bg-slate-900"
          >
            Manage certificates
          </Link>
        }
      />
      <div className="grid gap-5 xl:grid-cols-[.9fr_1.1fr]">
        <Card className="p-5 sm:p-6">
          <h2 className="font-bold text-[#142B4A] dark:text-white">
            Student & certificate details
          </h2>
          <div className="mt-5 grid gap-4 sm:grid-cols-2">
            {(
              [
                ['name', 'Student name'],
                ['studentId', 'Student ID / Registration no.'],
                ['degree', 'Course / Degree name'],
                ['dept', 'Department'],
                ['year', 'Graduation year'],
                ['date', 'Issue date'],
              ] as const
            ).map(([key, label]) => (
              <label
                key={key}
                className={key === 'degree' || key === 'dept' ? 'sm:col-span-2' : ''}
              >
                <span className="text-xs font-bold text-slate-600 dark:text-slate-300">
                  {label}
                </span>
                <input
                  type={key === 'date' ? 'date' : 'text'}
                  value={form[key]}
                  onChange={(e) => setForm({ ...form, [key]: e.target.value })}
                  className="mt-1.5 w-full rounded-xl border border-slate-200 bg-slate-50 px-3.5 py-2.5 text-sm outline-none focus:border-blue-500 dark:border-slate-700 dark:bg-slate-800"
                />
              </label>
            ))}
          </div>
          <label className="mt-4 flex cursor-pointer items-center gap-3 rounded-xl border-2 border-dashed border-slate-200 p-4 hover:border-blue-300 dark:border-slate-700">
            <Upload className="size-5 text-blue-600" />
            <span>
              <b className="block text-sm dark:text-white">Upload certificate template</b>
              <small className="text-xs text-slate-400">PDF or image up to 10 MB</small>
            </span>
            <input type="file" className="hidden" />
          </label>
          <button
            onClick={() => {
              setPreview(true)
              toast('Certificate generated and signed')
            }}
            className="mt-5 flex w-full items-center justify-center gap-2 rounded-xl bg-blue-600 py-3 text-sm font-bold text-white"
          >
            <Sparkles className="size-4" />
            Generate certificate
          </button>
        </Card>
        <CertificatePreview form={form} preview={preview} />
      </div>
    </>
  )
}

function CertificatePreview({
  form,
  preview,
}: {
  form: {
    name: string
    studentId: string
    degree: string
    dept: string
    year: string
    date: string
  }
  preview: boolean
}) {
  return (
    <Card className="overflow-hidden">
      <div className="flex items-center justify-between border-b border-slate-100 p-5 dark:border-slate-800">
        <div>
          <h2 className="font-bold dark:text-white">Certificate preview</h2>
          <p className="text-xs text-slate-400">Live cryptographic credential preview</p>
        </div>
        {preview && <StatusBadge status="Verified" />}
      </div>
      <div className="bg-slate-100 p-4 dark:bg-slate-950 sm:p-7">
        <div
          className={`relative min-h-[420px] overflow-hidden rounded-md border-[10px] border-double border-blue-950 bg-white p-7 text-center text-[#142B4A] shadow-xl transition ${preview ? 'opacity-100' : 'opacity-60'}`}
        >
          <div className="absolute -right-20 -top-20 size-52 rounded-full bg-blue-50" />
          <div className="relative">
            <span className="mx-auto grid size-12 place-items-center rounded-full bg-[#142B4A] text-white">
              <Building2 className="size-6" />
            </span>
            <p className="mt-3 text-xs font-extrabold uppercase tracking-[.2em]">
              Northbridge University
            </p>
            <h3 className="mt-8 font-serif text-3xl font-bold">Certificate of Graduation</h3>
            <p className="mt-6 text-xs text-slate-500">This credential is proudly awarded to</p>
            <p className="mt-2 font-serif text-2xl font-bold text-blue-700">
              {form.name || 'Student Name'}
            </p>
            <p className="mx-auto mt-4 max-w-sm text-xs leading-6 text-slate-500">
              for successfully completing the <b className="text-[#142B4A]">{form.degree}</b> in{' '}
              {form.dept}, class of {form.year}.
            </p>
            <div className="mt-8 flex items-end justify-between text-left">
              <div>
                <p className="font-mono text-[10px] text-slate-400">DV-2025-NBU-8F3A2</p>
                <p className="mt-1 text-[10px] font-bold">Digitally signed · SHA-256</p>
              </div>
              <div className="grid size-20 grid-cols-5 gap-0.5 rounded border border-slate-200 bg-white p-2">
                {Array.from({ length: 25 }, (_, i) => (
                  <i
                    key={i}
                    className={`${[0, 1, 4, 5, 6, 8, 10, 12, 14, 16, 18, 19, 20, 23, 24].includes(i) ? 'bg-slate-900' : 'bg-white'}`}
                  />
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </Card>
  )
}

function DocumentDetails({ toast }: { toast: (m: string) => void }) {
  const timeline = [
    ['Issued by Northbridge University', 'May 28, 2025 · 10:30 AM'],
    ['Cryptographic signature registered', 'May 28, 2025 · 10:31 AM'],
    ['Added to student secure vault', 'May 28, 2025 · 10:32 AM'],
    ['Verified by Apex Talent Group', 'Jun 20, 2025 · 10:42 AM'],
  ]
  return (
    <>
      <PageTitle
        eyebrow="Credential record"
        title="B.Tech Degree Certificate"
        description="Certificate ID DV-2025-8F3A2 · Cryptographic record last checked moments ago."
        actions={
          <button
            onClick={() => toast('Verification report downloaded')}
            className="flex items-center gap-2 rounded-xl bg-blue-600 px-4 py-2.5 text-sm font-bold text-white"
          >
            <Download className="size-4" />
            Download report
          </button>
        }
      />
      <div className="grid gap-5 xl:grid-cols-[1fr_.72fr]">
        <Card className="p-5 sm:p-7">
          <div className="aspect-[1.42] rounded-xl bg-slate-100 p-4 dark:bg-slate-800">
            <div className="grid h-full place-items-center rounded border-4 border-double border-blue-950 bg-white text-center text-[#142B4A]">
              <div>
                <Building2 className="mx-auto size-9" />
                <p className="mt-2 text-xs font-bold uppercase tracking-widest">
                  Northbridge University
                </p>
                <h2 className="mt-6 font-serif text-2xl font-bold">Certificate of Graduation</h2>
                <p className="mt-4 text-xs text-slate-500">Awarded to</p>
                <p className="font-serif text-xl font-bold text-blue-700">Priya Sharma</p>
                <p className="mt-4 text-xs">Bachelor of Technology · Computer Science</p>
              </div>
            </div>
          </div>
          <h3 className="mt-6 font-bold dark:text-white">Document metadata</h3>
          <dl className="mt-4 grid grid-cols-2 gap-4 text-sm">
            {[
              ['Student', 'Priya Sharma'],
              ['Registration no.', 'NBU/2021/0482'],
              ['Issue date', 'May 28, 2025'],
              ['Graduation year', '2025'],
              ['File hash', '9f86d081…0a08'],
              ['Signature', 'ECDSA P-256'],
            ].map(([a, b]) => (
              <div key={a}>
                <dt className="text-xs text-slate-400">{a}</dt>
                <dd className="mt-1 font-semibold dark:text-white">{b}</dd>
              </div>
            ))}
          </dl>
        </Card>
        <div className="space-y-5">
          <Card className="p-5">
            <div className="flex items-center gap-3">
              <span className="grid size-11 place-items-center rounded-full bg-emerald-50 text-emerald-600 dark:bg-emerald-500/10">
                <ShieldCheck className="size-5" />
              </span>
              <div>
                <h3 className="font-bold dark:text-white">Integrity report</h3>
                <p className="text-xs text-emerald-600">All trust checks passed</p>
              </div>
            </div>
            <div className="mt-5 space-y-3">
              {[
                'Trusted issuing institution',
                'Valid digital signature',
                'Document hash matched',
                'Certificate not revoked',
              ].map((x) => (
                <div
                  key={x}
                  className="flex items-center gap-2 text-sm text-slate-600 dark:text-slate-300"
                >
                  <CheckCircle2 className="size-4 text-emerald-500" />
                  {x}
                </div>
              ))}
            </div>
          </Card>
          <Card className="p-5">
            <h3 className="font-bold dark:text-white">Verification timeline</h3>
            <div className="mt-5">
              {timeline.map(([a, b], i) => (
                <div key={a} className="relative flex gap-3 pb-5 last:pb-0">
                  <div className="relative z-10 mt-1 size-3 rounded-full border-2 border-white bg-blue-600 ring-2 ring-blue-100 dark:border-slate-900 dark:ring-blue-900" />
                  {i < timeline.length - 1 && (
                    <i className="absolute left-[5px] top-4 h-full w-px bg-slate-200 dark:bg-slate-700" />
                  )}
                  <div>
                    <p className="text-sm font-semibold dark:text-white">{a}</p>
                    <p className="mt-0.5 text-xs text-slate-400">{b}</p>
                  </div>
                </div>
              ))}
            </div>
          </Card>
        </div>
      </div>
    </>
  )
}

function ProfileSettings({ settings, toast }: { settings?: boolean; toast: (m: string) => void }) {
  const [twoFactor, setTwoFactor] = useState(true)
  const [emailNotes, setEmailNotes] = useState(true)
  const [security, setSecurity] = useState(true)
  if (settings)
    return (
      <>
        <PageTitle
          eyebrow="Preferences"
          title="Settings"
          description="Manage security controls, notifications and workspace preferences."
        />
        <div className="grid gap-5 xl:grid-cols-2">
          <Card className="p-6">
            <h2 className="flex items-center gap-2 font-bold dark:text-white">
              <KeyRound className="size-5 text-blue-600" />
              Account security
            </h2>
            <div className="mt-5 space-y-5">
              <Toggle
                label="Two-factor authentication"
                description="Require a second verification factor when signing in."
                enabled={twoFactor}
                set={setTwoFactor}
              />
              <Toggle
                label="Security activity emails"
                description="Receive alerts for unusual verification activity."
                enabled={security}
                set={setSecurity}
              />
              <button
                onClick={() => toast('Password reset link prepared')}
                className="w-full rounded-xl border border-slate-200 py-2.5 text-sm font-bold dark:border-slate-700"
              >
                Change password
              </button>
            </div>
          </Card>
          <Card className="p-6">
            <h2 className="flex items-center gap-2 font-bold dark:text-white">
              <Bell className="size-5 text-blue-600" />
              Notifications
            </h2>
            <div className="mt-5 space-y-5">
              <Toggle
                label="Verification results"
                description="Email me when a verification completes."
                enabled={emailNotes}
                set={setEmailNotes}
              />
              <Toggle
                label="Flagged document alerts"
                description="Send immediate high-risk notifications."
                enabled={security}
                set={setSecurity}
              />
              <Toggle
                label="Product updates"
                description="Receive occasional DocuVerify news."
                enabled={false}
                set={() => {}}
              />
            </div>
          </Card>
        </div>
      </>
    )
  return (
    <>
      <PageTitle
        eyebrow="Account"
        title="Profile"
        description="Keep your personal and organization details accurate and secure."
      />
      <div className="grid gap-5 xl:grid-cols-[.68fr_1.32fr]">
        <Card className="p-6 text-center">
          <span className="mx-auto grid size-20 place-items-center rounded-2xl bg-blue-100 text-2xl font-extrabold text-blue-700 dark:bg-blue-500/20 dark:text-blue-300">
            AM
          </span>
          <h2 className="mt-4 text-lg font-bold dark:text-white">Arjun Mehta</h2>
          <p className="text-sm text-slate-400">Senior Verification Analyst</p>
          <div className="mt-4 inline-flex items-center gap-1.5 rounded-full bg-emerald-50 px-3 py-1 text-xs font-bold text-emerald-700 dark:bg-emerald-500/10">
            <ShieldCheck className="size-3.5" />
            Identity verified
          </div>
        </Card>
        <Card className="p-6">
          <h2 className="font-bold dark:text-white">Personal information</h2>
          <div className="mt-5 grid gap-4 sm:grid-cols-2">
            {[
              ['Full name', 'Arjun Mehta'],
              ['Email address', 'arjun@apextalent.co'],
              ['Organization', 'Apex Talent Group'],
              ['Account type', 'Employer / Verifier'],
              ['Phone number', '+91 98765 43210'],
              ['Location', 'Mumbai, India'],
            ].map(([a, b]) => (
              <label key={a}>
                <span className="text-xs font-bold text-slate-500">{a}</span>
                <input
                  defaultValue={b}
                  className="mt-1.5 w-full rounded-xl border border-slate-200 bg-slate-50 px-3 py-2.5 text-sm dark:border-slate-700 dark:bg-slate-800"
                />
              </label>
            ))}
          </div>
          <button
            onClick={() => toast('Profile changes saved')}
            className="mt-6 rounded-xl bg-blue-600 px-5 py-2.5 text-sm font-bold text-white"
          >
            Save changes
          </button>
        </Card>
      </div>
    </>
  )
}
function Toggle({
  label,
  description,
  enabled,
  set,
}: {
  label: string
  description: string
  enabled: boolean
  set: (v: boolean) => void
}) {
  return (
    <div className="flex items-center justify-between gap-4">
      <div>
        <p className="text-sm font-semibold dark:text-white">{label}</p>
        <p className="mt-1 text-xs leading-5 text-slate-400">{description}</p>
      </div>
      <button
        aria-label={`Toggle ${label}`}
        onClick={() => set(!enabled)}
        className={`relative h-6 w-11 shrink-0 rounded-full transition ${enabled ? 'bg-blue-600' : 'bg-slate-200 dark:bg-slate-700'}`}
      >
        <i
          className={`absolute top-1 size-4 rounded-full bg-white shadow transition ${enabled ? 'left-6' : 'left-1'}`}
        />
      </button>
    </div>
  )
}

function Sidebar({ page, open, close }: { page: WorkspacePage; open: boolean; close: () => void }) {
  return (
    <>
      <div
        onClick={close}
        className={`fixed inset-0 z-40 bg-slate-950/40 backdrop-blur-sm transition lg:hidden ${open ? 'opacity-100' : 'pointer-events-none opacity-0'}`}
      />
      <aside
        className={`fixed inset-y-0 left-0 z-50 flex w-[270px] flex-col border-r border-slate-200 bg-white p-5 transition-transform dark:border-slate-800 dark:bg-slate-900 lg:translate-x-0 ${open ? 'translate-x-0' : '-translate-x-full'}`}
      >
        <div className="flex items-center justify-between">
          <Logo />
          <button onClick={close} className="lg:hidden">
            <X className="size-5" />
          </button>
        </div>
        <div className="mt-8 flex-1 overflow-y-auto">
          <p className="px-3 text-[10px] font-extrabold uppercase tracking-[.16em] text-slate-400">
            Workspace
          </p>
          <nav className="mt-2 space-y-1">
            {navItems.map((n) => (
              <Link
                key={n.page}
                href={n.href}
                onClick={close}
                className={`flex items-center gap-3 rounded-xl px-3 py-2.5 text-sm font-semibold transition ${page === n.page ? 'bg-blue-50 text-blue-700 dark:bg-blue-500/10 dark:text-blue-300' : 'text-slate-500 hover:bg-slate-50 hover:text-[#142B4A] dark:text-slate-400 dark:hover:bg-slate-800 dark:hover:text-white'}`}
              >
                <n.icon className="size-[18px]" />
                {n.label}
                {n.page === 'history' && (
                  <span className="ml-auto rounded-full bg-blue-100 px-2 py-0.5 text-[10px] text-blue-700 dark:bg-blue-500/20">
                    24
                  </span>
                )}
              </Link>
            ))}
          </nav>
          <p className="mt-7 px-3 text-[10px] font-extrabold uppercase tracking-[.16em] text-slate-400">
            Account
          </p>
          <nav className="mt-2 space-y-1">
            {secondaryNav.map((n) => (
              <Link
                key={n.page}
                href={n.href}
                onClick={close}
                className={`flex items-center gap-3 rounded-xl px-3 py-2.5 text-sm font-semibold ${page === n.page ? 'bg-blue-50 text-blue-700 dark:bg-blue-500/10 dark:text-blue-300' : 'text-slate-500 hover:bg-slate-50 dark:text-slate-400 dark:hover:bg-slate-800'}`}
              >
                <n.icon className="size-[18px]" />
                {n.label}
              </Link>
            ))}
          </nav>
        </div>
        <Link
          href="/institution-dashboard"
          className="mb-4 rounded-xl bg-[#142B4A] p-4 text-white shadow-lg dark:bg-blue-600"
        >
          <div className="flex items-center gap-2 text-sm font-bold">
            <Building2 className="size-4" />
            Institution portal
          </div>
          <p className="mt-1 text-[11px] text-blue-100">Issue trusted credentials</p>
        </Link>
        <Link
          href="/"
          className="flex items-center gap-3 border-t border-slate-100 pt-4 text-sm font-semibold text-slate-500 dark:border-slate-800"
        >
          <LogOut className="size-4" />
          Log out
        </Link>
      </aside>
    </>
  )
}

export default function WorkspaceApp({ page }: { page: WorkspacePage }) {
  const [dark, setDark] = useState(false)
  const [menu, setMenu] = useState(false)
  const [toastMessage, setToastMessage] = useState('')
  const timer = useRef<ReturnType<typeof setTimeout> | null>(null)
  const toast = (message: string) => {
    setToastMessage(message)
    if (timer.current) clearTimeout(timer.current)
    timer.current = setTimeout(() => setToastMessage(''), 2800)
  }
  const content = useMemo(() => {
    switch (page) {
      case 'dashboard':
        return <Dashboard toast={toast} />
      case 'verify':
        return <VerifyPage toast={toast} />
      case 'documents':
        return <DocumentsPage toast={toast} />
      case 'issued':
        return <DocumentsPage issued toast={toast} />
      case 'history':
        return <HistoryPage />
      case 'institutions':
        return <InstitutionsPage />
      case 'institution-dashboard':
        return <InstitutionDashboard toast={toast} />
      case 'document-details':
        return <DocumentDetails toast={toast} />
      case 'profile':
        return <ProfileSettings toast={toast} />
      case 'settings':
        return <ProfileSettings settings toast={toast} />
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [page])
  return (
    <div className={dark ? 'dark' : ''}>
      <div className="min-h-screen bg-[#F8FAFC] text-slate-700 transition-colors dark:bg-slate-950 dark:text-slate-200">
        <Sidebar page={page} open={menu} close={() => setMenu(false)} />
        <div className="lg:pl-[270px]">
          <header className="sticky top-0 z-30 flex h-16 items-center border-b border-slate-200/80 bg-white/90 px-4 backdrop-blur-xl dark:border-slate-800 dark:bg-slate-900/90 sm:px-7">
            <button onClick={() => setMenu(true)} className="mr-3 lg:hidden">
              <Menu className="size-5" />
            </button>
            <div className="lg:hidden">
              <Logo compact />
            </div>
            <label className="relative ml-auto hidden w-72 md:block">
              <Search className="absolute left-3 top-1/2 size-4 -translate-y-1/2 text-slate-400" />
              <input
                placeholder="Search documents, IDs…"
                className="w-full rounded-xl border border-slate-200 bg-slate-50 py-2 pl-10 pr-3 text-xs outline-none focus:border-blue-500 dark:border-slate-700 dark:bg-slate-800"
              />
            </label>
            <div className="ml-auto flex items-center gap-2 md:ml-4">
              <button
                onClick={() => setDark(!dark)}
                aria-label="Toggle dark mode"
                className="grid size-9 place-items-center rounded-xl border border-slate-200 bg-white text-slate-500 dark:border-slate-700 dark:bg-slate-800 dark:text-amber-300"
              >
                {dark ? <Sun className="size-4" /> : <Moon className="size-4" />}
              </button>
              <button className="relative grid size-9 place-items-center rounded-xl border border-slate-200 bg-white text-slate-500 dark:border-slate-700 dark:bg-slate-800">
                <Bell className="size-4" />
                <i className="absolute right-2 top-2 size-1.5 rounded-full bg-red-500" />
              </button>
              <span className="ml-1 hidden h-8 w-px bg-slate-200 dark:bg-slate-700 sm:block" />
              <div className="hidden items-center gap-2 sm:flex">
                <span className="grid size-9 place-items-center rounded-xl bg-blue-100 text-xs font-extrabold text-blue-700 dark:bg-blue-500/20 dark:text-blue-300">
                  AM
                </span>
                <div>
                  <p className="text-xs font-bold dark:text-white">Arjun Mehta</p>
                  <p className="text-[10px] text-slate-400">Verifier</p>
                </div>
              </div>
            </div>
          </header>
          <main className="mx-auto max-w-[1500px] p-4 sm:p-7 lg:p-8">{content}</main>
        </div>
        {toastMessage && (
          <div className="fixed bottom-5 right-5 z-[100] flex max-w-sm items-center gap-3 rounded-xl bg-[#142B4A] px-4 py-3 text-sm font-semibold text-white shadow-2xl">
            <CheckCircle2 className="size-5 text-emerald-400" />
            {toastMessage}
          </div>
        )}
      </div>
    </div>
  )
}
