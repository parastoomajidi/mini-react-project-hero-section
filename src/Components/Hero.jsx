import { useState } from "react";
import '../Styles/Hero.css';
import { Swiper, SwiperSlide } from "swiper/react";
import { Navigation, Autoplay } from "swiper/modules";
import 'swiper/css';
import 'swiper/css/navigation';

import image1 from '../Assets/s-1.png';
import image2 from '../Assets/s-2.png';
import image3 from '../Assets/s-3.png';
import image4 from '../Assets/s-4.png';


export const Hero=()=>{

    const images =[ image1, image2, image3,image4];
    const [activeIndex, setActiveIndex]= useState(0);

    return(
        <div className="hero-container">
            <div className="hero-text">
                <h2>UX  Book Galley </h2>
                <p>
                    here is a bunch of books for use wormer
                </p>
            </div>
            <div className="swiper-wrapper-custom">
                <Swiper 
                modules={[Navigation,Autoplay]} 
                navigation
                slidesPerView={3}
                centeredSlides
                loop
                autoplay={{
                    delay:1500,
                }}
                onSlideChange={(swiper)=>setActiveIndex(swiper.realIndex)}
                // add custom for  style like bootstrap or tailwind
                className="custom-swiper">
                    {
                    images.map((imgz, index)=>(
                        <SwiperSlide key={index}>
                            {/* find middele image and active is with javascript */}
                            <div className={`slide${index === activeIndex ? 'active':''}`}>
                                <img src={imgz} alt="images" />
                            </div>
                           
                        </SwiperSlide>     
                  ))
                    }
                    

                </Swiper>
                {/* show buttons under the images */}
                    <div className="dots">
                        {images.map((_, index)=>
                        <button key={index}
                         className={index === activeIndex? 'dot active' : "dot" }
                         onClick = {()=> setActiveIndex(index)}
                        >
                        </button>
                         
                        )}
                         </div>
            </div>
        </div>
    );

};