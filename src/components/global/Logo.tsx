import Link from 'next/link';
import Image from 'next/image';
import clsx from 'clsx';

interface LogoProps {
    className?: string;
    imageClassName?: string;
    style?: React.CSSProperties;
    variant?: 'navbar' | 'footer';
}

export default function Logo({ className, imageClassName, style, variant = 'navbar' }: LogoProps) {
    const isFooter = variant === 'footer';
    const logoSrc = '/brand-logo-v3.png';
    const altText = "NexaCore IT Solutions";

    return (
        <Link href="/" className={clsx("flex items-center z-50", className)}>
            <div className={clsx(
                "flex items-center justify-start shrink-0",
                isFooter ? "h-16" : "h-[64px]"
            )}>
                <Image
                    src={logoSrc}
                    alt={altText}
                    width={508}
                    height={135}
                    className="h-full w-auto object-contain object-left drop-shadow-sm"
                    priority
                />
            </div>
        </Link>
    );
}

