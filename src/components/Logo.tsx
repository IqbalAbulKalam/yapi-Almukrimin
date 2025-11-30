import Image from "next/image";

const Logo = ({ className, ...props }: { className?: string }) => (
  <Image
    src="https://picsum.photos/seed/logo/50/50"
    alt="Yapic Al-Mukrimin Logo"
    width={50}
    height={50}
    className={className}
    {...props}
  />
);

export default Logo;
