import marca from '../assets/logo-marca.webp';
import adg from '../assets/logo-adg.webp';

export default function Logo({ className = '' }) {
  return (
    <span className={`inline-flex items-center gap-2.5 ${className}`}>
      <img src={marca} alt="" width="164" height="164" className="size-11" />
      <span className="flex flex-col">
        <img src={adg} alt="" width="338" height="116" className="h-[1.45rem] w-auto self-start" />
        <span className="mt-1 text-[0.69rem] font-medium leading-none text-roxo-100">
          Consultoria &amp; Marketing
        </span>
      </span>
    </span>
  );
}
