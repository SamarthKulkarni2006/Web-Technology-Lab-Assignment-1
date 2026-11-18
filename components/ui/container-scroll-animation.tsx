import React, { useRef } from "react";
import { motion, useScroll, useTransform, type MotionValue } from "framer-motion";

type ContainerScrollProps = {
  titleComponent: string | React.ReactNode;
  children: React.ReactNode;
};

export function ContainerScroll({ titleComponent, children }: ContainerScrollProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({ target: containerRef });
  const [isMobile, setIsMobile] = React.useState(false);

  React.useEffect(() => {
    const checkMobile = () => setIsMobile(window.innerWidth <= 768);
    checkMobile();
    window.addEventListener("resize", checkMobile);
    return () => window.removeEventListener("resize", checkMobile);
  }, []);

  const rotate = useTransform(scrollYProgress, [0, 1], [20, 0]);
  const scale = useTransform(scrollYProgress, [0, 1], isMobile ? [0.92, 1] : [0.96, 1]);
  const translate = useTransform(scrollYProgress, [0, 1], [0, -72]);

  return (
    <section
      className="flex min-h-[60rem] items-center justify-center relative p-2 md:min-h-[76rem] md:p-12"
      ref={containerRef}
    >
      <div className="relative w-full py-10 md:py-24" style={{ perspective: "1000px" }}>
        <Header translate={translate} titleComponent={titleComponent} />
        <Card rotate={rotate} translate={translate} scale={scale}>
          {children}
        </Card>
      </div>
    </section>
  );
}

function Header({ translate, titleComponent }: { translate: MotionValue<number>; titleComponent: React.ReactNode }) {
  return (
    <motion.div style={{ translateY: translate }} className="mx-auto max-w-5xl text-center">
      {titleComponent}
    </motion.div>
  );
}

function Card({
  rotate,
  scale,
  children,
}: {
  rotate: MotionValue<number>;
  scale: MotionValue<number>;
  translate: MotionValue<number>;
  children: React.ReactNode;
}) {
  return (
    <motion.div
      style={{
        rotateX: rotate,
        scale,
        boxShadow: "0 0 #0000004d, 0 9px 20px #0000004a, 0 37px 37px #00000042, 0 84px 50px #00000026, 0 149px 60px #0000000a",
      }}
      className="mx-auto -mt-8 h-[34rem] w-full max-w-5xl rounded-[22px] border-[3px] border-black bg-[#111111] p-2 md:-mt-12 md:h-[42rem] md:p-5"
    >
      <div className="resume-scroll-content h-full w-full overflow-y-auto rounded-2xl bg-gray-100 p-4 dark:bg-zinc-900 md:p-7">
        {children}
      </div>
    </motion.div>
  );
}
