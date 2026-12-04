import Link from 'next/link'
import { ShieldCheck } from 'lucide-react'

export default function Brand({ light = false }: { light?: boolean }) {
  return (
    <Link href="/" aria-label="DocuVerify home" className="inline-flex items-center gap-2.5">
      <span
        className={`grid size-9 place-items-center rounded-xl ${light ? 'bg-white/10 text-white' : 'bg-blue-600 text-white'}`}
      >
        <ShieldCheck size={21} strokeWidth={2.2} />
      </span>
      <span
        className={`text-[19px] font-bold tracking-tight ${light ? 'text-white' : 'text-[#142B4A]'}`}
      >
        Docu<span className={light ? 'text-teal-300' : 'text-blue-600'}>Verify</span>
      </span>
    </Link>
  )
}
