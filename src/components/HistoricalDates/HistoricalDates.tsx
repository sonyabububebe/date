import React, { useState, useRef, useCallback, useEffect } from 'react';
import { Swiper, SwiperSlide } from 'swiper/react';
import { FreeMode, Mousewheel, Navigation } from 'swiper/modules';
import gsap from 'gsap';
import 'swiper/css';
import 'swiper/css/free-mode';
import 'swiper/css/navigation';
import './HistoricalDates.scss';
import { TimePeriod, HistoricalDatesProps } from './types';

const HistoricalDates: React.FC<HistoricalDatesProps> = ({ periods }) => {
  const [activeIndex, setActiveIndex] = useState(0);
  const [isRotating, setIsRotating] = useState(false);
  const [showArrows, setShowArrows] = useState(false);
  const [hoveredPoint, setHoveredPoint] = useState<number | null>(null);

  // Для анимации больших годов
  const [displayedStartYear, setDisplayedStartYear] = useState(periods[0]?.startYear || 0);
  const [displayedEndYear, setDisplayedEndYear] = useState(periods[0]?.endYear || 0);
  const startYearAnimationRef = useRef<number | null>(null);
  const endYearAnimationRef = useRef<number | null>(null);

  const circleRef = useRef<HTMLDivElement>(null);
  const categoryRef = useRef<HTMLDivElement>(null);
  const sliderRef = useRef<HTMLDivElement>(null);
  const swiperRef = useRef<any>(null);

  const totalPoints = periods.length;
  const angleStep = 360 / totalPoints;
  const fixedIndicatorAngle = 0;

  // Функция смены года
  const animateYearChange = useCallback((
    from: number,
    to: number,
    setter: React.Dispatch<React.SetStateAction<number>>,
    type: 'start' | 'end'
  ) => {
    const animRef = type === 'start' ? startYearAnimationRef : endYearAnimationRef;

    if (animRef.current) {
      clearInterval(animRef.current);
    }

    if (from === to) return;

    const step = from < to ? 1 : -1;
    let current = from;
    const diff = Math.abs(to - from);
    const interval = 1200 / diff;

    animRef.current = window.setInterval(() => {
      current += step;
      setter(current);

      if (current === to) {
        if (animRef.current) {
          clearInterval(animRef.current);
          animRef.current = null;
        }
      }
    }, 30);

  }, []);

  // Эффект для анимации годов


  const checkArrows = useCallback((swiper: any) => {
    if (swiper) {
      const hasOverflow = swiper.width < swiper.slidesSizesGrid.reduce((a: number, b: number) => a + b, 0);
      setShowArrows(hasOverflow);
    }
  }, []);

  const getTargetRotation = useCallback((targetIndex: number) => {
    const pointStartAngle = targetIndex * angleStep;
    return fixedIndicatorAngle - pointStartAngle;
  }, [angleStep]);

  const switchToIndex = useCallback((newIndex: number) => {
    if (isRotating || newIndex === activeIndex) return;

    setIsRotating(true);

    const newPeriod = periods[newIndex];
  if (newPeriod) {
    animateYearChange(displayedStartYear, newPeriod.startYear, setDisplayedStartYear, 'start');
    animateYearChange(displayedEndYear, newPeriod.endYear, setDisplayedEndYear, 'end');
  }

    gsap.to(categoryRef.current, {
      opacity: 0,
      y: 15,
      duration: 0.3,
      ease: 'power2.in'
    });

    gsap.to(sliderRef.current, {
      opacity: 0,
      y: 15,
      duration: 0.3,
      ease: 'power2.in'
    });

    const rotation = getTargetRotation(newIndex);

    gsap.to(circleRef.current, {
      rotation: rotation,
      duration: 1.2,
      ease: 'power2.inOut',
      onComplete: () => {
        setActiveIndex(newIndex);
        setIsRotating(false);

        gsap.fromTo(categoryRef.current,
          { opacity: 0, y: 15 },
          { opacity: 1, y: 0, duration: 0.5, ease: 'power2.out' }
        );

        gsap.fromTo(sliderRef.current,
          { opacity: 0, y: 15 },
          { opacity: 1, y: 0, duration: 0.5, ease: 'power2.out' }
        );
      }
    });
  }, [activeIndex, isRotating, getTargetRotation]);

  const handlePrev = () => {
    const prev = activeIndex - 1 >= 0 ? activeIndex - 1 : totalPoints - 1;
    switchToIndex(prev);
  };

  const handleNext = () => {
    const next = activeIndex + 1 < totalPoints ? activeIndex + 1 : 0;
    switchToIndex(next);
  };

  const getDotPosition = (index: number) => {
    const radius = 265;
    const angleRad = (index * angleStep - 60) * (Math.PI / 180);

    const x = 265 + Math.cos(angleRad) * radius;
    const y = 265 + Math.sin(angleRad) * radius;
    return { x, y };
  };

  const currentPeriod = periods[activeIndex];



  return (
    <div className="historical-dates">
      <div className="historical-dates__wrapper">
        <div className="lines">
          <div className="left-vertical-line">
          </div>
          <div className="middle-vertical-line">
          </div>
          <div className="right-vertical-line">
          </div>
          <div className="horizontal-line">
          </div>
        </div>
        <div className="historical-dates__header">
          <h2 className="historical-dates__main-title">Исторические даты</h2>
        </div>

        <div className="historical-dates__main-stage">

          <div className="historical-dates__big-years">
            <span className="historical-dates__year-start">{displayedStartYear}</span>
            <span className="historical-dates__year-end">{displayedEndYear}</span>
          </div>

          <div className="historical-dates__circle-container">
            <div className="historical-dates__circle" ref={circleRef}>
              {periods.map((period, idx: number) => {
                const pos = getDotPosition(idx);
                const isHovered = hoveredPoint === idx;
                const isActive = activeIndex === idx;

                return (
                  <div
                    key={period.id}
                    className="historical-dates__dot-wrapper"
                    style={{
                      left: pos.x,
                      top: pos.y,
                    }}
                    onMouseEnter={() => setHoveredPoint(idx)}
                    onMouseLeave={() => setHoveredPoint(null)}
                    onClick={() => switchToIndex(idx)}
                  >
                    <div
                      className="historical-dates__dot"
                      style={{
                        opacity: (isHovered || isActive) ? 0 : 1,
                      }}
                    />

                    {(isHovered || isActive) && (
                      <div className="historical-dates__hover-circle" >
                        <span className="historical-dates__hover-number" style={{transform: `rotate(${idx * angleStep - 0}deg)`}}>
                          {String(idx + 1).padStart(2, '0')}
                        </span>
                      </div>
                    )}
                  </div>
                );
              })}
            </div>
          </div>

          <div className="historical-dates__category-title" ref={categoryRef}>
            {currentPeriod?.title}
          </div>

        </div>

        <div className="historical-dates__bottom-panel">

          <div className="historical-dates__nav-row">
            <div className="historical-dates__counter">
              {String(activeIndex + 1).padStart(2, '0')}/{String(totalPoints).padStart(2, '0')}
            </div>
            <div className="historical-dates__arrows">
              <button className="historical-dates__arrow" onClick={handlePrev} disabled={isRotating}>←</button>
              <button className="historical-dates__arrow" onClick={handleNext} disabled={isRotating}>→</button>
            </div>
          </div>

          <div className="historical-dates__swiper-wrapper" ref={sliderRef}>
            {currentPeriod && (
              <Swiper
                modules={[FreeMode, Mousewheel, Navigation]}
                freeMode={true}
                mousewheel={{ forceToAxis: true }}
                slidesPerView="auto"
                spaceBetween={60}
                navigation={{
                  nextEl: '.swiper-btn-next',
                  prevEl: '.swiper-btn-prev',
                }}
                className="historical-dates__swiper"
                onSwiper={(swiper: any) => {
                  swiperRef.current = swiper;
                  checkArrows(swiper);
                }}
                onResize={(swiper: any) => checkArrows(swiper)}
                onSlideChange={(swiper: any) => checkArrows(swiper)}
              >
                {currentPeriod.events.map((event, idx: number) => (
                  <SwiperSlide key={idx} className="historical-dates__slide">
                    <div className="slide-year">{event.year}</div>
                    {event.date && <div className="slide-date">{event.date}</div>}
                    <div className="slide-desc">{event.description}</div>
                  </SwiperSlide>
                ))}

                
              </Swiper>
            )}
          </div>
          <div className={`swiper-nav-custom ${showArrows ? 'swiper-nav-custom--visible' : ''}`}>
                  <button className="swiper-btn-prev">←</button>
                  <button className="swiper-btn-next">→</button>
                </div>
        </div>

      </div>
    </div>
  );
};

export default HistoricalDates;
