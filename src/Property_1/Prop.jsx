import "./Prop.css"
import {Link} from "react-router-dom";
const Prop=()=>{
    return (
        <>
         <h1>Properties for Sale</h1>
        <div className="sale">
           
        <div className="select">
            <select name="" id="">
                <option value="">Location</option>
            </select>
            <select name="" id="">
                <option value="">Price Range</option>
            </select>
            <select name="" id="">
                <option value="">Property Type</option>
            </select>
            <select name="" id="">
                <option value="">Bedrooms</option>
            </select>
            <select name="" id="">
                <option value="">Sort:Newest</option>
            </select>
            </div>

            <div className="sale-images">
                <div className="sale-img">
                  <Link to="/property">  <img src="Depth 7, Frame 6.jpg" alt="img" className="saleimg" /></Link>
                    <p>$675,000</p>
                    <p className="grey">2 beds · 2 baths · 1,200 sq ft</p>
                </div>
                <div className="sale-img">
                                        <img src="Depth 7, Frame 7.jpg" alt="img" className="saleimg" />
                                        <p>$850,000</p>
                                        <p className="grey">3 beds · 2 baths · 1,800 sq ft</p>

                </div>
                <div className="sale-img">
                    <img src="Depth 7, Frame 8.jpg" alt="img" className="saleimg"/>
                    <p>$1,200,000</p>
                    <p className="grey">4 beds · 3 baths · 2,500 sq ft</p>
                </div>
                <div className="sale-img">
                    <img src="Depth 7, Frame 9.jpg"alt="img" className="saleimg"/>
                    <p>$950,000</p>
                    <p className="grey">3 beds · 2 baths · 2,000 sq ft</p>
                </div>
                <div className="sale-img">
                    <img src="Depth 7, Frame 10.jpg"alt="img" className="saleimg"/>
                    <p>$1,100,000</p>
                    <p className="grey">4 beds · 3 baths · 2,800 sq ft</p>
                </div>
                <div className="sale-img">
                    <img src="Depth 7, Frame 11(1).jpg"alt="img" className="saleimg"/>
                    <p>$725,000</p>
                    <p className="grey">2 beds · 2 baths · 1,300 sq ft</p>
                </div>
                <div className="sale-img">
                          <img src="Depth 7, Frame 6.jpg" alt="img" className="saleimg" />
                          <p>$675,000</p>
                          <p className="grey">2 beds · 2 baths · 1,200 sq ft</p>
                </div>
                <div className="sale-img">
                       <img src="Depth 7, Frame 7.jpg" alt="img" className="saleimg" />
                       <p>$850,000</p>
                       <p className="grey">3 beds · 2 baths · 1,800 sq ft</p>
                </div>
            </div>
        </div><br /><br />
          <div class="pagination">
    <button class="arrow" >&#10094;</button>

    <button class="page one" >1</button>
    <button class="page" >2</button>
    <button class="page" >3</button>
    <button class="page" >4</button>
    <button class="page" >5</button>

    <button class="arrow" >&#10095;</button>
  </div><br /><br />
        </>
    )
}
export default Prop;