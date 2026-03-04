import "./Contact.css"

const Contact=()=>{
    return(
        <><br /><br />
        
        <h1>Contact Us</h1>
        <div className="contact-info">
            <p className="grey cen">We're here to help. Reach out with any questions or inquiries.</p>
        <h3>Name</h3>
        <input type="text" placeholder="Your  Name" />
        <h3>Email</h3>
        <input type="text" placeholder="Your  Email" name="" id="" />
        <h3>Phone</h3>
        <input type="text" placeholder="Your Phone" />
        <h3>Message</h3>
        <textarea name="" id=""></textarea>

    <button>Submit</button>
    <h3>Our Office</h3>
    <p className="cen">Visit us at our office or contact us via phone or email.</p>
    <div className="table">
        <div className="right">
            <p className="grey">Address</p>
            <p>123 Elm Street, Suite 456, 
Anytown, CA 91234</p>
        </div>
        <div className="left">
            <p className="grey">Phone</p>
            <p>(555) 123-4567</p>
        </div>
    </div>
    <p className="grey cen"><strong>Email</strong></p>
    <p className="cen"> 
info@urbannest.com</p>
<img src="map.png" alt="map" className="map-img" />
        </div>
        </>
    )
}


export default Contact;