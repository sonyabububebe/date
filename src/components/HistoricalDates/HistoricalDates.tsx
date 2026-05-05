import React, { useState, useRef, useCallback, useEffect, useMemo } from 'react';
import { Swiper, SwiperSlide } from 'swiper/react';
import { FreeMode, Mousewheel, Navigation } from 'swiper/modules';
import gsap from 'gsap';
import 'swiper/css';
import 'swiper/css/free-mode';
import 'swiper/css/navigation';
import './HistoricalDatesAlt.scss';
import { TimePeriod, HistoricalDatesProps } from './types';

// Хук для плавной смены цифр (odometer-эффект)
const useOdometer = (initial: number) => {
  const [value, setValue] = useState(initial);
  const tickRef = useRef<number | null>(null);

  const setTarget = useCallback((target: number) => {
    if (tickRef.current) clearInterval(tickRef.current);
    const diff = target - value;
    const step = diff > 0 ? 1 : -1;
    let current = value;

    tickRef.current = window.setInterval(() => {
      current += step;
      setValue(current);
      if (current === target) {
        if (tickRef.current) clearInterval(tickRef.current);
      }
    }, 35);
  }, [value]);

  useEffect(() => () => {
    if (tickRef.current) clearInterval(tickRef.current);
  }, []);

  return { value, setTarget };
};

// Хук для управления вращением и координатами точек
const useOrbitNav = (count: number, anchorAngle: number) => {
  const circleEl = useRef<HTMLDivElement>(null);
  const [currentIndex, setCurrent] = useState(0);
  const arcStep = 360 / count;

  const getPointCoords = (idx: number) => {
    const rad = (idx * arcStep - 90) * (Math.PI / 180);
    const radius = 265;
    return {
      x: radius + Math.cos(rad) * radius,
      y: radius + Math.sin(rad) * radius
    };
  };

  const spinTo = useCallback((idx: number) => {
    if (idx === currentIndex || !circleEl.current) return;
    const targetDeg = anchorAngle - (idx * arcStep);
    gsap.to(circleEl.current, {
      rotation: targetDeg,
      duration: 1.15,
      ease: 'power2.inOut'
    });
    setCurrent(idx);
  }, [currentIndex, anchorAngle, arcStep]);

  return { circleEl, currentIndex, spinTo, getPointCoords, arcStep };
};

const HistoricalDatesAlt: React.FC<HistoricalDatesProps> = ({ periods }) => {
  const startOdo = useOdometer(periods[0].startYear);
  const endOdo = useOdometer(periods[0].endYear);
  const orbit = useOrbitNav(periods.length, 60);

  const [locked, setLocked] = useState(false);
  const [hoverIdx, setHoverIdx] = useState<number | null>(null);
  const swiperInst = useRef<any>(null);
  const textBlock = useRef<HTMLDivElement>(null);

  // Обновляем одометры при смене периода
  useEffect(() => {
    const p = periods[orbit.currentIndex];
    startOdo.setTarget(p.startYear);
    endOdo.setTarget(p.endYear);
  }, [orbit.currentIndex, periods]);

  const handlePeriodSwitch = useCallback((newIdx: number) => {
    if (locked || newIdx === orbit.currentIndex) return;
    setLocked(true);

    // Скрываем контент
    gsap.to(textBlock.current, {
      opacity: 0,
      y: 18,
      duration: 0.25,
      ease: 'power1.in'
    });

    // Запускаем вращение
    orbit.spinTo(newIdx);

    // Возвращаем контент после завершения анимации круга
    setTimeout(() => {
      gsap.fromTo(textBlock.current,
        { opacity: 0, y: 18 },
        { opacity: 1, y: 0, duration: 0.45, ease: 'power2.out' }
      );
      setLocked(false);
    }, 1150);
  }, [locked, orbit]);

  const navLeft = () => {
    const prev = orbit.currentIndex - 1 >= 0 ? orbit.currentIndex - 1 : periods.length - 1;
    handlePeriodSwitch(prev);
  };

  const navRight = () => {
    const next = orbit.currentIndex + 1 < periods.length ? orbit.currentIndex + 1 : 0;
    handlePeriodSwitch(next);
  };

  const slideForward = () => swiperInst.current?.slideNext();
  const slideBackward = () => swiperInst.current?.slidePrev();

  const activePeriod = periods[orbit.currentIndex];

  return (
    <div className="alt-historical-dates">
      <div className="alt-historical-dates__container">

        <div className="alt-historical-dates__topbar">
          <h2 className="alt-historical-dates__heading">Исторические даты</h2>
        </div>

        <div className="alt-historical-dates__stage">
          <div className="alt-historical-dates__year-display">
            <span className="alt-historical-dates__year-start">{startOdo.value}</span>
            <span className="alt-historical-dates__year-end">{endOdo.value}</span>
          </div>

          <div className="alt-historical-dates__orbit-ring">
            <div className="alt-historical-dates__orbit-track" ref={orbit.circleEl}>
              {periods.map((item, i) => {
                const coords = orbit.getPointCoords(i);
                const isHover = hoverIdx === i;
                const isActive = orbit.currentIndex === i;

                return (
                  <div
                    key={item.id}
                    className="alt-historical-dates__orbit-node"
                    style={{ left: coords.x, top: coords.y }}
                    onMouseEnter={() => setHoverIdx(i)}
                    onMouseLeave={() => setHoverIdx(null)}
                    onClick={() => handlePeriodSwitch(i)}
                  >
                    <div
                      className="alt-historical-dates__orbit-dot"
                      style={{ opacity: (isHover || isActive) ? 0 : 1 }}
                    />
                    {(isHover || isActive) && (
                      <div className="alt-historical-dates__orbit-badge">
                        <span className="alt-historical-dates__orbit-badge-text">
                          {String(i + 1).padStart(2, '0')}
                        </span>
                      </div>
                    )}
                  </div>
                );
              })}
            </div>
          </div>

          <div className="alt-historical-dates__category-label" ref={textBlock}>
            {activePeriod?.title}
          </div>
        </div>

        <div className="alt-historical-dates__controls">
          <div className="alt-historical-dates__pagination">
            <span className="alt-historical-dates__page-count">
              {String(orbit.currentIndex + 1).padStart(2, '0')}/{String(periods.length).padStart(2, '0')}
            </span>
            <div className="alt-historical-dates__page-arrows">
              <button className="alt-historical-dates__arrow-btn" onClick={navLeft} disabled={locked}>←</button>
              <button className="alt-historical-dates__arrow-btn" onClick={navRight} disabled={locked}>→</button>
            </div>
          </div>

          <div className="alt-historical-dates__timeline-track" ref={textBlock}>
            {activePeriod && (
              <Swiper
                ref={swiperInst}
                modules={[FreeMode, Mousewheel, Navigation]}
                freeMode={true}
                mousewheel={{ forceToAxis: true }}
                slidesPerView="auto"
                spaceBetween={60}
                navigation={{
                  nextEl: '.alt-swiper-next',
                  prevEl: '.alt-swiper-prev',
                }}
                className="alt-historical-dates__swiper"
                onSwiper={(sw) => { swiperInst.current = sw; }}
              >
                {activePeriod.events.map((ev, i) => (
                  <SwiperSlide key={i} className="alt-historical-dates__slide">
                    <div className="alt-slide-year">{ev.year}</div>
                    {ev.date && <div className="alt-slide-date">{ev.date}</div>}
                    <div className="alt-slide-desc">{ev.description}</div>
                  </SwiperSlide>
                ))}

                <div className="alt-swiper-controls">
                  <button className="alt-swiper-prev">←</button>
                  <button className="alt-swiper-next">→</button>
                </div>
              </Swiper>
            )}
          </div>
        </div>

      </div>
    </div>
  );
};

export default HistoricalDatesAlt;
