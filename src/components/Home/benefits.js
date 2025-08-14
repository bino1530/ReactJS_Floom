import icon1 from '../../assets/images/index/Flowers-eyes.gif'
import icon2 from '../../assets/images/index/sun.gif'
import icon3 from '../../assets/images/index/hands.gif'
const Benefit = () => {
    return(
        <>
        <div className="Floom-Benefits view-show">
        <h2>Why send flowers with Floom?</h2>
        <div className="Floom-Benefits-Row row">
          <div className="Floom-Benefits-col col-lg-4 col-sm-12 col-12">
            <div className="Floom-Benefits-image">
              <img src={icon1} alt="" />
              <p><strong>What you see is what you get</strong></p>
              <p>
                Love the bouquet on your screen? That's exactly what our local
                florist will prepare freshly for your order... or your money
                back!
              </p>
            </div>
          </div>
          <div className="Floom-Benefits-col col-lg-4 col-sm-12 col-12">
            <div className="Floom-Benefits-image">
              <img src={icon2} alt="" />
              <p><strong>Always unique, never generic </strong></p>
              <p>
                We only work with the most talented and unique artisans, and
                we're passionate about supporting our skilled family of
                florists.
              </p>
            </div>
          </div>
          <div className="Floom-Benefits-col col-lg-4 col-sm-12 col-12">
            <div className="Floom-Benefits-image">
              <img src={icon3} alt="" />
              <p><strong>Hand-delivered with care and attention</strong></p>
              <p>
                Each of our orders is professionally arranged, wrapped and
                safely delivered with a hand-written card… on the exact day
                that you need it.
              </p>
            </div>
          </div>
        </div>
      </div>
        </>
    )
}
export default Benefit