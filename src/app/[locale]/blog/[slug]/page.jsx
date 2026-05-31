'use client'

import { useParams } from 'next/navigation'
import { getPostBySlug, categories, tags } from '../../../../lib/blog-data'

export default function BlogDetailPage() {
  const params = useParams()
  const slug = params?.slug || 'get-the-exercise-limited-mobility'
  const post = getPostBySlug(slug)

  return (
    <>
      <div className="pq-breadcrumb" style={{ backgroundImage: "url('/images/breadcrumb.jpg')" }}>
        <div className="container">
          <div className="row align-items-center">
            <div className="col-lg-12">
              <nav aria-label="breadcrumb">
                <div className="pq-breadcrumb-title">
                  <h2>{post.title}</h2>
                </div>
                <div className="pq-breadcrumb-container mt-2">
                  <ol className="breadcrumb">
                    <li className="breadcrumb-item"><a href="/"><i className="fas fa-home mr-2"></i>Home</a></li>
                    <li className="breadcrumb-item"><a href="/blog">Blog</a></li>
                    <li className="breadcrumb-item active">{post.title}</li>
                  </ol>
                </div>
              </nav>
            </div>
          </div>
        </div>
      </div>

      <div className="blog-single pq-pt-130 pq-pb-210">
        <div className="container">
          <div className="row">
            <div className="col-xl-8 col-lg-8 col-md-12">
              <div className="pq-blog-post">
                <div className="pq-post-media">
                  <img src={post.image} className="img-fluid" alt="medicate" />
                  <div className="pq-post-date">
                    <span>{post.date}</span>
                  </div>
                </div>
                <div className="pq-blog-contain">
                  <div className="pq-post-meta">
                    <ul>
                      <li className="pq-post-author"><i className="fa fa-user"></i>{post.author}</li>
                    </ul>
                  </div>

                  <p>{post.content}</p>

                  <h4 className="pq-heading-title pq-size-default">Results Are Easy To Obtain</h4>
                  <p>Medicate is a long established fact that a reader will be distracted by the readable content of a page when looking at its layout. Lorem Ipsum is simply dummy text of the printing and typesetting industry. Lorem Ipsum has been the industry standard dummy text ever since. Lorem Ipsum is simply dummy text of the printing and typesetting industry.</p>

                  <div className="row mt-4">
                    <div className="col-lg-6 col-md-6">
                      <div className="blog-img text-center">
                        <img src="/images/blog/single-blog-1.jpg" title="12" className="img-fluid" alt="blogimage" />
                      </div>
                    </div>
                    <div className="col-lg-6 col-md-6 mt-lg-0 mt-md-0 mt-4">
                      <div className="blog-img text-center">
                        <img src="/images/blog/single-blog-2.jpg" title="4" className="img-fluid" alt="blogimage" />
                      </div>
                    </div>
                  </div>

                  <p className="mt-4">Reader distracted by the readable content of a page when looking at its layout. Lorem Ipsum is simply dummy text of the printing and typesetting industry. Lorem Ipsum has been the industry standard dummy text ever since. Lorem Ipsum is simply dummy text of the printing and typesetting industry.</p>

                  <h4 className="pq-heading-title pq-size-default">Expert Recommendations</h4>
                  <div className="pq-text-editor pq-clearfix">
                    There are many variations of passages of Lorem Ipsum available, but the majority have suffered alteration in some form, by injected humour, or randomised words which do not look even slightly believable. If you are going to use a passage of Lorem Ipsum, you need to be sure there is not anything embarrassing hidden in the middle of text.
                  </div>

                  <div className="mt-4">
                    <blockquote>
                      <p>It is a long established fact that a reader will be distracted by the readable content of a page when looking at its layout.</p>
                      <p><strong>- Michal Smart</strong></p>
                    </blockquote>
                  </div>

                  <div className="pq-blog-meta-tags mt-4">
                    <div className="pq-blog-category">
                      <span className="pq-label">Categories:</span>
                      <a href={`/blog?category=${post.category}`} className="pq-cat-link">{post.category}</a>
                    </div>
                    <div className="pq-blog-tags mt-3">
                      <span className="pq-label">Tags:</span>
                      {tags.slice(0, 3).map((tag, i) => (
                        <a key={i} href={`/blog?tag=${tag}`} className="pq-tag-link">{tag}</a>
                      ))}
                    </div>
                  </div>
                </div>
              </div>

            </div>

            <div className="col-lg-4 mt-lg-0 mt-5">
              <div className="Sidebar-style-2">
                <div className="pq-widget widget_block pq-widget_search">
                  <form role="search" method="get" className="pq-block-search__button-outside pq-block-search__text-button pq-block-search">
                    <div className="pq-block-search__inside-wrapper">
                      <input type="search" className="pq-block-search__input mb-0" name="s" placeholder="Search..." required />
                      <button type="submit" className="pq-block-search__button">Search</button>
                    </div>
                  </form>
                </div>

                <div className="pq-widget pq-widget_block">
                  <div className="pq-block-group">
                    <div className="pq-block-group__inner-container">
                      <h2>Categories</h2>
                      <ul className="pq-block-categories-list pq-block-categories">
                        {categories.map((cat, i) => (
                          <li key={i}><a href={`/blog?category=${cat}`}>{cat}</a></li>
                        ))}
                      </ul>
                    </div>
                  </div>
                </div>

                <div className="pq-widget pq-widget_meta">
                  <h2 className="pq-widget-title">Meta</h2>
                  <ul>
                    <li><a href="#">Log in</a></li>
                    <li><a href="#">Entries feed</a></li>
                    <li><a href="#">Comments feed</a></li>
                    <li><a href="#">WordPress.org</a></li>
                  </ul>
                </div>

                <div className="pq-widget pq-widget_block">
                  <div className="pq-block-group">
                    <div className="pq-block-group__inner-container">
                      <h2>Archives</h2>
                      <ul className="pq-block-archives-list pq-block-archives">
                        <li><a href='#'>December 2021</a></li>
                        <li><a href='#'>October 2021</a></li>
                      </ul>
                    </div>
                  </div>
                </div>

                <div className="pq-widget pq-widget_block">
                  <div className="pq-block-group">
                    <div className="pq-block-group__inner-container">
                      <h2>Tag</h2>
                      <p className="pq-block-tag-cloud">
                        {tags.map((tag, i) => (
                          <a key={i} href={`/blog?tag=${tag}`} className="tag-cloud-link">{tag}</a>
                        ))}
                      </p>
                    </div>
                  </div>
                </div>

                <div className="pq-widget pq-widget_nav_menu">
                  <h2 className="pq-widget-title">Services</h2>
                  <div className="menu-service-menu-container">
                    <ul className="menu">
                      <li><a href="/services/angioplasty">Angioplasty Services</a></li>
                      <li><a href="/services/cardiology">Cardiology Services</a></li>
                      <li><a href="/services/dental">Dental Services</a></li>
                      <li><a href="/services/endocrinology">Endocrinology Services</a></li>
                      <li><a href="/services/eye-care">Eye Care Services</a></li>
                      <li><a href="/services/neurology">Neurology Services</a></li>
                      <li><a href="/services/orthopaedics">Orthopaedics Services</a></li>
                      <li><a href="/services/rmi">RMI Services</a></li>
                    </ul>
                  </div>
                </div>

                <div className="pq-widget pq-widget_media_image">
                  <div className="pq-block-group">
                    <div className="pq-block-group__inner-container">
                      <figure className="pq-block-image size-full is-style-default">
                        <img src="/images/call-img.jpg" alt="" className="img-fluid" />
                      </figure>
                    </div>
                  </div>
                </div>

                <div className="pq-widget pq-widget_block">
                  <div className="pq-button-block">
                    <a href="/" className="pq-button pq-button-flat">
                      <span className="text">Download Now</span>
                    </a>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </>
  )
}