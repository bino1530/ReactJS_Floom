import media1 from '../../assets/media/bed_side_bouquet (1080p).mp4'
import media2 from '../../assets/media/floom-uk-london-sameday_delivery-editorial3 (1080p).mp4'
import media3 from '../../assets/media/untitled (1080p).mp4'
const Media = () => {
    return (
        <>
        <div className="grid">
      <div className="Media-From-Guest view-show">
        <div className="Media-row">
          <div className="media">
            <div className="video-overlay"></div>
            <video className="media-1-source media-position" autoplay muted loop>
              <source
                src={media1}
                type="video/mp4" />
            </video>
          </div>
          <div className="media">
            <div className="video-overlay-bottom"></div>
            <video className="media-2-source media-position" autoplay muted loop>
              <source
                src={media2}
                type="video/mp4" />
            </video>
          </div>
          <div className="media">
            <div className="video-overlay"></div>
            <video className="media-3-source media-position" autoplay muted loop>
              <source
                src={media3}
                type="video/mp4" />
            </video>
          </div>
        </div>
      </div>
      </div>
        </>
    )
}
export default Media;