interface VideoModalProps {
  src: string | null;
  onClose: () => void;
}

export default function VideoModal({ src, onClose }: VideoModalProps) {
  if (!src) return null;

  return (
    <div
      className="fixed inset-0 bg-black/80 z-50 flex items-center justify-center p-4"
      onClick={onClose}
    >
      <div
        className="relative w-full max-w-4xl"
        onClick={(e) => e.stopPropagation()}
      >
        <button
          className="absolute -top-10 right-0 text-white text-3xl"
          onClick={onClose}
        >
          ×
        </button>

        <video src={src} controls autoPlay className="w-full rounded-xl" />
      </div>
    </div>
  );
}
