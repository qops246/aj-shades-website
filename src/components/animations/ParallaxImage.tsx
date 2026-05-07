'use client';

import React, { useRef } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';
import Image from 'next/image';

interface ParallaxImageProps {
  src: string;
  alt: string;
  className?: string;
  speed?: number;
  priority?: boolean;
  fill?: boolean;
  objectFit?: 'cover' | 'contain' | 'fill';
  objectPosition?: string;
}

export default function ParallaxImage({
  src,
  alt,
  className = '',
  speed = 0.5,
  priority = false,
  fill = true,
  objectFit = 'cover',
  objectPosition = 'center',
}: ParallaxImageProps) {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ['start end', 'end start'],
  });

  const range = speed * 100;
  const y = useTransform(scrollYProgress, [0, 1], [range, -range]);

  return (
    <motion.div
      ref={ref}
      style={{ y }}
      className={`relative overflow-hidden ${className}`}
    >
      {fill ? (
        <Image
          src={src}
          alt={alt}
          fill
          className={`object-${objectFit} object-${objectPosition}`}
          priority={priority}
          quality={85}
          sizes="(max-width: 640px) 100vw, (max-width: 1024px) 100vw, 100vw"
        />
      ) : (
        <Image
          src={src}
          alt={alt}
          width={1920}
          height={1080}
          priority={priority}
          quality={85}
          className={`w-full h-full object-${objectFit}`}
          sizes="(max-width: 640px) 100vw, (max-width: 1024px) 100vw, 100vw"
        />
      )}
    </motion.div>
  );
}
