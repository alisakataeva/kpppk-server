import * as React from 'react';
import { cn } from '@/lib/utils';

export interface LoaderProps extends React.SVGProps<SVGSVGElement> {
  size?: number;
  text?: string;
}

export function Loader({ size = 40, text = 'Загрузка…', className, ...props }: LoaderProps) {
  return (
    <div className={cn('flex flex-col items-center justify-center w-full pt-24', className)}>
      <svg
        width={size}
        height={size}
        viewBox="0 0 24 24"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        className="w-auto h-auto text-primary"
        {...props}
      >
        <path
          d="M12 4a8 8 0 00-8 8 8 8 0 008 8 8 8 0 008-8 8 8 0 00-8-8zM12 2a10 10 0 100 20 10 10 0 000-20z"
          stroke="currentColor"
          strokeWidth="2.5"
          strokeLinecap="round"
          className="animate-spin"
        />
      </svg>
      <p className="mt-4 text-sm text-gray-500">{text}</p>
    </div>
  );
}
