import Image from "next/image";
import { Link } from "@/i18n/navigation";
import hero from "@/Assets/hero.png";

export default function PageBanner({
  title,
  subtitle,
  back,
}: {
  title: string;
  subtitle: string;
  back: string;
}) {
  return (
    <section className="relative isolate overflow-hidden bg-vert px-5 pb-24 pt-8 text-white md:pb-32">
      <Image src={hero} alt="" fill priority sizes="100vw" className="-z-20 object-cover" />
      <div className="absolute inset-0 -z-10 bg-vert/80" />
      <div className="absolute inset-x-0 bottom-0 -z-10 h-20 bg-gradient-to-b from-transparent to-ivoire" />

      <div className="mx-auto max-w-6xl">
        <Link href="/" className="glass-btn glass-btn--light !px-4 !py-2">
          <span aria-hidden="true">←</span>
          {back}
        </Link>

        <div className="mt-10 text-center md:mt-14">
          <h1 className="font-serif text-4xl md:text-6xl">{title}</h1>
          <p className="mx-auto mt-4 max-w-xl text-lg text-white/90">{subtitle}</p>
          <span className="mx-auto mt-8 block h-px w-24 bg-or" />
        </div>
      </div>
    </section>
  );
}