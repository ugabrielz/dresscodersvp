type LogoProps = {
  light?: boolean;
};

export default function Logo({ light = false }: LogoProps) {
  return (
    <div className="flex flex-col items-center justify-center select-none">
      <span
        className={`font-serif text-3xl tracking-[0.7rem] ${
          light ? "text-white" : "text-[#202020]"
        }`}
      >
        J M
      </span>

      <div
        className={`mt-3 h-px w-20 ${
          light ? "bg-white/50" : "bg-[#B08D57]"
        }`}
      />
    </div>
  );
}