'use client';
import { usePathname } from 'next/navigation';
import type { ReactNode } from 'react';

export function SiteFrame({
  children,
  header,
  footer,
  privacy,
}: {
  children: ReactNode;
  header: ReactNode;
  footer: ReactNode;
  privacy: ReactNode;
}) {
  const pathname = usePathname().replace(/\/$/, '');
  const watching = pathname === '/webinar-watch';
  const customFrame = watching || pathname === '';
  return (
    <>
      {!customFrame && header}
      {children}
      {!customFrame && footer}
      {!watching && privacy}
    </>
  );
}
