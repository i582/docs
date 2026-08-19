'use client';
import dynamic from 'next/dynamic';
import { RootProvider } from 'fumadocs-ui/provider/next';
import type { SharedProps } from 'fumadocs-ui/components/dialog/search';
import type { ReactNode } from 'react';
import type { QuickJumpPage } from '@/components/search';

// Search is available globally, but most page visits never open the dialog.
// Keep its client bundle out of the initial page load.
const DefaultSearchDialog = dynamic(() => import('@/components/search'), {
  ssr: false,
});

export function Provider({
  children,
  quickJumpPages,
}: {
  children: ReactNode;
  quickJumpPages: QuickJumpPage[];
}) {
  if (process.env.NEXT_BUILD_TYPE === 'cloudflare') {
    return (
      <RootProvider
        search={{
          SearchDialog: (props: SharedProps) => (
            <DefaultSearchDialog {...props} quickJumpPages={quickJumpPages} />
          ),
        }}
      >
        {children}
      </RootProvider>
    );
  }

  return <RootProvider search={{ enabled: false }}>{children}</RootProvider>;
}
