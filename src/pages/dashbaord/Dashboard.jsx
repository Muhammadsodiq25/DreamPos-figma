import {top, total, summary,sales_purchase_top,sales_purchase_right_user, products} from "../../data/Dashboard"
import "./Dashboard.css"
import sales_purchase_left_bot_img from "../../assets/dashboard-sales_purchase-left-bot-img.png"
import salespurchaserightTopImg from "../../assets/dashboard-sales_purchase-right-top-img.png"
import salespurchaserightbotimg from "../../assets/dashboard-sales_purchase-right-bot-img.png"

const Dashboard = () => {

  const user = JSON.parse(localStorage.getItem('user'))

  return (
    <div className="dashboard">
      <div className="dashboard__top">
        <h3>{top.title} {user.name}</h3>
        <p>{top.date}</p>
      </div>
      <div className="dashboard__bot">
        <div className="dashboard__total">
        {
          total.map((cart,index) => {
            return <div className="dashboard__total__cart" style={{background:`${cart.bg}`}} key={index}>
              <img src={cart.img} alt="" />
              <div className="dashboard__total__cart__text">
                <h4>{cart.title}</h4>
                <div className="dashboard__total__cart__text__bot">
                  <h3>{cart.price}</h3>
                  <p style={{backgroundColor:`${cart.progbg}`, color:`${cart.progCol}`}}>{cart.prog}</p>
                </div>
              </div>
            </div>
          })
        }
        </div>
        <div className="dashboard__summary">
          {
            summary.map((cart,index) => {
              return <div className="dashboard__summary__cart" key={index}>
                <div className="dashboard__summary__cart__top">
                  <div>
                  <h3>{cart.price}</h3>
                  <p>{cart.type}</p>
                  </div>
                  <img src={cart.img} alt="" />
                </div>
                <div className="dashboard__summary__cart__bot">
                  <p style={{color:`${cart.progCol}`}}>{cart.prog} <span style={{color:'#646B72'}}>{cart.progSpan}</span></p>
                  <button>{cart.btn}</button>
                </div>
              </div>
            })
          }
        </div>
        <div className="sales-purchase">
          <div className="sales-purchase__left">
              <div className="sales-purchase__left__top">
                <h3>
                  <img src={sales_purchase_top.img} alt="" />

                  {sales_purchase_top.title}
                </h3>

                <div className="purchase__left__top__btns">
                  {
                    sales_purchase_top.btns.map((btn,index) => {
                      return <button key={index}>{btn}</button>
                    })
                  }
                </div>
              </div>
              <hr style={{width:'100%'}}/>
          <img style={{width:'650px'}} src={sales_purchase_left_bot_img} alt="" />
          </div>
          <div className="sales-purchase__right">
            <h3>
              <img src={salespurchaserightTopImg} alt="" />
              Overall Information
            </h3>
            <hr style={{width:'100%'}}/>
            <div className="sales-purchase__right__mid">
              {
                sales_purchase_right_user.map((cart,index) => {
                  return <div className="sales-purchase__right__mid__cart" key={index}>
                    <img src={cart.img} alt="" />
                    <p>{cart.title}</p>
                    <h3>{cart.cont}</h3>
                  </div>
                })
              }
            </div>
            <hr style={{width:'100%'}}/>
            <div className="sales-purchase__right__bot">
              <div className="sales-purchase__right__bot__top">
                <h3>Customers Overview</h3>
                <button>Today</button>
              </div>
              <img src={salespurchaserightbotimg} alt="" />
            </div>
          </div>
        </div>
        <div className="dashboard__products">
          {
            products.map((cart,index) => (
              <div className="dashboard__products__cart" key={index}>
                <h3>
                  <img src={cart.topImg} alt="" />
                  {cart.title}
                </h3>
                <hr style={{width:'100%'}}/>
                <div className="dashboard__products__cart__cont">
                  {
                    cart.carts.map((cart,index) => (
                      <div className="products__cart__cart" key={index}>
                        <div className="products__cart__cart__left">
                          <img src={cart.img} alt="" />
                          <div className="products__cart__cart__left__text">
                            <p className="products__cart__cart--title">{cart.title}</p>
                          <div>
                            <p>{cart.price}</p>
                            <p>-</p>
                            <p>{cart.sales}</p>
                          </div>
                          </div>
                        </div>
                        <p style={{color:'white', background:`${cart.progCol}`}} className="products__cart__cart__prog">{cart.prog}</p>
                      </div>
                    ))
                  }
                </div>
              </div>
            ))
          }
        </div>
      </div>
    </div>
  )
}

export default Dashboard
