import React from 'react';

const AboutUs = () => {
  return (
    
    <div className="row col-md-12">
      <div className="row ">
      <div className="row">

        <div className='row col-md-3 text-light'>
          <h2 className='btn btn-success'>Birthday cakes</h2>
          <ul>
            <li>
              A delicious and beautifully decorated birthday cake made with soft, fluffy layers and rich, creamy frosting. Perfect for celebrating special moments with family and friends.
            </li>
            
          </ul>
        </div><br/>
        <div className='row col-md-3 text-light'>
          <h2 className='btn btn-success'>Wedding cakes</h2>
          <ul>
            <li>
               An elegant multi-tier wedding cake with smooth buttercream or fondant finish, designed to add a timeless touch to your special day. Perfectly crafted for a romantic celebration
            </li>
            <br/>
            <li>
              All types of cakes are available
            </li>
          </ul>
        </div>

        <div className='row col-md-3 text-light'>
          <h2 className='btn btn-success'>Anniversary cakes</h2>
          <ul>
            
            <li>
              A beautifully crafted cake designed to celebrate love and togetherness. Made with soft, moist layers and rich creamy frosting, perfect for marking a special milestone.
            </li>
          </ul>
        </div>
        <br/>

        <div className='row col-md-3 text-light'>
          <h2 className='btn btn-success w-10'>Customer Services</h2>
          <ul>
            <li>
             We are committed to providing excellent customer service and ensuring your experience is smooth and enjoyable. Our team is always ready to assist you with orders, inquiries, and support.
            </li>                      
          </ul>
        </div>
        <br/>

      </div>
    </div>
    <br/>
      <div className="row justify-content-center">

        {/* About Us */}
        <div className="col-md-4 text-white mb-4 bg-dark">
          <h2 className='text-success'>Know Us</h2>
          <p>
            The bakery also offers employment to people with skill in bakery and also who are dedicated in the work the do.
          </p>
        </div>

        {/* Contact Form */}
        <div className="col-md-4 bg-dark text-success p-4 mb-4 rounded">
          <h2 className='text-success'>who we are</h2>
          <p>
            
          </p>
        </div>

        {/* Stay Connected */}
        <div className="col-md-4 text-white mb-4 bg-dark">
          <h2 className='text-success'>Stay Connected</h2>

          <div className="mb-3">
            <a href="https://www.facebook.com" target="_blank" rel="noopener noreferrer">
              <img src="/img/fb.png" alt="Facebook" width="40" className="me-2" />
            </a>

            <a href="https://www.instagram.com" target="_blank" rel="noopener noreferrer">
              <img src="/img/in.png" alt="Instagram" width="40" className="me-2" />
            </a>

            <a href="https://www.x.com" target="_blank" rel="noopener noreferrer">
              <img src="/img/x.png" alt="X" width="40" />
            </a>
          </div>

          <p>
            Contact us for any inquiries or support. We are always ready to help you get the cake of your choice.
          </p>

          <p><b>Tel:</b> +254 711 803 601</p>
          <p><b>Email:</b> bakegreate@gmail.com</p>
        </div>

      </div>

      {/* Footer */}
      <footer className="bg-dark p-4 mt-4 rounded">
        <b className="text-white">
        <marquee>Developed by frost-eli &copy; All rights reserved</marquee>
        </b>
      </footer>
    </div>
  );
};

export default AboutUs;