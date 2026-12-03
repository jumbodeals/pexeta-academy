import Link from "next/link";
import Image from "next/image";
import { AUTHOR_URL, EDITOR } from "@/lib/site";
import { fmtDate } from "@/lib/cat";

export default function EditorBox({ date }: { date: string }) {
  return (
    <div className="my-6 flex gap-3 rounded-xl border border-line bg-paper p-4 text-sm">
      <Link href={AUTHOR_URL} className="shrink-0">
        <Image src={EDITOR.photo} alt={EDITOR.name} width={44} height={44} className="h-11 w-11 rounded-full object-cover" />
      </Link>
      <div>
        <p>By <Link href={AUTHOR_URL} className="font-bold underline-offset-2 hover:underline">{EDITOR.name}</Link> · {EDITOR.credentials}</p>
        <p className="mt-1 text-muted">Last updated {fmtDate(date)} · <Link href="/editorial-policy" className="underline">How we write and check</Link></p>
      </div>
    </div>
  );
}
