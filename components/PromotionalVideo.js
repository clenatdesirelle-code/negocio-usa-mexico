export default function PromotionalVideo({ english }) {
  return (
    <div className="home-video">
      <p className="home-video__label">{english ? 'Discover The Corridor Builder' : 'Descubre The Corridor Builder'}</p>
      <video controls playsInline preload="metadata" aria-label={english ? 'The Corridor Builder promotional video' : 'Video promocional de The Corridor Builder'}>
        <source src="/video/promotional.mp4" type="video/mp4" />
        {english ? 'Your browser does not support video playback.' : 'Tu navegador no admite la reproducción de video.'}
      </video>
    </div>
  );
}
