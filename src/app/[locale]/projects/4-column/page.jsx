const projects = [

  { id: 'home-visit', title: 'Home Visit', category: 'Clinic', image: '/images/portfolio/slider/1.jpg', categoryClass: '30' },

  { id: 'investigations', title: 'Investigations', category: 'Family', image: '/images/portfolio/slider/2.jpg', categoryClass: '36' },

  { id: 'surgical', title: 'Surgical', category: 'Pediatrics', image: '/images/portfolio/slider/3.jpg', categoryClass: '33' },

  { id: 'pediatrics-care', title: 'Pediatrics Care', category: 'Clinic', image: '/images/portfolio/slider/4.jpg', categoryClass: '30' },

  { id: 'cardiology', title: 'Cardiology', category: 'Clinic', image: '/images/portfolio/slider/5.jpg', categoryClass: '30' },

  { id: 'treatments', title: 'Treatments', category: 'Pediatrics', image: '/images/portfolio/slider/6.jpg', categoryClass: '33' },

  { id: 'quality-therapy', title: 'Quality Therapy', category: 'Family', image: '/images/portfolio/slider/7.jpg', categoryClass: '36' },

  { id: 'orthodontics', title: 'Orthodontics', category: 'Laboratory', image: '/images/portfolio/slider/8.jpg', categoryClass: '32' },

  { id: 'management', title: 'Management', category: 'Clinic', image: '/images/portfolio/slider/9.jpg', categoryClass: '30' },

];



export default function FourColumnPage() {

  return (

    <>

      <div className="pq-breadcrumb" style={{ backgroundImage: "url('/images/breadcrumb.jpg')" }}>

        <div className="container">

          <div className="row align-items-center">

            <div className="col-lg-12">

              <nav aria-label="breadcrumb">

                <div className="pq-breadcrumb-title">

                  <h2>4 Column</h2>

                </div>

                <div className="pq-breadcrumb-container mt-2">

                  <ol className="breadcrumb">

                    <li className="breadcrumb-item"><a href="/"><i className="fas fa-home mr-2"></i>Home</a></li>

                    <li className="breadcrumb-item active">4 Column</li>

                  </ol>

                </div>

              </nav>

            </div>

            <div className="col-lg-4">

              <div className="pq-breadcrumb-img text-right wow fadeInRight"></div>

            </div>

          </div>

        </div>

      </div>



      <section className="pq-pb-210">

        <div className="container">

          <div className="row">

            <div className="col-lg-12">

              <div className="pq-filters">

                <div className="filters pq-filter-button-group">

                  <ul>

                    <li className="active pq-filter-btn" data-filter="*">All</li>

                    <li className="pq-filter-btn" data-filter=".30">Clinic</li>

                    <li className="pq-filter-btn" data-filter=".36">Family</li>

                    <li className="pq-filter-btn" data-filter=".32">Laboratory</li>

                    <li className="pq-filter-btn" data-filter=".33">Pediatrics</li>

                    <li className="pq-filter-btn" data-filter=".34">Therapy</li>

                  </ul>

                </div>

              </div>

              <div className="pq-grid" data-next_items="4" data-initial_items="8">

                {projects.map((project) => (

                  <div key={project.id} className={`pq-grid-item pq-filter-items pq-col-3 ipq-lg-3 ${project.categoryClass}`}>

                    <div className="pq-portfoliobox pq-style-1">

                      <div className="pq-portfolio-img">

                        <img src={project.image} className="img-fluid" alt={project.title} />

                        <a href={`/projects/${project.id}`}>

                          <div className="pq-portfolio-icon"><i className="ion ion-plus-round"></i></div>

                        </a>

                      </div>

                      <div className="pq-portfolio-info">

                        <span>{project.category}</span>

                        <h5><a href={`/projects/${project.id}`}>{project.title}</a></h5>

                      </div>

                    </div>

                  </div>

                ))}

              </div>

              <div className="pq-btn-load-container text-center">

                <a id="showMore" className="pq-button" href="/about">

                  <div className="pq-button-block"> <span className="pq-button-text">Load More</span> <i className="ion ion-plus-round"></i> </div>

                </a>

              </div>

            </div>

          </div>

        </div>

      </section>

    </>

  );

}

