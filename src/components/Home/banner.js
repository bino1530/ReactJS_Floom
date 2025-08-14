import bannerpink from "../../assets/images/index/background_pink.avif"
import bannerleft1 from '../../assets/images/index/Monthly_Flowers.avif'
import bannerright1 from '../../assets/images/index/Flowers-Delivery.jpg'
import bannerleft2 from '../../assets/images/index/Flowers-Birthday.jpg'
import bannerright2 from '../../assets/images/index/Visit1.jpg'

const Banner = () => {
    return(
<div class="bg-pink view-show">
        <div class="floom-row">
          <div class="floom-info">
            <div class="floom-info-topic">
              <h1>
                Unique flowers & gifts by local florists across the U.S.
              </h1>
            </div>
            <div class="floom-info-zip">
              <i class="fa-solid fa-house fa-xl"></i>
              <input type="text" placeholder="Address" />
              <i class="fa-solid fa-calendar fa-xl"></i>
              <select name="" id="">
                <option value=""></option>
              </select>
              <button href="" class="button-shop">Shop Now</button>
            </div>
            <div class="floom-info-check">
              <p>
                <i class="fa-solid fa-circle-check fa-xl"></i> What you see is
                what you get guarantee
              </p>
              <p>
                <i class="fa-solid fa-circle-check fa-xl"></i> Same-day &
                next-day delivery
              </p>
              <p>
                <i class="fa-solid fa-circle-check fa-xl"></i> Over 4000
                lovingly-made, seasonal bouquets to choose from
              </p>
            </div>
          </div>
          <div class="floom-ads">
            <img src={bannerpink} alt="" />
          </div>
        </div>
        <div class="seller-row">
        <div class="col-12 col-12-sm col-12-lg">
          <p>
            Simply the best , better than all the rest - according to you.
            <strong>Shop Now</strong>
          </p>
        </div>
      </div>
      </div>
    )
}

const BannerStore = () => {
  return (
    <>
    <div class="banner-of-store">
        <div class="grid">
          <div class="Monthly_Flowers view-left">
            <div class="Monthly_Flowers-image">
              <img src={bannerleft1} alt="" />
            </div>
            <div class="Monthly_Flowers-info">
              <p>45,000 5-Star Reviews</p>
              <h1>
                Monthly Flower <br />
                Subscriptions
              </h1>
              <p>
                Get a monthly mood boost with fresh flowers on repeat!
                Starting at $48 + free shipping.
              </p>
              <div class="starts-subscription">
                <button href="">Start A Subscription</button>
              </div>
            </div>
          </div>
        </div>
        <div class="grid">
          <div class="Flowers-Delivery view-right">
            <div class="Flowers-Delivery-image">
              <img src={bannerright1} alt="" />
            </div>
            <div class="Flowers-Delivery-info">
              <p>NYC, LA, CHI + MORE</p>
              <h1>
                Flowers Delivered <br />
                TODAY
              </h1>
              <p>
                Whoops moment? Let flowers save the day. 🌸 A little bloom, a
                big smile! 🌿
              </p>
              <div class="Order-Same-Day">
                <button href="">Order Same Day</button>
              </div>
            </div>
          </div>
        </div>
        <div class="grid">
          <div class="Birthday-Flowers view-left">
            <div class="Birthday-Flowers-image">
              <img src={bannerleft2} alt="" />
            </div>
            <div class="Birthday-Flowers-info">
              <h1>
                Birthday Bouquets <br />
                that WOW
              </h1>
              <p>
                Not sure what to get them? Flowers are always a good idea.
              </p>
              <div class="Shop-Birthday">
                <button href="">Shop Birthday</button>
              </div>
            </div>
          </div>
        </div>

        <div class="grid">
          <div class="Visit-My-Flowers view-right">
            <div class="Visit-My-Flowers-image">
              <img src={bannerright2} alt="" />
            </div>
            <div class="Visit-My-Flowers-info">
              <p>OPEN IN SF, SD, LA + OC</p>
              <h1>
                Visit Our <br />
                Flower Shops
              </h1>
              <p>
                Shop for Floom at select Whole Foods Markets or at our retail
                location in LA
              </p>
              <div class="Shop-Now">
                <button href="">Shop Now</button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </>
  )
}

export {Banner , BannerStore};