'use client';

import type {ReactNode} from 'react';
import {Theme} from '@astryxdesign/core/theme';
import {sheetTheme} from '@/theme/sheet.js';

export function Providers({children}: {children: ReactNode}) {
  return (
    <Theme theme={sheetTheme} mode="light">
      {children}
    </Theme>
  );
}
