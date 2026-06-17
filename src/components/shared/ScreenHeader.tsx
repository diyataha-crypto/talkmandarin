import type { ReactNode } from 'react';
import { Button } from './Button';
import { useLanguage } from '../../i18n/LanguageContext';

interface ScreenHeaderProps {
  title: string;
  onBack: () => void;
  children?: ReactNode;
}

/** Shared header for secondary screens: back button, centered title, optional trailing controls. */
export function ScreenHeader({ title, onBack, children }: ScreenHeaderProps) {
  const { t } = useLanguage();
  return (
    <div className="flex w-full max-w-2xl items-center justify-between gap-3">
      <Button color="ghost" onClick={onBack}>
        {t('back')}
      </Button>
      <h1 className="flex-1 text-center font-display text-xl font-extrabold text-tm-ink sm:text-2xl">{title}</h1>
      <div className="flex min-w-[44px] justify-end">{children}</div>
    </div>
  );
}
