import promoVideo from "../assets/media/video/palamos_video.mp4";
import editedPoster from "../assets/media/images/palamos.jpg";
import ambientAudio from "../assets/media/audio/palamos_vida_mediterrania.mp3";

function MediaShowcase() {
  return (
    <section id="multimedia" className="section media-section">
      <h2>Experience Palamós</h2>
      <p className="section-subtitle">
        Immerse yourself in the Mediterranean atmosphere of Palamós, from its
        scenic coastline and fishing port to the charm of its historic coves.
      </p>

      <div className="media-grid">
        <article className="media-card media-card-wide">
          <h3>Palamós from the Air</h3>
          <p className="media-desc">
            Aerial views over the old town, fishing harbour, and the rugged
            coastline along the Camí de Ronda.
          </p>
          <video controls preload="metadata" className="media-video">
            <source src={promoVideo} type="video/mp4" />
            Your browser does not support the video tag.
          </video>
        </article>

        <article className="media-card">
          <h3>Cala S&apos;Alguer</h3>
          <p className="media-desc">
            Declared a Cultural Asset of National Interest, this picturesque cove
            preserves its historic white fishermen&apos;s huts with colourful wooden doors.
          </p>
          <img
            src={editedPoster}
            alt="Historic fishermen's huts at Cala S'Alguer in Palamós"
            className="media-image"
          />
        </article>

        <article className="media-card audio-card">
          <span className="audio-badge">Soundscape</span>
          <h3>Mediterranean Soundtrack</h3>
          <p className="media-desc">
            Relaxing coastal melodies inspired by Palamós, its seafaring
            tradition, and the laid-back spirit of the Costa Brava.
          </p>
          <audio controls className="media-audio">
            <source src={ambientAudio} type="audio/mpeg" />
            Your browser does not support the audio element.
          </audio>
        </article>
      </div>
    </section>
  );
}

export default MediaShowcase;