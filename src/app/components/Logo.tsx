import Image from 'next/image';
import logo from '@/assets/logo.png';

interface LogoProps {
    className?: string;
    alt?: string;
    width?: number;
    height?: number;
}

export default function Logo({
    className = 'h-8 w-8',
    alt = 'Lunas Tax Group logo',
    width = 32,
    height = 32,
}: LogoProps) {
  return (
    <Image
    src={logo}
    alt={alt}
    width={width}
    height={height}
    className={className}
    />
  );
}
