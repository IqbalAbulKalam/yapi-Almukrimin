import Image from 'next/image';

const Logo = ({ className, ...props }: { className?: string }) => (
  <Image
    src="/logo.png"
    alt="Yapic Al-Mukrimin Logo"
    width={50}
    height={50}
    className={className}
    unoptimized
    {...props}
  />
);

export default Logo;
