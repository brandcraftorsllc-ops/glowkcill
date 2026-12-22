import VideoPlayer from '../../components/VideoPlayer';
import { videos } from '../../data/media';
import { homeVideos } from '../../data/site';

export default function HomeVideos() {
  return (
    <section id="videos" className="bg-[#0D0D12] py-16 md:py-24">
      <div className="mx-auto max-w-[1240px] px-4 sm:px-6">
        <h2 className="max-w-[62ch] text-[17px] leading-[1.65] text-white/85 lg:text-[21px]">{homeVideos.title}</h2>
        <div className="mt-8 grid gap-8 md:grid-cols-2">
          <VideoPlayer video={videos.warmCozy} />
          <VideoPlayer video={videos.details} />
        </div>
      </div>
    </section>
  );
}
