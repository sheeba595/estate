import "./Choose.css";


const Choose=()=>{
    return(

        <>
        <br />
        <h1>Why Choose Us?</h1>
        <br /> 
        
        <div className="section-3">
            <h1>Your Trusted Real Estate Partner</h1>
            <p className="left">We are committed to providing exceptional service and helping you achieve your real estate
goals.</p>
<div className="chooses">
    <div className="choose">
        <i className="fa-solid fa-magnifying-glass"></i>
        <p><strong>Extensive Property Listings</strong></p>
        <p className="grey">Access a vast database of properties for sale and rent,
with detailed information and high-quality images.</p>
    </div>
    <div className="choose">
 <i className="fa-solid fa-person-shelter"></i>
        <p><strong>Expert Guidance</strong></p>
        <p className="grey">Our experienced team of real estate professionals is here

to assist you every step of the way.</p>
    </div>
    <div className="choose">
        <i className="fa-solid fa-people-group"></i>
        <p><strong>Trusted by Thousands</strong></p>
        <p className="grey">Join our community of satisfied clients who have successfully found their dream homes with us.</p>
    </div>
</div>
        </div>

        <div className="section-4">
            <h1>Ready to Find Your Dream Home?</h1>
            <p>Get in touch with our team today to start your property search.</p>
            <div className="contact">
                Contact Us
            </div>
        </div>
        <div className="sec-1"></div>
        </>
    )
}
export default Choose;