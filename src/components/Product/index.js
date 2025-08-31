import {IoReloadOutline} from 'react-icons/io5'

import './index.css'

function Product() {
  const openMsg = () => {
    document.getElementById('dropdownMsg').style.display = 'block'
  }

  const closeMsg = () => {
    document.getElementById('dropdownMsg').style.display = 'none'
  }

  return (
    <section className="product">
      <div className="pro-part1">
        <img
          src="https://res.cloudinary.com/dl8s05geg/image/upload/v1756576073/Container_xxmdnx.png"
          alt="img2"
        />
        <div>
          <img
            src="https://res.cloudinary.com/dl8s05geg/image/upload/v1756576163/14_yictr4.png"
            alt="image1"
          />
          <img
            className="img-2"
            src="https://res.cloudinary.com/dl8s05geg/image/upload/v1756576182/modal-opener_zoahha.png"
            alt="image2"
          />
        </div>
        <img
          src="https://res.cloudinary.com/dl8s05geg/image/upload/v1756576574/12_hkzzeh.png"
          alt="image3"
        />
        <div>
          <img
            src="https://res.cloudinary.com/dl8s05geg/image/upload/v1756576658/Item_Link_f9nzgy.png"
            alt="image4"
          />
          <img
            className="img-2"
            src="https://res.cloudinary.com/dl8s05geg/image/upload/v1756576688/rnfwvocs1ravfeip3f54.png"
            alt="image4"
          />
        </div>
        <div>
          <img
            src="https://res.cloudinary.com/dl8s05geg/image/upload/v1756576754/2_nrskfv.png"
            alt="image4"
          />
          <img
            className="img-2"
            src="https://res.cloudinary.com/dl8s05geg/image/upload/v1756576802/3_d5j1lx.png"
            alt="image4"
          />
        </div>
      </div>

      <div className="product-right">
        <p className="pro-manuka">Manuka Honey</p>
        <p className="product-rating">
          UMF™ 24+ <br />
          MGO 1122+
        </p>

        <div className="dropdown-container">
          <button type="button" onClick={openMsg} className="dropdown-btn">
            What is UMF and MGO?
          </button>

          <div id="dropdownMsg" className="dropdown-msg">
            <div className="drop-box2">
              <p>
                <span className="f-size">UMF </span>is the strength and purity
                rating of Manuka honey.
              </p>
              <div className="umf2">
                <span className="cclr1">10+</span>
                <span className="cclr2">15+</span>
                <span className="cclr3">20+</span>
                <span className="cclr4">24+</span>
                <span className="cclr5">26+</span>
                <span className="cclr6">28+</span>
                <span className="cclr7">30+</span>
              </div>
              <p>
                The higher the number, the greater the potency and rarity of
                Manuka honey.
              </p>
            </div>
            <div className="drop-box">
              <p>
                <span className="f-size">MGO </span> is the key natural compound
                that gives Manuka honey its antibacterial strength.
              </p>
              <div className="umf2">
                <span className="cclr1">263+</span>
                <span className="cclr2">514+</span>
                <span className="cclr3">829+</span>
                <span className="cclr4">1122+</span>
                <span className="cclr5">1282+</span>
                <span className="cclr6">1450+</span>
                <span className="cclr7">1620+</span>
              </div>
              <p>
                The higher the number, the higher the antibacterial properties
                in the honey.
              </p>
            </div>
            <div className="d-btn">
              <button type="button" onClick={closeMsg} className="close-btn">
                Close
              </button>
            </div>
          </div>
        </div>

        <div className="product-opt">
          <p>The Optimiser</p>
          <div className="h-pro">
            <img
              className="heart"
              src="https://res.cloudinary.com/dl8s05geg/image/upload/v1756643708/Container_ru2flr.png"
              alt="heart"
            />
            <p>825 REVIEWS</p>
          </div>
        </div>

        <div className="product-info">
          <p>
            For those times in life when quality comes first. This pure UMF™
            Manuka Honey is powerfully active, sourced from wild and rugged
            locations around Aotearoa New Zealand and great for almost all uses.
            It has a full, delicious flavour and your body willlove you for it.
          </p>
        </div>

        <div className="img-row">
          <img
            className="pro-certificate"
            src="https://res.cloudinary.com/dl8s05geg/image/upload/v1756571483/certifications_alplil.png"
            alt="certificate1"
          />
          <img
            className="pro-certificate"
            src="https://res.cloudinary.com/dl8s05geg/image/upload/v1756571571/4_gqtfp2.png"
            alt="certificate4"
          />
          <img
            className="pro-certificate"
            src="https://res.cloudinary.com/dl8s05geg/image/upload/v1756571404/5_xkco2y.png"
            alt="certificate2"
          />

          <img
            className="pro-certificate"
            src="https://res.cloudinary.com/dl8s05geg/image/upload/v1756571435/6_u9jyqf.jpg"
            alt="certificate3"
          />
          <img
            className="pro-certificate"
            src="https://res.cloudinary.com/dl8s05geg/image/upload/v1756571610/67_r5jyjp.png"
            alt="certificate5"
          />
          <img
            className="pro-certificate"
            src="https://res.cloudinary.com/dl8s05geg/image/upload/v1756571650/8_o4d2wl.png"
            alt="certificate6"
          />
        </div>
        <div>
          <p>SIZE (SELECT ONE</p>
          <p>Varient: 125g | 4.4oz</p>
        </div>
        <div className="image-pro">
          <img
            src="https://res.cloudinary.com/dl8s05geg/image/upload/v1756572115/Label_Label_paints_hrcjon.png"
            alt="img2"
          />
          <img
            src="https://res.cloudinary.com/dl8s05geg/image/upload/v1756572035/7_oyjcjo.png"
            alt="img1"
          />

          <img
            src="https://res.cloudinary.com/dl8s05geg/image/upload/v1756572168/9_z3zulu.png"
            alt="img3"
          />
          <img
            src="https://res.cloudinary.com/dl8s05geg/image/upload/v1756572201/10_s8s3ui.png"
            alt="img4"
          />
          <br />
          <img
            src="https://res.cloudinary.com/dl8s05geg/image/upload/v1756572231/11_vwkcgy.png"
            alt="img5"
          />
          <img
            src="https://res.cloudinary.com/dl8s05geg/image/upload/v1756572266/13_ju6z2a.png"
            alt="img6"
          />
          <img
            src="https://res.cloudinary.com/dl8s05geg/image/upload/v1756572300/25_ogoffo.png"
            alt="img7"
          />
        </div>
        <p className="pro-payment">PAYMENTS OPTIONS (SELECT ONE)</p>
        <div className="pro-pay">
          <div className="pro-dir">
            <div className="pro-pays">
              <div className="pro-font">
                <p>
                  One-time
                  <br />
                  <span>purchase</span>
                </p>
              </div>
              <div className="pro-font">
                <p>
                  $55.88 <br />
                  <span>USD</span>
                </p>
              </div>
            </div>
            <div className="pro-pays2">
              <div className="pro-font1">
                <p>
                  Subscribe & save
                  <br />
                  <span>$44.70</span>
                </p>
              </div>
              <div className="pro-font1">
                <p>
                  20% <br />
                  <span>USD</span>
                </p>
              </div>
            </div>
          </div>
          <p className="load">
            <IoReloadOutline />
            What is a Subscription?
          </p>
        </div>

        <p>SELECT QUANTITY</p>
        <div className="select">
          <div className="sel-font">
            <p>-</p>
            <p>1</p>
            <p>+</p>
          </div>
          <button type="button" className="add-cart">
            ADD TO CART
          </button>
        </div>
        <div className="beauty">
          <img
            src="https://res.cloudinary.com/dl8s05geg/image/upload/v1756636601/Frame_1484578601_wrewwk.png"
            alt="bund"
          />
          <div className="b-part">
            <div className="b-row">
              <div className="b-align">
                <img
                  src="https://res.cloudinary.com/dl8s05geg/image/upload/v1756573039/image_bmbawv.png"
                  alt="img8"
                />
                <p>UMF 20+</p>
                <button type="button" className="drop-btn">
                  250g
                  <img
                    src="https://res.cloudinary.com/dl8s05geg/image/upload/v1756642129/nrk_arrow-dropdown_gzou4q.png"
                    alt="drop"
                  />
                </button>
              </div>
              <div>
                <p className="b-plus">+</p>
              </div>
              <div className="b-align">
                <img
                  src="https://res.cloudinary.com/dl8s05geg/image/upload/v1756573086/1_pgb7t8.png"
                  alt="img9"
                />
                <p>UMF 20+</p>
                <button type="button" className="drop-btn">
                  250g
                  <img
                    src="https://res.cloudinary.com/dl8s05geg/image/upload/v1756642129/nrk_arrow-dropdown_gzou4q.png"
                    alt="drop"
                  />
                </button>
              </div>
              <div>
                <p className="b-plus">+</p>
              </div>
              <div className="b-align">
                <img
                  src="https://res.cloudinary.com/dl8s05geg/image/upload/v1756573166/image_152_b0juur.png"
                  alt="img1"
                />
                <p>
                  Wooden
                  <br /> Spoon
                </p>
              </div>
            </div>

            <div className="add-row">
              <p>
                <span className="four">$478.75USD</span>
                <span className="three">$430.88 USD</span>
                <span className="ten">Save 10%</span>
              </p>

              <button type="button" className="add-btn">
                ADD BUNDLE TO CART
              </button>
            </div>
          </div>
        </div>
        <div className="c-row">
          <img
            className="c-img"
            src="https://res.cloudinary.com/dl8s05geg/image/upload/v1756573836/Colourclub_Logo_dhkez3.png"
            alt="img2"
          />

          <p>
            Colourclub members earn up to <span className="fifty-six">56</span>
            reward points when buy this item. Sign up or log in
          </p>
        </div>
        <div className="delivery">
          <div>
            <p>DELIVERY</p>
            <p>FREE DELIVERY ON ORDERS OVER $30</p>
          </div>
          <div>
            <p>ESTIMATED DELIVERY DATE:</p>

            <p>Jun 9 - Jun 13 to</p>
          </div>
        </div>
        <hr className="line1" />
        <p>AFTER PAY</p>
        <p className="c-mar">
          or 4 interest-free payments of $13.97 with
          <img
            className="coin-img"
            src="https://res.cloudinary.com/dl8s05geg/image/upload/v1756642814/Vector_abycby.png"
            alt="coin"
          />
          <span className="arter">Afterpay</span>
        </p>
        <hr className="line1" />
        <p>UMF™ SCALE</p>
        <div className="umf">
          <span className="clr1">UMF™ 10+</span>
          <span className="clr2">UMF™ 15+</span>
          <span className="clr3">UMF™ 20+</span>
          <span className="clr4">UMF™ 24+</span>
          <span className="clr5">UMF™ 26+</span>
          <span className="clr6">UMF™ 28+</span>
          <span className="clr7">UMF™ 30+</span>
        </div>
        <p>TASTE PROFILE</p>
        <div className="line-container">
          <hr className="line" />
          <div className="center-circle" />
        </div>
        <div className="bot">
          <p>Clean & Intense</p>
          <p>Bold & Intense</p>
        </div>
      </div>
    </section>
  )
}

export default Product
