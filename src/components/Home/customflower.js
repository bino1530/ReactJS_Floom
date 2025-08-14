import CustomFlower1 from '../../assets/images/index/floom-birthday-category.avif'
import CustomFlower2 from '../../assets/images/index/floom-new-baby-flowers.avif'
import CustomFlower3 from '../../assets/images/index/floom-pink-hero-vday.avif'
import CustomFlower4 from '../../assets/images/index/floom-sympathy-hero.avif'
const CustomFlower = () => {
    return (
        <div className="grid">
        <div className="Custom-Flowers view-show">
          <h2>Custom-Crafted to Fit your Unique Needs</h2>
          <p className="Custom-Flowers-Content">
            Looking for the perfect gift for someone special? Our artisan
            florists expertly craft stunning flower arrangements for any
            occasion. Whether it’s a birthday, anniversary, or just because,
            we create unique bouquets that you can rely on, and are sure to
            impress.
          </p>
        </div>
        <div className="Custom-Flowers-Row row view-show">
          <div className="Custom-Flowers-Col col-lg-3 col-sm-6 col-12">
            <div className="Custom-Flowers-image common-title title-birthdays">
              <img
                src={CustomFlower1}
                alt="" />
            </div>
          </div>
          <div className="Custom-Flowers-Col col-lg-3 col-sm-6 col-12">
            <div className="Custom-Flowers-image common-title title-new-baby">
              <img
                src={CustomFlower2}
                alt="" />
            </div>
          </div>
          <div className="Custom-Flowers-Col col-lg-3 col-sm-6 col-12">
            <div className="Custom-Flowers-image common-title title-anniversary">
              <img
                src={CustomFlower3}
                alt="" />
            </div>
          </div>
          <div className="Custom-Flowers-Col col-lg-3 col-sm-6 col-12">
            <div className="Custom-Flowers-image common-title title-sympathy">
              <img src={CustomFlower4} alt="" />
            </div>
          </div>
        </div>
      </div>
    )
}
export default CustomFlower