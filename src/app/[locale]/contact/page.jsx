export default function ContactPage() {

  return (

    <div dangerouslySetInnerHTML={{ __html: `

   <!--=================================

         Banner start-->

   <div class="pq-breadcrumb" style="background-image:url(/images/breadcrumb.jpg);">

      <div class="container">

         <div class="row align-items-center">

            <div class="col-lg-12">

               <nav aria-label="breadcrumb">

                  <div class="pq-breadcrumb-title">

                     <h2>Contact Us</h2> </div>

                  <div class="pq-breadcrumb-container mt-2">

                     <ol class="breadcrumb">

                        <li class="breadcrumb-item"><a href="/"><i class="fas fa-home mr-2"></i>Home</a></li>

                        <li class="breadcrumb-item active">Contact Us</li>

                     </ol>

                  </div>

               </nav>

            </div>

            <div class="col-lg-4">

               <div class="pq-breadcrumb-img text-right wow fadeInRight"></div>

            </div>

         </div>

      </div>

   </div>

   <!--=================================

         Banner end-->

   <!--=================================

         conatct-us start-->

   <section class="pq-contact-us">

      <div class="container">

         <div class="row justify-content-center">

            <div class="col-lg-4 col-md-6 col-sm-12">

               <div class="pq-contact-box">

                  <div class="pq-contact-box-icon">

                     <div class="icon animation-grow"> <i aria-hidden="true" class="ion ion-location"></i> </div>

                  </div>

                  <div class="pq-contact-box-info">

                     <h4 class="pq-contact-box-title">

                              Our Location

                           </h4>

                     <p class="pq-contact-box-description"> Av. Javier Prado Este 4600, Santiago de Surco, Lima, Perú. </p>

                  </div>

               </div>

            </div>

            <div class="col-lg-4 col-md-6 col-sm-12 mt-lg-0 mt-md-0 mt-4">

               <div class="pq-contact-box">

                  <div class="pq-contact-box-icon">

                     <div class="icon animation-grow"> <i aria-hidden="true" class="ion ion-ios-telephone"></i> </div>

                  </div>

                  <div class="pq-contact-box-info">

                     <h4 class="pq-contact-box-title">

                              Our Contact

                           </h4>

                     <p class="pq-contact-box-description"> +51 987-654-321

                        <br>+51 912-345-678 </p>

                  </div>

               </div>

            </div>

            <div class="col-lg-4 col-md-6 col-sm-12 mt-lg-0 mt-4">

               <div class="pq-contact-box">

                  <div class="pq-contact-box-icon">

                     <div class="icon animation-grow"> <i aria-hidden="true" class="ion ion-email-unread"></i> </div>

                  </div>

                  <div class="pq-contact-box-info">

                     <h4 class="pq-contact-box-title">

                              Mail Us

                           </h4>

                     <p class="pq-contact-box-description"> info@clinica-peru.com

                        <br>contacto@clinica-peru.com </p>

                  </div>

               </div>

            </div>

         </div>

      </div>

   </section>

   <!--=================================

         contact-us end-->

   <!--=================================

         get-in-touch start-->

   <section class="get-in-touch p-0">

      <div class="container">

         <div class="row">

            <div class="col-lg-8 col-md-8  pq-form-box">

               <div class="form-container">

                  <div class="pq-section pq-style-1 text-center p-0"> <span class="pq-section-sub-title">contact us</span>

                     <h5 class="pq-section-title">Get in touch with us</h5> </div>

               </div>

               <div class="pq-applyform-whitebg text-start">

                  <form action="/contact#" class="pq-applyform">

                     <div class="row">

                        <div class="col-lg-6 col-md-6"> 

                           <input type="text" id="first-name" name="your-name" class="name-field" value="" size="40" aria-required="true" aria-invalid="false" placeholder="Enter Your Name"> 

                        </div>

                        <div class="col-lg-6 col-md-6">

                           <input type="email" id="e-mail" name="your-email" class="e-mail-field" value="" size="40" aria-required="true" aria-invalid="false" placeholder="Enter Your Email"> 

                        </div>

                        <div class="col-lg-6 col-md-6">

                           <input type="text" id="phone-number" name="phone-number" class="phone-number-field" value="" size="40" aria-required="true" aria-invalid="false" placeholder="Enter Your Phone Number"> 

                        </div>

                        <div class="col-lg-6 col-md-6">

                           <input type="text" id="subject" name="your-Subject" class="subject-field" size="40" aria-required="true" aria-invalid="false" placeholder="Subject"> 

                        </div>

                        <div class="col-lg-12 col-md-12">

                           <textarea name="your-message" id="message" cols="40" rows="10" aria-required="true" aria-invalid="false" placeholder="Write Your Message"></textarea>

                        </div>

                        <div class="col-lg-12 col-md-12">

                           <a class="pq-button form-btn">

                              <div class="pq-button-block">

                                 <span class="pq-button-text me-0">send message</span>

                              </div>

                           </a>

                        </div>

                     </div>

                  </form>

               </div>

            </div>

         </div>

      </div>

   </section>

   <!--=================================

         get-in-touch end-->

   <!--=================================

         map start-->

   <div class="map pt-0">

      <div class="pq-bg-map">

         <iframe src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3901.980272635421!2d-76.99439!3d-12.04844!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x9105c5f619ee3ec7%3A0x14206cb9cc452e4a!2sLima%2C%20Per%C3%BA!5e0!3m2!1ses!2spe!4v1700000000000!5m2!1ses!2spe" allowfullscreen="" referrerpolicy="no-referrer-when-downgrade"></iframe>

      </div>

   </div>

   <!--=================================

         map end-->

   ` }} suppressHydrationWarning />

  );

}

