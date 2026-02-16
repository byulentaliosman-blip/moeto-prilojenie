import { useRef, useState } from "react";

interface VideoPlayerProps {
  src: string;
}

const VideoPlayer: React.FC<VideoPlayerProps> = ({ src }) => {
  const videoRef = useRef<HTMLVideoElement>(null);
  const [isPlaying, setIsPlaying] = useState(false);

  const togglePlay = () => {
    const video = videoRef.current;
    if (!video) return;

    // Спира всички други видеа (за да не се наслагват звуци)
    const allVideos = document.querySelectorAll(
      "video"
    ) as NodeListOf<HTMLVideoElement>;
    allVideos.forEach((v) => {
      if (v !== video) v.pause();
    });

    video.muted = false; // включваме звук
    if (video.paused) {
      video.play();
      setIsPlaying(true);
    } else {
      video.pause();
      setIsPlaying(false);
    }
  };

  return (
    <div className="relative w-full h-full group cursor-pointer">
      <video
        ref={videoRef}
        src={src}
        loop
        className="w-full h-full object-cover"
        onClick={togglePlay} // клик върху видео → пуска/спира
      />
      <button
        className="absolute inset-0 m-auto w-16 h-16 bg-amber-500/80 hover:bg-amber-600/90 text-white rounded-full flex items-center justify-center pointer-events-auto"
        onClick={(e) => {
          e.stopPropagation(); // да не се задейства и клика върху видео
          togglePlay();
        }}
      >
        {isPlaying ? (
          <svg
            xmlns="http://www.w3.org/2000/svg"
            className="h-8 w-8"
            fill="none"
            viewBox="0 0 24 24"
            stroke="currentColor"
            strokeWidth={2}
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              d="M10 9v6m4-6v6"
            />
          </svg>
        ) : (
          <svg
            xmlns="http://www.w3.org/2000/svg"
            className="h-8 w-8"
            fill="none"
            viewBox="0 0 24 24"
            stroke="currentColor"
            strokeWidth={2}
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              d="M14.752 11.168l-6.586-3.79A1 1 0 007 8.21v7.58a1 1 0 001.166.98l6.586-1.42a1 1 0 00.66-.92v-1.5a1 1 0 00-.66-.92z"
            />
          </svg>
        )}
      </button>
    </div>
  );
};

export default VideoPlayer;
