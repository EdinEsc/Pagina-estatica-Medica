'use client';

export default function Header() {
  const html = `
    <header id="pq-header" class="pq-header-default ">
       <div class="pq-top-header">
          <div class="container">
             <div class="row">
                <div class="col-md-6">
                   <div class="pq-header-contact ">
                      <ul>
                         <li>
                            <a href="tel:+51987654321"><i class="fas fa-phone"></i>
                               <span> +51 987-654-321</span>
                            </a>
                         </li>
                         <li>
                            <a href="mailto:info@clinica-peru.com"><i class="fas fa-envelope"></i><span>info@clinica-peru.com</span></a>
                         </li>
                      </ul>
                   </div>
                </div>
                <div class="col-md-6 text-right">
                   <div class="pq-header-social text-right">
                      <ul>
                         <li><a href="/#"><i class="fab fa-facebook-f"></i></a></li>
                         <li><a href="/#"><i class="fab fa-google-plus-g"></i></a></li>
                         <li><a href="/#"><i class="fab fa-instagram"></i></a></li>
                         <li><a href="/#"><i class="fab fa-pinterest"></i></a></li>
                      </ul>
                   </div>
                </div>
             </div>
          </div>
       </div>
       <div class="pq-bottom-header pq-has-sticky">
          <div class="container">
             <div class="row">
                <div class="col-lg-12">
                   <nav class="navbar navbar-expand-lg navbar-light">
                      <a class="navbar-brand" href="/">
                         <img class="img-fluid logo" src="/images/logo.png" alt="medicate">
                      </a>
                      <div class="collapse navbar-collapse" id="navbarSupportedContent">
                         <div id="pq-menu-contain" class="pq-menu-contain">
                            <ul id="pq-main-menu" class="navbar-nav ml-auto">
                               <li class="menu-item current-menu-item">
                                  <a href="/">Home</a><i class="fa fa-chevron-down pq-submenu-icon"></i>
<ul class="sub-menu">
                                      <li class="menu-item"><a href="/">Inicio Principal</a></li>
                                      <li class="menu-item"><a href="/emergency-care">Atención de Emergencia</a></li>
                                      <li class="menu-item"><a href="/about-us">Sobre Nosotros</a></li>
                                      <li class="menu-item"><a href="/services-showcase">Nuestros Servicios</a></li>
                                      <li class="menu-item"><a href="/our-doctors">Nuestros Doctores</a></li>
                                      <li class="menu-item"><a href="/testimonials">Testimonios</a></li>
                                      <li class="menu-item"><a href="/book-appointment">Reservar Cita</a></li>
                                      <li class="menu-item"><a href="/latest-news">Últimas Noticias</a></li>
                                      <li class="menu-item"><a href="/contact-info">Info de Contacto</a></li>
                                   </ul>
                               </li>
                               <li class="menu-item">
                                  <a href="/#">Pages</a><i class="fa fa-chevron-down pq-submenu-icon"></i>
                                  <ul class="sub-menu">
                                     <li class="menu-item"><a href="/about">About Us</a></li>
                                     <li class="menu-item"><a href="/our-services">Our Services</a></li>
                                     <li class="menu-item"><a href="/our-process">Our Process</a></li>

                                     <li class="menu-item"><a href="/make-appointment">Make Appointments</a></li>
                                     <li class="menu-item"><a href="/faq">FAQ</a></li>
                                  </ul>
                               </li>
                               <li class="menu-item">
                                  <a href="/#">Services</a><i class="fa fa-chevron-down pq-submenu-icon"></i>
                                  <ul class="sub-menu">
                                     <li class="menu-item"><a href="/services/angioplasty">Angioplasty</a></li>
                                     <li class="menu-item"><a href="/services/cardiology">Cardiology</a></li>
                                     <li class="menu-item"><a href="/services/dental">Dental</a></li>
                                     <li class="menu-item"><a href="/services/neurology">Neurology</a></li>
                                     <li class="menu-item"><a href="/services/orthopaedics">Orthopaedics</a></li>
                                  </ul>
                               </li>
                               <li class="menu-item">
                                  <a href="/blog">Blog</a>
                               </li>
                               <li class="menu-item">
                                  <a href="/contact">Contact Us</a>
                               </li>
                            </ul>
                         </div>
                      </div>
                      <a href="/make-appointment" class="pq-button">
                         <div class="pq-button-block">
                            <span class="pq-button-text">Appointments</span>
                            <i class="ion ion-plus-round"></i>
                         </div>
                      </a>
                      <button class="navbar-toggler" type="button" data-bs-toggle="collapse"
                      data-bs-target="#navbarSupportedContent">
                      <i class="fas fa-bars"></i>
                   </button>
                </nav>
             </div>
          </div>
       </div>
    </div>
    `;

  return <div dangerouslySetInnerHTML={{ __html: html }} suppressHydrationWarning />;
}