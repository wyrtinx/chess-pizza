import type { ComponentProps } from 'react';

import { NavLink as RouterNavLink } from 'react-router';

import { cn } from '../../lib';

export interface NavLinkProps extends Omit<ComponentProps<'a'>, 'href' | 'children'> {
  href: string;
  label: string;
  end?: boolean;
}

export function NavLink({ href, label, end = false, className, ...props }: NavLinkProps) {
  return (
    <RouterNavLink
      to={href}
      end={end}
      className={cn(
        'group inline-flex flex-col gap-2 rounded-sm pt-4 outline-none focus-visible:shadow-focus-ring',
        className,
      )}
      {...props}
    >
      {({ isActive }) => (
        <>
          <span className="grid whitespace-nowrap">
            <span
              className={cn(
                'col-start-1 row-start-1',
                isActive ?
                  'text-label-m text-primary'
                : 'text-label-nav text-body group-hover:text-primary',
              )}
            >
              {label}
            </span>
            {/* Invisible bold copy reserves the active width, so neighbours never shift */}
            <span
              aria-hidden
              className="invisible col-start-1 row-start-1 text-label-m"
            >
              {label}
            </span>
          </span>
          {/* 3 px underline as a top border: no 3 px spacing token; border/accent = bg/accent */}
          <span
            className={cn(
              'h-0 rounded-full border-t-3',
              isActive ? 'border-accent' : 'border-transparent group-hover:border-subtle',
            )}
          />
        </>
      )}
    </RouterNavLink>
  );
}
