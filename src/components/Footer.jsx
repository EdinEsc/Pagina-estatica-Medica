'use client';
import { useParams } from 'next/navigation';

export default function Footer() {
  const params = useParams();
  const locale = params?.locale;
  const prefix = locale === 'es' ? '/es' : '';

  let html = `<footer id="pq-footer">
      <div class="pq-footer-style-1">
         <div class="pq-subscribe align-items-center">
            <div class="container">
               <div class="row align-items-center">
                  <div class="col-lg-12">
                     <div class="pq-subscribe-bg">
                        <div class="row align-items-center">
                           <div class="col-lg-5">
                              <div class="pq-subscribe-block"> <img src="/images/Subscribe.png" class="pq-subscribe-img img-fluid" alt="medicate-subscribe-image">
                                 <div class="pq-subscribe-details">
                                    <h5>Latest Updates Subscribe To Our Newsletter</h5> </div>
                                 </div>
                              </div>
                              <div class="col-lg-7 align-self-center">
                                 <div class="pq-subscribe-from">
                                    <form id="form" class="form">
                                       <div class="form-fields">
                                          <input class="w-100 pq-bg-transparent" type="email" name="EMAIL" placeholder="Enter Your Email" required="">
                                          <input class="" type="submit"  value="Sign up">
                                       </div>
                                    </form>     
                                 </div>
                              </div>
                           </div>
                        </div>
                     </div>
                  </div>
               </div>
            </div>
            <div class="pq-footer-top">
               <div class="container">
                  <div class="row">
                     <div class="col-xl-3 col-md-6">
                        <div class="pq-footer-block"> 
                          <img src="/images/footer_logo.png" class="pq-footer-logo img-fluid" alt="medicate-footer-logo" >
                          <p>It helps designers plan out where the content will sit, the content to be written and approved.</p>

                          <div class="pq-footer-social">
                           <ul>
                              <li><a href="/#"><i class="fab fa-facebook-f"></i></a></li>
                              <li><a href="/#"><i class="fab fa-google-plus-g"></i></a></li>
                              <li><a href="/#"><i class="fab fa-instagram"></i></a></li>
                              <li><a href="/#"><i class="fab fa-pinterest"></i></a></li>
                           </ul>
                        </div>
                     </div>
                  </div>
                  <div class="col-xl-3  col-md-6">
                     <div class="pq-footer-block">
                        <h4 class="footer-title">Our Courses</h4>
                        <div class="menu-useful-links-container">
                           <ul id="menu-useful-links" class="menu">
                              <li><a href="/about">About Us</a></li>
                              <li><a href="/contact">Contact Us</a></li>
                              <li><a href="/our-services">Our Services</a></li>
                              <li><a href="/our-process">Our Process</a></li>
                              <li><a href="/doctor/1">Doctors 1</a></li>
                              <li><a href="/faq">FAQ</a></li>
                              <li><a href="/doctors">Doctors 2</a></li>
                              <li><a href="/projects/home-visit">Departments</a></li>
                              <li><a href="/make-appointment">Events</a></li>
                           </ul>
                        </div>
                     </div>
                  </div>
                  <div class="col-xl-3  col-md-6">
                     <div class="pq-footer-block">
                        <h4 class="footer-title">Recent Posts</h4>
                        <div class="pq-footer-recent-post">
                           <div class="pq-footer-recent-post-media">
                              <a href="/blog/get-the-exercise-limited-mobility"> <img src="/images/footer-image/1.jpg" alt=""></a>
                           </div>
                           <div class="pq-footer-recent-post-info">
                              <a href="/blog/get-the-exercise-limited-mobility" class="pq-post-date"> <i class="far fa-calendar-alt"></i>December <span>12</span>, 2021 </a>
                              <h6><a href="/blog/get-the-exercise-limited-mobility">Get the Exercise Limited Mobility</a></h6> </div>
                           </div>
                           <div class="pq-footer-recent-post">
                              <div class="pq-footer-recent-post-media">
                                 <a href="/blog/get-the-exercise-limited-mobility"> <img src="/images/footer-image/2.jpg" alt=""></a>
                              </div>
                              <div class="pq-footer-recent-post-info">
                                 <a href="/blog/get-the-exercise-limited-mobility" class="pq-post-date"> <i class="far fa-calendar-alt"></i>December <span>12</span>, 2021 </a>
                                 <h6><a href="/blog/get-the-exercise-limited-mobility">Transfusion strategy and heart surgery</a></h6> </div>
                              </div>
                           </div>
                        </div>
                        <div class="col-xl-3  col-md-6">
                           <div class="pq-footer-block">
                              <h4 class="footer-title">Contact Us</h4>
                              <div class="row">
                                 <div class="col-sm-12">
                                     <ul class="pq-contact">
                                        <li> <a href="tel:+51987654321"><i class="fas fa-phone"></i>
                                           <span> +51 987-654-321</span>
                                        </a> </li>
                                        <li> <a href="mailto:info@clinica-peru.com"><i class="fas fa-envelope"></i><span>info@clinica-peru.com</span></a> </li>
                                        <li> <i class="fas fa-map-marker"></i> <span>
                                        Lima, Perú                               </span> </li>
                                    </ul>
                                 </div>
                              </div>
                           </div>
                        </div>
                     </div>
                  </div>
               </div>
               <div class="pq-copyright-footer">
                  <div class="container">
                     <div class="row">
                        <div class="col-md-12 text-center "> <span class="pq-copyright"> Copyright 2022 medicate All Rights Reserved</span> </div>
                     </div>
                  </div>
               </div>
            </div>
          </footer>`;

  if (prefix) {
    html = html.replace(/href="\/(?!\/)/g, `href="${prefix}/`);
  }

  return <div dangerouslySetInnerHTML={{ __html: html }} suppressHydrationWarning />;
}
