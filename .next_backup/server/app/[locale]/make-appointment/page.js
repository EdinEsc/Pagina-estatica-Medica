"use strict";(()=>{var e={};e.id=2211,e.ids=[2211],e.modules={7849:e=>{e.exports=require("next/dist/client/components/action-async-storage.external")},2934:e=>{e.exports=require("next/dist/client/components/action-async-storage.external.js")},5403:e=>{e.exports=require("next/dist/client/components/request-async-storage.external")},4580:e=>{e.exports=require("next/dist/client/components/request-async-storage.external.js")},4749:e=>{e.exports=require("next/dist/client/components/static-generation-async-storage.external")},5869:e=>{e.exports=require("next/dist/client/components/static-generation-async-storage.external.js")},399:e=>{e.exports=require("next/dist/compiled/next-server/app-page.runtime.prod.js")},4273:(e,i,a)=>{a.r(i),a.d(i,{GlobalError:()=>o.a,__next_app__:()=>m,originalPathname:()=>r,pages:()=>p,routeModule:()=>v,tree:()=>c}),a(3942),a(5859),a(1837);var s=a(3191),t=a(8716),l=a(7922),o=a.n(l),n=a(5231),d={};for(let e in n)0>["default","tree","pages","GlobalError","originalPathname","__next_app__","routeModule"].indexOf(e)&&(d[e]=()=>n[e]);a.d(i,d);let c=["",{children:["[locale]",{children:["make-appointment",{children:["__PAGE__",{},{page:[()=>Promise.resolve().then(a.bind(a,3942)),"C:\\PROYECTO-Next.js\\template\\src\\app\\[locale]\\make-appointment\\page.jsx"]}]},{}]},{layout:[()=>Promise.resolve().then(a.bind(a,5859)),"C:\\PROYECTO-Next.js\\template\\src\\app\\[locale]\\layout.tsx"]}]},{layout:[()=>Promise.resolve().then(a.bind(a,2029)),"C:\\PROYECTO-Next.js\\template\\src\\app\\layout.tsx"],"not-found":[()=>Promise.resolve().then(a.bind(a,1837)),"C:\\PROYECTO-Next.js\\template\\src\\app\\not-found.jsx"]}],p=["C:\\PROYECTO-Next.js\\template\\src\\app\\[locale]\\make-appointment\\page.jsx"],r="/[locale]/make-appointment/page",m={require:a,loadChunk:()=>Promise.resolve()},v=new s.AppPageRouteModule({definition:{kind:t.x.APP_PAGE,page:"/[locale]/make-appointment/page",pathname:"/[locale]/make-appointment",bundlePath:"",filename:"",appPaths:[]},userland:{loaderTree:c}})},3942:(e,i,a)=>{a.r(i),a.d(i,{default:()=>t});var s=a(9510);function t(){return s.jsx("div",{dangerouslySetInnerHTML:{__html:`

      <div class="pq-breadcrumb" style="background-image:url(/images/breadcrumb.jpg);">

            <div class="container">

                  <div class="row align-items-center">

                        <div class="col-lg-12">

                              <nav aria-label="breadcrumb">

                                    <div class="pq-breadcrumb-title">

                                          <h2>Make

                           Appointments

                        </h2> </div>

                                    <div class="pq-breadcrumb-container mt-2">

                                          <ol class="breadcrumb">

                                                <li class="breadcrumb-item"><a href="/"><i class="fas fa-home mr-2"></i>Home</a></li>

                                                <li class="breadcrumb-item active">Make Appointments </li>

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

         appoinment-form start-->

      <div class="appoinment-form  appointment-page pq-pt-130 pb-0">

            <div class="container">

                  <div class="row">

                        <div class="col-xl-6">

                              <div class="appoinment-box">

                                    <form action="/make-appointment#" class="pq-applyform" novalidate>

                                          <div class="pq-appointment">

                                                <div class="row">

                                                      <div class="col-lg-12">

                                                            <label> <span class="pq-appointment-title"> Select Department </span> <span class="form-control-wrap your-country">

                                                            <select name="your-country" class="form-select" aria-invalid="false">

                                                            <option value="Gynaecology">Gynaecology</option>

                                                            <option value="Cardiology">Cardiology</option>

                                                            <option value="Orthopaedics">Orthopaedics</option>

                                                            <option value="Medicine">Medicine</option>

                                                         </select>

                                                      </span> </label>

                                                      </div>

                                                      <div class="col-lg-12">

                                                            <label> <span class="pq-appointment-title"> Choose Doctor by Name </span> <span class="form-control-wrap your-country">

                                                            <select name="your-country" class="form-select" aria-invalid="false">

                                                            <option value="Naidan Smith">Naidan Smith</option>

                                                            <option value="Danial Frankie">Danial Frankie</option>

                                                            <option value="Jason Roy">Jason Roy</option>

                                                            <option value="Alexa Jhon">Alexa Jhon</option>

                                                         </select>

                                                      </span> </label>

                                                      </div>

                                                      <div class="col-lg-12">

                                                            <input type="text" id="patient-name" name="Patient" class="form-control pq-bg-white paitent-name-field"  placeholder="Patient Name" required>

                                                      </div>

                                                      <div class="col-lg-6">

                                                            <input type="text" id="phone-number" name="Phone" class="form-control pq-bg-white phone-number-field" aria-invalid="false" placeholder="Phone" required>

                                                      </div>

                                                      <div class="col-lg-6">

                                                            <input type="email" id="e-mail" name="your-email" class="form-control pq-bg-white e-mail-field"  aria-invalid="false" placeholder="your-email" required> 

                                                      </div>

                                                      <div class="col-lg-6">

                                                            <input type="date" value="" class="form-control pq-bg-white" aria-invalid="false">

                                                      </div>

                                                      <div class="col-lg-6">

                                                            <input type="text" id="time" name="Time" class="form-control pq-bg-white time-field"  aria-invalid="false" placeholder="time"> </span> </div>

                                                      <div class="col-lg-12">

                                                            <textarea cols="40" id="message" rows="10" aria-invalid="false" class="form-control pq-bg-white" placeholder="Type Appintment Note"></textarea>

                                                      </div>

                                                      <div class="col-lg-12">

                                                            <a class="pq-button form-btn">

                                                                  <div class="pq-button-block">

                                                                        <span class="pq-button-text me-0">SUBMIT</span>

                                                                  </div>

                                                            </a> 

                                                      </div>

                                                </div>

                                          </div>

                                    </form>

                              </div>

                        </div>

                        <div class="col-xl-6">

                              <div class="appointment-img text-center"> <img src="/images/appoinment.png" alt="" class="img-a img-fluid"> </div>

                        </div>

                  </div>

            </div>

      </div>

      <!--=================================

         appoinment-form end-->

      <!--=================================

         contact-healthcare start-->

      <section class="contact-us pq-bg-primary-dark pq-bg-img-1">

            <div class="container">

                  <div class="row ">

                        <div class="col-xl-7">

                              <h6 class="pq-title">A great place of medical hospital center &amp; health care</h6> </div>

                        <div class="col-xl-5 d-xl-flex justify-content-xl-end align-items-center text-left mt-xl-0 mt-4">

                              <a class="pq-button pq-button-flat" href="/contact">

                                    <div class="pq-button-block"> <span class="pq-button-text">Contact Us</span> <i class="ion ion-plus-round"></i> </div>

                              </a>

                        </div>

                  </div>

            </div>

      </section>

      <!--=================================

         contact-healthcare end-->

      <!--=================================

      testimonial start -->

      <section class="testimonial pq-bg-grey pq-testimonial-whitebg">

            <div class="container">

                  <div class="row">

                        <div class="col-lg-12">

                              <div class="pq-section pq-style-1 text-center"> <span class="pq-section-sub-title">Our Clients</span>

                                    <h5 class="pq-section-title">Our Client Happy Say About Us</h5> </div>

                        </div>

                        <div class="col-lg-12 ">

                              <div class="owl-carousel owl-theme" data-dots="true" data-nav="false" data-desk_num="2" data-lap_num="2" data-tab_num="1" data-mob_num="1" data-mob_sm="1" data-autoplay="false" data-loop="false" data-margin="30">

                                    <div class="item">

                                          <div class=" pq-testimonial-box pq-style-1 ">

                                                <div class="pq-testimonial-info">

                                                      <div class="pq-testimonial-content">

                                                            <p>There are many variations of passages of Lorem Ipsum available, but the majority have suffered alteration in some form, by injected humour, or randomized words which don’t look even believable. There are many variations of passages.</p>

                                                      </div>

                                                </div>

                                                <div class="pq-testimonial-media">

                                                      <div class="pq-testimonial-img"> <img src="/images/testimonial/1.png" class="img-fluid" alt="testimonial-image"> </div>

                                                      <div class="pq-testimonial-meta">

                                                            <h5>Dr. john Martin</h5> <span>Cancer Research </span> </div>

                                                      <div class="pq-testimonial-icon"> <i class="fas fa-quote-right"></i> </div>

                                                </div>

                                          </div>

                                    </div>

                                    <div class="item">

                                          <div class="pq-testimonial-box pq-style-1 ">

                                                <div class="pq-testimonial-info">

                                                      <div class="pq-testimonial-content">

                                                            <p>There are many variations of passages of Lorem Ipsum available, but the majority have suffered alteration in some form, by injected humour, or randomized words which don’t look even believable. There are many variations of passages.</p>

                                                      </div>

                                                </div>

                                                <div class="pq-testimonial-media">

                                                      <div class="pq-testimonial-img"> <img src="/images/testimonial/2.png" class="img-fluid" alt="testimonial-image"> </div>

                                                      <div class="pq-testimonial-meta">

                                                            <h5>Dr. john Martin</h5> <span>Cancer Research </span> </div>

                                                      <div class="pq-testimonial-icon"> <i class="fas fa-quote-right"></i> </div>

                                                </div>

                                          </div>

                                    </div>

                                    <div class="item">

                                          <div class="pq-testimonial-box pq-style-1">

                                                <div class="pq-testimonial-info">

                                                      <div class="pq-testimonial-content">

                                                            <p>There are many variations of passages of Lorem Ipsum available, but the majority have suffered alteration in some form, by injected humour, or randomized words which don’t look even believable. There are many variations of passages.</p>

                                                      </div>

                                                </div>

                                                <div class="pq-testimonial-media">

                                                      <div class="pq-testimonial-img"> <img src="/images/testimonial/3.png" class="img-fluid" alt="testimonial-image"> </div>

                                                      <div class="pq-testimonial-meta">

                                                            <h5>Dr. john Martin</h5> <span>Cancer Research </span> </div>

                                                      <div class="pq-testimonial-icon"> <i class="fas fa-quote-right"></i> </div>

                                                </div>

                                          </div>

                                    </div>

                              </div>

                        </div>

                  </div>

            </div>

      </section>

      <!--=================================

         our-client end-->

      <!--=================================

         our-blog start-->

      <section class="pq-blog  pq-pb-210">

            <div class="container">

                  <div class="row">

                        <div class="col-lg-12">

                              <div class="pq-section pq-style-1 text-center"> <span class="pq-section-sub-title">our blog</span>

                                    <h5 class="pq-section-title">See Our Latest Blog</h5> </div>

                        </div>

                        <div class="col-lg-12">

                              <div class="owl-carousel owl-theme" data-dots="false" data-nav="false" data-desk_num="3" data-lap_num="3" data-tab_num="2" data-mob_num="1" data-mob_sm="1" data-autoplay="false" data-loop="false" data-margin="30">

                                    <div class="item">

                                          <div class="pq-blog-post pq-style-1 pq-bg-grey">

                                                <div class="pq-post-media"> <img src="/images/blog/1.jpg" class="img-fluid" alt="images">

                                                      <div class="pq-post-date">

                                                            <a href="/blog/get-the-exercise-limited-mobility"> <span>December 5, 2021</span></a>

                                                      </div>

                                                </div>

                                                <div class="pq-blog-contain">

                                                      <div class="pq-post-meta">

                                                            <ul>

                                                                  <li class="pq-post-author"><i class="fa fa-user"></i>admin</li>

                                                                  <li class="pq-post-comment"> <a href="/blog/get-the-exercise-limited-mobility"><i class="fa fa-comments"></i>

                                  0 Comments</a> </li>

                                                            </ul>

                                                      </div>

                                                      <h5 class="pq-blog-title"><a href="/blog/get-the-exercise-limited-mobility">Get the Exercise Limited Mobility</a></h5>

                                                      <div class="pq-blog-info">

                                                            <p>It is a long established fact that a reader will be distracted by the readable content of a page when looking at its layout.</p>

                                                      </div>

                                                      <a href="/blog/get-the-exercise-limited-mobility" class="pq-button pq-button-link">

                                                            <div class="pq-button-block"> <span class="pq-button-text">Read More</span> <i class="ion ion-plus-round"></i> </div>

                                                      </a>

                                                </div>

                                          </div>

                                    </div>

                                    <div class="item">

                                          <div class="pq-blog-post pq-style-1 pq-bg-grey">

                                                <div class="pq-post-media"> <img src="/images/blog/2.jpg" class="img-fluid" alt="images">

                                                      <div class="pq-post-date">

                                                            <a href="/blog/get-the-exercise-limited-mobility"> <span>December 5, 2021</span></a>

                                                      </div>

                                                </div>

                                                <div class="pq-blog-contain">

                                                      <div class="pq-post-meta">

                                                            <ul>

                                                                  <li class="pq-post-author"><i class="fa fa-user"></i>admin</li>

                                                                  <li class="pq-post-comment"> <a href="/blog/get-the-exercise-limited-mobility"><i class="fa fa-comments"></i>

                                  0 Comments</a> </li>

                                                            </ul>

                                                      </div>

                                                      <h5 class="pq-blog-title"><a href="/blog/get-the-exercise-limited-mobility">Transfusion strategy and heart surgery</a></h5>

                                                      <div class="pq-blog-info">

                                                            <p>It is a long established fact that a reader will be distracted by the readable content of a page when looking at its layout.</p>

                                                      </div>

                                                      <a href="/blog/get-the-exercise-limited-mobility" class="pq-button pq-button-link">

                                                            <div class="pq-button-block"> <span class="pq-button-text">Read More</span> <i class="ion ion-plus-round"></i> </div>

                                                      </a>

                                                </div>

                                          </div>

                                    </div>

                                    <div class="item">

                                          <div class="pq-blog-post pq-style-1 pq-bg-grey">

                                                <div class="pq-post-media"> <img src="/images/blog/3.jpg" class="img-fluid" alt="images">

                                                      <div class="pq-post-date">

                                                            <a href="/blog/get-the-exercise-limited-mobility"> <span>December 5, 2021</span></a>

                                                      </div>

                                                </div>

                                                <div class="pq-blog-contain">

                                                      <div class="pq-post-meta">

                                                            <ul>

                                                                  <li class="pq-post-author"><i class="fa fa-user"></i>admin</li>

                                                                  <li class="pq-post-comment"> <a href="/blog/get-the-exercise-limited-mobility"><i class="fa fa-comments"></i>

                                  0 Comments</a> </li>

                                                            </ul>

                                                      </div>

                                                      <h5 class="pq-blog-title"><a href="/blog/get-the-exercise-limited-mobility">Latest Equipment for the Heart Treatment</a></h5>

                                                      <div class="pq-blog-info">

                                                            <p>It is a long established fact that a reader will be distracted by the readable content of a page when looking at its layout.</p>

                                                      </div>

                                                      <a href="/blog/get-the-exercise-limited-mobility" class="pq-button pq-button-link">

                                                            <div class="pq-button-block"> <span class="pq-button-text">Read More</span> <i class="ion ion-plus-round"></i> </div>

                                                      </a>

                                                </div>

                                          </div>

                                    </div>

                                    <div class="item">

                                          <div class="pq-blog-post pq-style-1 pq-bg-grey">

                                                <div class="pq-post-media"> <img src="/images/blog/4.jpg" class="img-fluid" alt="images">

                                                      <div class="pq-post-date">

                                                            <a href="/blog/get-the-exercise-limited-mobility"> <span>December 5, 2021</span></a>

                                                      </div>

                                                </div>

                                                <div class="pq-blog-contain">

                                                      <div class="pq-post-meta">

                                                            <ul>

                                                                  <li class="pq-post-author"><i class="fa fa-user"></i>admin</li>

                                                                  <li class="pq-post-comment"> <a href="/blog/get-the-exercise-limited-mobility"><i class="fa fa-comments"></i>

                                  0 Comments</a> </li>

                                                            </ul>

                                                      </div>

                                                      <h5 class="pq-blog-title"><a href="/blog/get-the-exercise-limited-mobility">What is Future of Blood Pressure Monitoring?</a></h5>

                                                      <div class="pq-blog-info">

                                                            <p>It is a long established fact that a reader will be distracted by the readable content of a page when looking at its layout.</p>

                                                      </div>

                                                      <a href="/blog/get-the-exercise-limited-mobility" class="pq-button pq-button-link">

                                                            <div class="pq-button-block"> <span class="pq-button-text">Read More</span> <i class="ion ion-plus-round"></i> </div>

                                                      </a>

                                                </div>

                                          </div>

                                    </div>

                                    <div class="item">

                                          <div class="pq-blog-post pq-style-1 pq-bg-grey">

                                                <div class="pq-post-media"> <img src="/images/blog/5.jpg" class="img-fluid" alt="images">

                                                      <div class="pq-post-date">

                                                            <a href="/blog/get-the-exercise-limited-mobility"> <span>December 5, 2021</span></a>

                                                      </div>

                                                </div>

                                                <div class="pq-blog-contain">

                                                      <div class="pq-post-meta">

                                                            <ul>

                                                                  <li class="pq-post-author"><i class="fa fa-user"></i>admin</li>

                                                                  <li class="pq-post-comment"> <a href="/blog/get-the-exercise-limited-mobility"><i class="fa fa-comments"></i>

                                  0 Comments</a> </li>

                                                            </ul>

                                                      </div>

                                                      <h5 class="pq-blog-title"><a href="/blog/get-the-exercise-limited-mobility">Goals Setting the people Heart is Healthy</a></h5>

                                                      <div class="pq-blog-info">

                                                            <p>It is a long established fact that a reader will be distracted by the readable content of a page when looking at its layout.</p>

                                                      </div>

                                                      <a href="/blog/get-the-exercise-limited-mobility" class="pq-button pq-button-link">

                                                            <div class="pq-button-block"> <span class="pq-button-text">Read More</span> <i class="ion ion-plus-round"></i> </div>

                                                      </a>

                                                </div>

                                          </div>

                                    </div>

                                    <div class="item">

                                          <div class="pq-blog-post pq-style-1 pq-bg-grey">

                                                <div class="pq-post-media"> <img src="/images/blog/6.jpg" class="img-fluid" alt="images">

                                                      <div class="pq-post-date">

                                                            <a href="/blog/get-the-exercise-limited-mobility"> <span>December 5, 2021</span></a>

                                                      </div>

                                                </div>

                                                <div class="pq-blog-contain">

                                                      <div class="pq-post-meta">

                                                            <ul>

                                                                  <li class="pq-post-author"><i class="fa fa-user"></i>admin</li>

                                                                  <li class="pq-post-comment"> <a href="/make-appointment#"><i class="fa fa-comments"></i>

                                  0 Comments</a> </li>

                                                            </ul>

                                                      </div>

                                                      <h5 class="pq-blog-title"><a href="/blog/get-the-exercise-limited-mobility">For Examination of kids get Special offers</a></h5>

                                                      <div class="pq-blog-info">

                                                            <p>It is a long established fact that a reader will be distracted by the readable content of a page when looking at its layout.</p>

                                                      </div>

                                                      <a href="/blog/get-the-exercise-limited-mobility" class="pq-button pq-button-link">

                                                            <div class="pq-button-block"> <span class="pq-button-text">Read More</span> <i class="ion ion-plus-round"></i> </div>

                                                      </a>

                                                </div>

                                          </div>

                                    </div>

                                    <div class="item">

                                          <div class="pq-blog-post pq-style-1 pq-bg-grey">

                                                <div class="pq-post-media"> <img src="/images/blog/7.jpg" class="img-fluid" alt="images">

                                                      <div class="pq-post-date">

                                                            <a href="/blog/get-the-exercise-limited-mobility"> <span>December 5, 2021</span></a>

                                                      </div>

                                                </div>

                                                <div class="pq-blog-contain">

                                                      <div class="pq-post-meta">

                                                            <ul>

                                                                  <li class="pq-post-author"><i class="fa fa-user"></i>admin</li>

                                                                  <li class="pq-post-comment"> <a href="/blog/get-the-exercise-limited-mobility"><i class="fa fa-comments"></i>

                                  0 Comments</a> </li>

                                                            </ul>

                                                      </div>

                                                      <h5 class="pq-blog-title"><a href="/blog/get-the-exercise-limited-mobility">Heart Failure Treatment: High Blood Pressure</a></h5>

                                                      <div class="pq-blog-info">

                                                            <p>It is a long established fact that a reader will be distracted by the readable content of a page when looking at its layout.</p>

                                                      </div>

                                                      <a href="/blog/get-the-exercise-limited-mobility" class="pq-button pq-button-link">

                                                            <div class="pq-button-block"> <span class="pq-button-text">Read More</span> <i class="ion ion-plus-round"></i> </div>

                                                      </a>

                                                </div>

                                          </div>

                                    </div>

                                    <div class="item">

                                          <div class="pq-blog-post pq-style-1 pq-bg-grey">

                                                <div class="pq-post-media"> <img src="/images/blog/8.jpg" class="img-fluid" alt="images">

                                                      <div class="pq-post-date">

                                                            <a href="/blog/get-the-exercise-limited-mobility"> <span>December 5, 2021</span></a>

                                                      </div>

                                                </div>

                                                <div class="pq-blog-contain">

                                                      <div class="pq-post-meta">

                                                            <ul>

                                                                  <li class="pq-post-author"><i class="fa fa-user"></i>admin</li>

                                                                  <li class="pq-post-comment"> <a href="/blog/get-the-exercise-limited-mobility"><i class="fa fa-comments"></i>

                                  0 Comments</a> </li>

                                                            </ul>

                                                      </div>

                                                      <h5 class="pq-blog-title"><a href="/blog/get-the-exercise-limited-mobility">Hard content we decide ourselves a intently</a></h5>

                                                      <div class="pq-blog-info">

                                                            <p>It is a long established fact that a reader will be distracted by the readable content of a page when looking at its layout.</p>

                                                      </div>

                                                      <a href="/blog/get-the-exercise-limited-mobility" class="pq-button pq-button-link">

                                                            <div class="pq-button-block"> <span class="pq-button-text">Read More</span> <i class="ion ion-plus-round"></i> </div>

                                                      </a>

                                                </div>

                                          </div>

                                    </div>

                                    <div class="item">

                                          <div class="pq-blog-post pq-style-1 pq-bg-grey">

                                                <div class="pq-post-media"> <img src="/images/blog/9.jpg" class="img-fluid" alt="images">

                                                      <div class="pq-post-date">

                                                            <a href="/blog/get-the-exercise-limited-mobility"> <span>December 5, 2021</span></a>

                                                      </div>

                                                </div>

                                                <div class="pq-blog-contain">

                                                      <div class="pq-post-meta">

                                                            <ul>

                                                                  <li class="pq-post-author"><i class="fa fa-user"></i>admin</li>

                                                                  <li class="pq-post-comment"> <a href="/blog/get-the-exercise-limited-mobility"><i class="fa fa-comments"></i>

                                  0 Comments</a> </li>

                                                            </ul>

                                                      </div>

                                                      <h5 class="pq-blog-title"><a href="/blog/get-the-exercise-limited-mobility">Is Running Really Good for the Heart?</a></h5>

                                                      <div class="pq-blog-info">

                                                            <p>It is a long established fact that a reader will be distracted by the readable content of a page when looking at its layout.</p>

                                                      </div>

                                                      <a href="/blog/get-the-exercise-limited-mobility" class="pq-button pq-button-link">

                                                            <div class="pq-button-block"> <span class="pq-button-text">Read More</span> <i class="ion ion-plus-round"></i> </div>

                                                      </a>

                                                </div>

                                          </div>

                                    </div>

                              </div>

                        </div>

                  </div>

            </div>

      </section>

      <!--=================================

         our-blog end-->

      `},suppressHydrationWarning:!0})}}};var i=require("../../../webpack-runtime.js");i.C(e);var a=e=>i(i.s=e),s=i.X(0,[9746,9658],()=>a(4273));module.exports=s})();