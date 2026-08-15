import { useStore } from "../store/StoreContext";

export default function Toasts() {
  const { toasts } = useStore();
  return (
    <div className="fixed bottom-6 inset-x-0 z-[90] flex flex-col items-center gap-2 px-4 pointer-events-none">
      {toasts.map((t) => (
        <div
          key={t.id}
          role="status"
          className="animate-fade-up bg-charcoal text-ivory text-[13px] tracking-wide px-6 py-3.5 shadow-soft max-w-sm text-center"
        >
          {t.message}
        </div>
      ))}
    </div>
  );
}
