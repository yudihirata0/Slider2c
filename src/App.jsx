import { useState } from 'react'
import './App.css'
import Carmy from './assets/creatina.png'
import Cjoa from './assets/prework.png'
import Curs from './assets/whey.png'
import Slider1 from './assets/slider1.png'
import Slider2 from './assets/slider2.png'
import Slider3 from './assets/slider3.png'
import Slider4 from './assets/slider4.png'
import { Swiper, SwiperSlide } from 'swiper/react'
import { Autoplay } from 'swiper/modules'
import 'swiper/css'

function App() {
  const [count, setCount] = useState(0)

  return (
    <>
      <main>
        <header>
          <Swiper
            modules={[Autoplay]}
            spaceBetween={0}
            slidesPerView={1}
            autoplay={{
              delay: 3000,
              disableOnInteraction: false,
            }}
            loop={true}
            className="mySwiper"
          >
            <SwiperSlide>
              <img src={Slider1} alt="Slide 1" />
            </SwiperSlide>
            <SwiperSlide>
              <img src={Slider2} alt="Slide 2" />
            </SwiperSlide>
            <SwiperSlide>
              <img src={Slider3} alt="Slide 3" />
            </SwiperSlide>
            <SwiperSlide>
              <img src={Slider4} alt="Slide 4" />
            </SwiperSlide>
          </Swiper>
        </header>
        <section className="produtos">

          {/* Produto 1 */}
          <a href="#" className="link-card">
            <div className="card">
              <img src={Cjoa} alt="" className="img-card" />
              <h2 className="titulo-card">Pré-treino Hardcore - 300g</h2>
              <p className="desc">Desenvolvido por experts da nutrição, é o pré-treino ideal para dar um salto no desempenho e garantir resultados cada vez mais insanos!</p>
              <p className="preco">R$ 89,99</p>
              <div className="avaliacao"> <span>★ ★ ★ ★ ★</span> (72)</div>
              <div className="off">- 10%</div>
            </div>
          </a>

          {/* Produto 2 */}
          <a href="#" className="link-card">
            <div className="card">
              <img src={Carmy} alt="" className="img-card" />
              <h2 className="titulo-card">Creatina Hardcore - 150g</h2>
              <p className="desc">Quem vive o treino hardcore sabe: não dá para buscar mais força, mais volume e mais explosão sem creatina.</p>
              <p className="preco">R$ 59,99</p>
              <div className="avaliacao"> <span>★ ★ ★ ★ ☆</span> (15)</div>
              <div className="off">- 5%</div>
            </div>
          </a>

          {/* Produto 3 */}
          <a href="#" className="link-card">
            <div className="card">
              <img src={Curs} alt="" className="img-card" />
              <h2 className="titulo-card">Whey Hardcore - 1kg</h2>
              <p className="desc"> Um suplemento proteico de alta qualidade para promover o ganho de força e massa muscular, além de auxiliar na recuperação pós-treino.</p>
              <p className="preco">R$ 129,99</p>
              <div className="avaliacao"> <span>★ ★ ★ ★ ★</span> (302)</div>
              <div className="off">- 10%</div>
            </div>
          </a>

        </section>
        <section className="destaque">

          <iframe src="
https://www.youtube.com/embed/lkPMSoHCXy8?autoplay=1&mute=1&controls=0&loop=1&playlist=lkPMSoHCXy8&modestbranding=1&showinfo=0  " title="YouTube video player" frameborder="0" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share" referrerpolicy="strict-origin-when-cross-origin" allowfullscreen></iframe>

        </section>
        
        <footer>

          <img src="" alt="" className="logo-footer" />

          <div className="social-icons">
            <div className="icon">
              <img src="" alt="" id="instagram" />
            </div>
            <div className="icon">
              <img src="" alt="" id="discord" />
            </div>
            <div className="icon">
              <img src="" alt="" id="x" />
            </div>
            <div className="icon">
              <img src="" alt="" id="youtube" />
            </div>
          </div>

        </footer>
      </main>
    </>
  )
}

export default App
