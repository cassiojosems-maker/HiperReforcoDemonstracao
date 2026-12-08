import {
  createContext,
  useContext,
  useEffect,
  useRef,
  useState,
  type CSSProperties,
  type ReactNode,
} from 'react';

const EASING = 'cubic-bezier(0.16, 1, 0.3, 1)';

function prefersReducedMotion(): boolean {
  if (typeof window === 'undefined' || !window.matchMedia) return false;
  return window.matchMedia('(prefers-reduced-motion: reduce)').matches;
}

/**
 * Lightweight IntersectionObserver hook that triggers once when an element
 * enters the viewport. Falls back to immediately visible when reduced motion
 * is preferred or IntersectionObserver is unavailable.
 */
export function useRevealInView<T extends HTMLElement>() {
  const ref = useRef<T | null>(null);
  const [isVisible, setIsVisible] = useState<boolean>(() =>
    prefersReducedMotion()
  );

  useEffect(() => {
    if (isVisible) return;
    const node = ref.current;
    if (!node || typeof IntersectionObserver === 'undefined') {
      setIsVisible(true);
      return;
    }

    const checkIfPassedOrVisible = () => {
      const rect = node.getBoundingClientRect();
      if (rect.top <= window.innerHeight - 12) {
        setIsVisible(true);
        return true;
      }
      return false;
    };

    if (checkIfPassedOrVisible()) return;

    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (
            entry.isIntersecting ||
            entry.boundingClientRect.top <= window.innerHeight
          ) {
            setIsVisible(true);
            observer.disconnect();
            window.removeEventListener('scroll', onScroll);
            break;
          }
        }
      },
      { threshold: 0.01, rootMargin: '0px 0px -12px 0px' }
    );

    const onScroll = () => {
      if (checkIfPassedOrVisible()) {
        observer.disconnect();
        window.removeEventListener('scroll', onScroll);
      }
    };

    observer.observe(node);
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => {
      observer.disconnect();
      window.removeEventListener('scroll', onScroll);
    };
  }, [isVisible]);

  return { ref, isVisible };
}

interface RevealProps {
  children: ReactNode;
  className?: string;
  delay?: number;
  y?: number;
}

export function Reveal({
  children,
  className = '',
  delay = 0,
  y = 18,
}: RevealProps) {
  const { ref, isVisible } = useRevealInView<HTMLDivElement>();

  const style: CSSProperties = {
    opacity: isVisible ? 1 : 0,
    transform: isVisible ? 'translate3d(0, 0, 0)' : `translate3d(0, ${y}px, 0)`,
    transition: `opacity 480ms ${EASING} ${delay}ms, transform 480ms ${EASING} ${delay}ms`,
  };

  return (
    <div ref={ref} style={style} className={className}>
      {children}
    </div>
  );
}

const StaggerVisibleContext = createContext(false);

interface StaggerGroupProps {
  children: ReactNode;
  className?: string;
  as?: 'div' | 'ul' | 'ol';
}

export function StaggerGroup({
  children,
  className = '',
  as = 'div',
}: StaggerGroupProps) {
  const { ref, isVisible } = useRevealInView<HTMLElement>();

  if (as === 'ul') {
    return (
      <StaggerVisibleContext.Provider value={isVisible}>
        <ul ref={ref as React.RefObject<HTMLUListElement>} className={className}>
          {children}
        </ul>
      </StaggerVisibleContext.Provider>
    );
  }

  if (as === 'ol') {
    return (
      <StaggerVisibleContext.Provider value={isVisible}>
        <ol ref={ref as React.RefObject<HTMLOListElement>} className={className}>
          {children}
        </ol>
      </StaggerVisibleContext.Provider>
    );
  }

  return (
    <StaggerVisibleContext.Provider value={isVisible}>
      <div ref={ref as React.RefObject<HTMLDivElement>} className={className}>
        {children}
      </div>
    </StaggerVisibleContext.Provider>
  );
}

interface StaggerItemProps {
  children: ReactNode;
  className?: string;
  as?: 'div' | 'li' | 'article';
  index?: number;
}

export function StaggerItem({
  children,
  className = '',
  as = 'div',
  index = 0,
}: StaggerItemProps) {
  const isVisible = useContext(StaggerVisibleContext);
  const delayMs = Math.min(index * 65, 390);

  const style: CSSProperties = {
    opacity: isVisible ? 1 : 0,
    transform: isVisible ? 'translate3d(0, 0, 0)' : 'translate3d(0, 16px, 0)',
    transition: `opacity 420ms ${EASING} ${delayMs}ms, transform 420ms ${EASING} ${delayMs}ms`,
  };

  if (as === 'li') {
    return (
      <li style={style} className={className}>
        {children}
      </li>
    );
  }

  if (as === 'article') {
    return (
      <article style={style} className={className}>
        {children}
      </article>
    );
  }

  return (
    <div style={style} className={className}>
      {children}
    </div>
  );
}

export function ScrollProgressBar() {
  const barRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    let rafId = 0;

    const updateProgress = () => {
      rafId = 0;
      const doc = document.documentElement;
      const scrollable = doc.scrollHeight - window.innerHeight;
      const ratio =
        scrollable > 0 ? Math.min(1, Math.max(0, window.scrollY / scrollable)) : 0;
      if (barRef.current) {
        barRef.current.style.transform = `scaleX(${ratio})`;
      }
    };

    const onScroll = () => {
      if (!rafId) {
        rafId = window.requestAnimationFrame(updateProgress);
      }
    };

    updateProgress();
    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', onScroll, { passive: true });

    return () => {
      if (rafId) window.cancelAnimationFrame(rafId);
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('resize', onScroll);
    };
  }, []);

  return (
    <div
      ref={barRef}
      aria-hidden="true"
      style={{ transform: 'scaleX(0)' }}
      className="pointer-events-none absolute right-0 bottom-0 left-0 h-[2.5px] origin-left bg-[#D9480F] transition-transform duration-100 ease-out"
    />
  );
}
