export default function NotFoundPage() {

  return (

    <div dangerouslySetInnerHTML={{ __html: `

      <!--=================================

        breadcrumb start-->

      <div class="pq-breadcrumb" style="background-image: url(/images/breadcrumb.jpg);">

            <div class="container">

                  <div class="row align-items-center">

                        <div class="col-lg-12">

                              <nav aria-label="breadcrumb">

                                    <div class="pq-breadcrumb-title">

                                          <h2>Page Not Found</h2> </div>

                                    <div class="pq-breadcrumb-container">

                                          <ol class="breadcrumb">

                                                <li class="breadcrumb-item"><a href="/"><i class="fas fa-home mr-2"></i>Home</a></li>

                                                <li class="breadcrumb-item active">Error 404</li>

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

        breadcrumb end-->

      <!--=================================

        page-not-found start-->

      <section class="page-not-found pq-pb-210">

            <div class="container">

                  <div class="row">

                        <div class="col-lg-12">

                              <div class="pq-error-block">

                                    <div class="pq-errot-text">404</div>

                                    <h2>404 Error</h2>

                                    <p>Oops! This Page is Not Found.</p>

                                    <div class="pq-btn-block">

                                          <div class="pq-btn-container">

                                                <a href="/" class="pq-button">

                                                      <div class="pq-button-block"> <span class="pq-button-text">Back to Home</span> <i class="ion ion-plus-round"></i> </div>

                                                </a>

                                          </div>

                                    </div>

                              </div>

                        </div>

                  </div>

            </div>

      </section>

      <!--=================================

        page-not-found end-->

      ` }} suppressHydrationWarning />

  );

}

