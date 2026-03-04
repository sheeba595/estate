import "./Footer.css";

const Footer=()=>{
    return(
        <>
      <footer>
         <div className="parts">
         <a href="/">About Us</a>
        <a href="/">Careers</a>
        <a href="/">Terms of Service</a>
        <a href="/">Privacy Policy</a>
       </div>
       <div className="icons">
<i class="fab fa-facebook"></i>
<i class="fab fa-instagram"></i>
<i class="fab fa-twitter"></i>
       </div>
       <p>© 2023 FindHome. All rights reserved.</p>
      </footer>
        </>
    )
}

export default Footer