export function generateStaticParams() {
  return [
    { id: 'home-visit' },
    { id: 'investigations' },
    { id: 'surgical' },
    { id: 'pediatrics-care' },
    { id: 'cardiology' },
    { id: 'treatments' },
    { id: 'quality-therapy' },
    { id: 'orthodontics' },
    { id: 'management' },
  ];
}

export default function ProjectDetailPage() {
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
                     <h2>Home Visit</h2> </div>
                  <div class="pq-breadcrumb-container mt-2">
                     <ol class="breadcrumb">
                        <li class="breadcrumb-item"><a href="https://peacefulqode.co.in/themes/medicate/html/home-1.html"><i class="fas fa-home mr-2"></i>Home</a></li>
                        <li class="breadcrumb-item"><a href="https://peacefulqode.co.in/themes/medicate/html/portfolio.html">Portfolio</a></li>
                        <li class="breadcrumb-item active">Home Visit</li>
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
   <!---==============================
         project-info start -->
   <section class="project-info pb-0">
      <div class="container">
         <div class="row">
            <div class="col-lg-12">
               <div class="row">
                  <div class="col-xl-8"> <img class="pq-project-img img-fluid" src="/images/portfolio/single-portfolio.jpg" alt=""> </div>
                  <div class="col-xl-4 mt-xl-0">
                     <div class="pq-project-info-container">
                        <div class="pq-portfolio-info-box">
                           <div class="pq-porfolio-info-header">
                              <h5>Project Info</h5>
                              <p>It is a long-established fact that a reader will be distracted by the readable content of a page when looking at its layout.</p>
                           </div>
                           <div class="pq-porfolio-info">
                              <ul class="pq-info-list">
                                 <li>
                                    <h5>Date</h5> <span>14 August 2023</span> </li>
                                 <li>
                                    <h5>Client</h5> <span>Nik Morison</span> </li>
                                 <li>
                                    <h5>Category</h5> <span>Angioplasty</span> </li>
                                 <li>
                                    <h5>Project</h5> <span>Medicate</span> </li>
                                 <li>
                                    <h5>Type of Service</h5> <span>Orthodontics</span> </li>
                              </ul>
                           </div>
                        </div>
                     </div>
                  </div>
               </div>
               <div class="row">
                  <div class="col-lg-12">
                     <div class="project-summary pt-xl-3">
                        <div class="row mt-xl-3">
                           <div class="col-lg-12">
                              <h4>Project Summary</h4>
                              <p>Project Summery are many variations of passages of Lorem Ipsum available,but the majority have suffered alteration in some form, by injected humour, or randomised words which don’t look even slightly believable. If you are going to use a passage of Lorem Ipsum, you need to be sure there isn’t anything embarrassing hidden in the middle of text. All the Lorem Ipsum generators on the Internet tend to repeat predefined chunks as necessary, making this the first true generator on the Internet. It uses a dictionary of over 200 Latin words, combined with a handful of model sentence structures, to generate Lorem Ipsum which looks reasonable.</p>
                           </div>
                        </div>
                        <div class="row">
                           <div class="col-xl-6">
                              <ul class="pq-portfolio-list-check">
                                 <li><i aria-hidden="true" class="ion ion-checkmark"></i><span>Aliquam tincidunt nisi vitae nulla molestie laoreet.</span></li>
                                 <li><i aria-hidden="true" class="ion ion-checkmark"></i><span>Praesent convallis odio elementum tortor tempor, sed varius odio iaculis.</span></li>
                                 <li><i aria-hidden="true" class="ion ion-checkmark"></i><span>Nunc molestie ex at nisi vehicula, et pellentesque tortor elementum.</span></li>
                                 <li><i aria-hidden="true" class="ion ion-checkmark"></i><span>Cras id purus faucibus, euismod metus quis, fermentum justo.</span></li>
                                 <li><i aria-hidden="true" class="ion ion-checkmark"></i><span>Aenean et libero tincidunt, auctor urna fermentum, sagittis dolor.</span></li>
                              </ul>
                           </div>
                           <div class="col-xl-6">
                              <ul class="pq-portfolio-list-check">
                                 <li><i aria-hidden="true" class="ion ion-checkmark"></i><span>There are many variations of passages of Lorem Ipsum available.</span></li>
                                 <li><i aria-hidden="true" class="ion ion-checkmark"></i><span>It is a long established fact that a reader will be distracted</span></li>
                                 <li><i aria-hidden="true" class="ion ion-checkmark"></i><span>Many desktop publishing packages and web page editors now use</span></li>
                                 <li><i aria-hidden="true" class="ion ion-checkmark"></i><span>Lorem Ipsum has been the industry's standard dummy text</span></li>
                                 <li><i aria-hidden="true" class="ion ion-checkmark"></i><span>Contrary to popular belief, Lorem Ipsum is not simply random text</span></li>
                              </ul>
                           </div>
                           <p class="mt-xl-3">It has survived not only five centuries, but also the leap into electronic typesetting, remaining essentially unchanged. It was popularised in the 1960s with the release of Letraset sheets containing Lorem Ipsum passages, and more recently with desktop publishing software like Aldus PageMaker including versions of Lorem Ipsum.Lorem Ipsum as their default model text, and a search for ‘lorem ipsum’ will uncover many web sites still in their infancy. Various versions have evolved over the years, sometimes by accident, sometimes on purpose (injected humour and the like).</p>
                           <div class="col-xl-6 "> <img src="/images/portfolio/slider/4.jpg" class="img-fluid" alt=""> </div>
                           <div class="col-xl-6  mt-xl-0 mt-4"> <img src="/images/portfolio/slider/5.jpg" class="img-fluid" alt=""> </div>
                           <div class="widget-container mt-4">
                              <h4 class="heading-title size-default">How Traditional Braces Work</h4> 
                           </div>
                           <div class="text-editor">
                              <div class="widget-container"> Lorem ipsum dolor sit amet, consectetur adipiscing elit. Ut elit tellus, luctus nec ullamcorper mattis, pulvinar dapibus leo.Lorem ipsum dolor sit amet, consectetur adipiscing elit. Ut elit tellus, luctus nec ullamcorper mattis, pulvinar dapibus leo.Lorem ipsum dolor sit amet, consectetur adipiscing elit. Ut elit tellus, luctus nec ullamcorper mattis, pulvinar dapibus leo. </div>
                           </div>
                        </div>
                     </div>
                  </div>
               </div>
            </div>
         </div>
      </div>
   </section>
   <!---===========================
         project-info end -->
   <!--=================================
         counter start-->
   <div class=" pq-counter-60 pq-bg-primary-dark m-130">
      <div class="container">
         <div class="row">
            <div class="col-lg-3 col-md-6 counter-border-right">
               <div class="pq-counter pq-style-2 text-center">
                  <div class="pq-counter-contain">
                     <div class="pq-counter-info">
                        <div class="pq-counter-num-prefix">
                           <h5 class="timer" data-to="100" data-speed="5000">100</h5> <span class="pq-counter-prefix">k</span> </div>
                        <div class="pq-counter-num-prefix pq-prefix-top">
                           <h5 class="timer" data-to="100" data-speed="5000">100</h5> <span class="pq-counter-prefix">k</span> </div>
                        <p class="pq-counter-description">Saves Hearts</p>
                     </div>
                  </div>
               </div>
            </div>
            <div class="col-lg-3 col-md-6 counter-border-right">
               <div class="pq-counter pq-style-2 text-center">
                  <div class="pq-counter-contain">
                     <div class="pq-counter-info">
                        <div class="pq-counter-num-prefix">
                           <h5 class="timer" data-to="125" data-speed="5000">125</h5> <span class="pq-counter-prefix">k</span> </div>
                        <div class="pq-counter-num-prefix pq-prefix-top">
                           <h5 class="timer" data-to="125" data-speed="5000">125</h5> <span class="pq-counter-prefix">k</span> </div>
                        <p class="pq-counter-description">Expert Doctors</p>
                     </div>
                  </div>
               </div>
            </div>
            <div class="col-lg-3 col-md-6 mt-lg-0 mt-4 counter-border-right">
               <div class="pq-counter pq-style-2 text-center">
                  <div class="pq-counter-contain">
                     <div class="pq-counter-info">
                        <div class="pq-counter-num-prefix">
                           <h5 class="timer" data-to="250" data-speed="5000">250</h5> <span class="pq-counter-prefix">k</span> </div>
                        <div class="pq-counter-num-prefix pq-prefix-top">
                           <h5 class="timer" data-to="250" data-speed="5000">250</h5> <span class="pq-counter-prefix">k</span> </div>
                        <p class="pq-counter-description">saved tooth</p>
                     </div>
                  </div>
               </div>
            </div>
            <div class="col-lg-3 col-md-6  mt-lg-0 mt-4">
               <div class="pq-counter pq-style-2 text-center">
                  <div class="pq-counter-contain border-0">
                     <div class="pq-counter-info">
                        <div class="pq-counter-num-prefix">
                           <h5 class="timer" data-to="554" data-speed="5000">554</h5> <span class="pq-counter-prefix">k</span> </div>
                        <div class="pq-counter-num-prefix pq-prefix-top">
                           <h5 class="timer" data-to="554" data-speed="5000">554</h5> <span class="pq-counter-prefix">k</span> </div>
                        <p class="pq-counter-description">Happy Patients</p>
                     </div>
                  </div>
               </div>
            </div>
         </div>
      </div>
   </div>
   <!--=================================
         counter end-->
   <!--=================================
         project start-->
   <section class="project pq-pb-210">
      <div class="container">
         <div class="row">
            <div class="col-lg-12">
               <div class="pq-section pq-style-1 text-center"> <span class="pq-section-sub-title">EXPLORE RECENT PROJECTS</span>
                  <h5 class="pq-section-title">Watch Latest Our Work</h5> </div>
            </div>
         </div>
         <div class="row">
            <div class="col-lg-12">
               <div class="pq-portfoliobox pq-portfoliobox-style-1">
                  <div class="owl-carousel owl-loaded owl-drag" data-dots="true" data-nav="false" data-desk_num="3" data-lap_num="3" data-tab_num="2" data-mob_num="1" data-mob_sm="1" data-autoplay="false" data-loop="false" data-margin="30">
                     <div class="item">
                        <div class="pq-portfoliobox pq-style-1">
                           <div class="pq-portfolio-block">
                              <div class="pq-portfolio-img  "> <img src="/images/portfolio/slider/1.jpg" class="img-fluid" alt="">
                                 <a href="/projects/home-visit">
                                    <div class="pq-portfolio-icon"><i class="fas fa-plus"></i></div>
                                 </a>
                              </div>
                              <div class="pq-portfolio-info">
                                 <div class="pq-portfolio-link"> <a href="/projects/home-visit">Clinic</a> </div>
                                 <h5><a href="/projects/home-visit">Home Visit</a></h5> </div>
                           </div>
                        </div>
                     </div>
                     <div class="item">
                        <div class="pq-portfoliobox pq-style-1">
                           <div class="pq-portfolio-block">
                              <div class="pq-portfolio-img  "> <img src="/images/portfolio/slider/2.jpg" class="img-fluid" alt="">
                                 <a href="/projects/home-visit">
                                    <div class="pq-portfolio-icon"><i class="fas fa-plus"></i></div>
                                 </a>
                              </div>
                              <div class="pq-portfolio-info">
                                 <div class="pq-portfolio-link"> <a href="/projects/home-visit">Family</a> </div>
                                 <h5><a
                                       href="/projects/home-visit">Investigations</a>
                                    </h5> </div>
                           </div>
                        </div>
                     </div>
                     <div class="item">
                        <div class="pq-portfoliobox pq-style-1">
                           <div class="pq-portfolio-block">
                              <div class="pq-portfolio-img  "> <img src="/images/portfolio/slider/3.jpg" class="img-fluid" alt="">
                                 <a href="/projects/home-visit">
                                    <div class="pq-portfolio-icon"><i class="fas fa-plus"></i></div>
                                 </a>
                              </div>
                              <div class="pq-portfolio-info">
                                 <div class="pq-portfolio-link"> <a href="/projects/home-visit">Pediatrics</a> </div>
                                 <h5><a
                                       href="/projects/home-visit">Surgical</a>
                                    </h5> </div>
                           </div>
                        </div>
                     </div>
                     <div class="item">
                        <div class="pq-portfoliobox pq-style-1">
                           <div class="pq-portfolio-block">
                              <div class="pq-portfolio-img  "> <img src="/images/portfolio/slider/4.jpg" class="img-fluid" alt="">
                                 <a href="/projects/home-visit">
                                    <div class="pq-portfolio-icon"><i class="fas fa-plus"></i></div>
                                 </a>
                              </div>
                              <div class="pq-portfolio-info">
                                 <div class="pq-portfolio-link"> <a href="/projects/home-visit">Clinic</a> </div>
                                 <h5><a href="/projects/home-visit">Pediatrics
                                       Care</a>
                                    </h5> </div>
                           </div>
                        </div>
                     </div>
                     <div class="item">
                        <div class="pq-portfoliobox pq-style-1">
                           <div class="pq-portfolio-block">
                              <div class="pq-portfolio-img  "> <img src="/images/portfolio/slider/5.jpg" class="img-fluid" alt="">
                                 <a href="/projects/home-visit">
                                    <div class="pq-portfolio-icon"><i class="fas fa-plus"></i></div>
                                 </a>
                              </div>
                              <div class="pq-portfolio-info">
                                 <div class="pq-portfolio-link"> <a href="/projects/home-visit">Clinic</a> </div>
                                 <h5><a
                                       href="/projects/home-visit">Cardiology</a>
                                    </h5> </div>
                           </div>
                        </div>
                     </div>
                     <div class="item">
                        <div class="pq-portfoliobox pq-style-1">
                           <div class="pq-portfolio-block">
                              <div class="pq-portfolio-img  "> <img src="/images/portfolio/slider/6.jpg" class="img-fluid" alt="">
                                 <a href="/projects/home-visit">
                                    <div class="pq-portfolio-icon"><i class="fas fa-plus"></i></div>
                                 </a>
                              </div>
                              <div class="pq-portfolio-info">
                                 <div class="pq-portfolio-link"> <a href="/projects/home-visit">Pediatrics</a> </div>
                                 <h5><a
                                       href="/projects/home-visit">Treatments</a>
                                    </h5> </div>
                           </div>
                        </div>
                     </div>
                     <div class="item">
                        <div class="pq-portfoliobox pq-style-1">
                           <div class="pq-portfolio-block">
                              <div class="pq-portfolio-img  "> <img src="/images/portfolio/slider/7.jpg" class="img-fluid" alt="">
                                 <a href="/projects/home-visit">
                                    <div class="pq-portfolio-icon"><i class="fas fa-plus"></i></div>
                                 </a>
                              </div>
                              <div class="pq-portfolio-info">
                                 <div class="pq-portfolio-link"> <a href="/projects/home-visit">Family</a> </div>
                                 <h5><a href="/projects/home-visit">Quality
                                       Therapy</a>
                                    </h5> </div>
                           </div>
                        </div>
                     </div>
                     <div class="item">
                        <div class="pq-portfoliobox pq-style-1">
                           <div class="pq-portfolio-block">
                              <div class="pq-portfolio-img  "> <img src="/images/portfolio/slider/8.jpg" class="img-fluid" alt="">
                                 <a href="/projects/home-visit">
                                    <div class="pq-portfolio-icon"><i class="fas fa-plus"></i></div>
                                 </a>
                              </div>
                              <div class="pq-portfolio-info">
                                 <div class="pq-portfolio-link"> <a href="/projects/home-visit">Laboratory</a> </div>
                                 <h5><a
                                       href="/projects/home-visit">Orthodontics</a>
                                    </h5> </div>
                           </div>
                        </div>
                     </div>
                     <div class="item">
                        <div class="pq-portfoliobox pq-style-1">
                           <div class="pq-portfolio-block">
                              <div class="pq-portfolio-img  "> <img src="/images/portfolio/slider/9.jpg" class="img-fluid" alt="">
                                 <a href="/projects/home-visit">
                                    <div class="pq-portfolio-icon"><i class="fas fa-plus"></i></div>
                                 </a>
                              </div>
                              <div class="pq-portfolio-info">
                                 <div class="pq-portfolio-link"> <a href="/projects/home-visit">Clinic</a> </div>
                                 <h5><a
                                       href="/projects/home-visit">Management</a>
                                    </h5> </div>
                           </div>
                        </div>
                     </div>
                  </div>
               </div>
            </div>
         </div>
      </div>
   </section>
   <!--=================================
         project end

    ========================= -->
   ` }} suppressHydrationWarning />
  );
}
