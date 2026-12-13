import type { ReactNode } from 'react';

import { BagIcon } from '@/shared/assets/icons';
import { useT } from '@/shared/i18n';
import { Button, QtyStepper, Skeleton } from '@/shared/ui';

import { DetailLayout } from './DetailLayout';

interface DetailSkeletonProps {
  titleId: string;
  withOptions: boolean;
  visible: boolean;
}

const CHIP_WIDTHS = ['30%', '38%', '32%', '28%', '34%', '26%'];

function OptionSkeleton({ children }: { children: ReactNode }) {
  return (
    <div className="flex flex-col gap-8">
      <div className="flex items-center text-label-xs">
        <Skeleton
          shape="text"
          width="18%"
        />{' '}
      </div>
      {children}
    </div>
  );
}

function SegmentedSkeleton() {
  return (
    <div className="animate-skeleton rounded-md bg-surface-2 p-control-seg-track-pad-md">
      <div className="py-control-seg-pad-y-md text-label-s"> </div>
    </div>
  );
}

export function DetailSkeleton({ titleId, withOptions, visible }: DetailSkeletonProps) {
  const t = useT();

  return (
    <DetailLayout
      hidden={!visible}
      desktopMedia={
        <Skeleton
          shape="rect"
          className="size-full rounded-none"
        />
      }
      mobileMedia={
        <Skeleton
          shape="rect"
          className="aspect-4/3 w-full rounded-lg"
        />
      }
      info={
        <>
          <h2
            id={titleId}
            className="sr-only"
          >
            {t('common.loading')}
          </h2>
          <div
            aria-hidden
            className="flex flex-col gap-12 sm:pr-40"
          >
            <div className="flex items-center font-heading text-h3">
              <Skeleton
                shape="text"
                width="60%"
              />{' '}
            </div>
            <div className="flex items-center text-body-s">
              <Skeleton
                shape="text"
                width="85%"
              />{' '}
            </div>
          </div>
          {withOptions && (
            <div
              aria-hidden
              className="flex flex-col gap-16"
            >
              <OptionSkeleton>
                <SegmentedSkeleton />
              </OptionSkeleton>
              <OptionSkeleton>
                <SegmentedSkeleton />
              </OptionSkeleton>
              <OptionSkeleton>
                <div className="flex flex-wrap gap-8">
                  {CHIP_WIDTHS.map((width) => (
                    <div
                      key={width}
                      className="animate-skeleton rounded-md border border-transparent bg-surface-2 py-8 text-label-s"
                      style={{ width }}
                    >
                      {' '}
                    </div>
                  ))}
                </div>
              </OptionSkeleton>
            </div>
          )}
        </>
      }
      footer={
        <>
          <div
            aria-hidden
            className="animate-skeleton rounded-md bg-surface-2"
          >
            <QtyStepper
              qty={1}
              size="md"
              tone="bordered"
              onDec={() => undefined}
              onInc={() => undefined}
              className="invisible"
            />
          </div>
          <Button
            variant="primary"
            size="lg"
            icon={BagIcon}
            label={t('productDetail.addToCart')}
            disabled
            className="flex-1"
          />
        </>
      }
    />
  );
}
