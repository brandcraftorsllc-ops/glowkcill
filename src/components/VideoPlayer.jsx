/** Titled video with native controls. Nothing is downloaded except the poster until the visitor presses play. */
export default function VideoPlayer({ video, className = '' }) {
  return (
    <figure className={className}>
      <video
        controls
        playsInline
        preload="none"
        poster={video.poster}
        aria-label={video.title}
        width={video.vertical ? 1080 : 1920}
        height={video.vertical ? 1920 : 1080}
        className={`w-full rounded-3xl border border-white/10 bg-black ${video.vertical ? 'ratio-9-16' : 'aspect-video'}`}
      >
        <source src={video.src} type="video/mp4" />
        {video.captions ? <track kind="captions" src={video.captions} srcLang="en" label="English" default /> : null}
      </video>
      <figcaption className="mt-4 font-heading text-[17px] font-bold leading-snug lg:text-[18px]">{video.title}</figcaption>
    </figure>
  );
}
