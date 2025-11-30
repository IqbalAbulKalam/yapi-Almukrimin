import Image from 'next/image';

const Logo = ({ className, ...props }: { className?: string }) => (
  <Image
    src="https://i.ibb.co/6gZ3Wd9/logo.png"
    alt="Logo Yapic Al-Mukrimin"
    width={120}
    height={120}
    className={className}
    {...props}
  />
);

export default Logo;
