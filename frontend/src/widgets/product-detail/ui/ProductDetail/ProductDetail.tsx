import { useEffect, useId, useState } from 'react';

import { useMeta } from '@/entities/meta';
import { useProduct } from '@/entities/product';
import { useT } from '@/shared/i18n';
import { usePendingIndicator } from '@/shared/lib';
import { Alert, Dialog } from '@/shared/ui';

import { DetailContent } from './DetailContent';
import { DetailSkeleton } from './DetailSkeleton';

export interface ProductDetailProps {
  productId: string | null;
  onClose: () => void;
}

interface DetailBodyProps {
  productId: string;
  titleId: string;
  onClose: () => void;
}

function DetailBody({ productId, titleId, onClose }: DetailBodyProps) {
  const t = useT();
  const product = useProduct(productId);
  const meta = useMeta();
  const showSkeleton = usePendingIndicator(product.isPending || meta.isPending);
  const notFound = product.error?.isClientError === true;

  useEffect(() => {
    if (notFound) onClose();
  }, [notFound, onClose]);

  if (product.isError || meta.isError) {
    return (
      <div className="sm:pr-64 flex flex-col gap-16 p-24">
        <h2
          id={titleId}
          className="sr-only"
        >
          {t('common.loadFailed')}
        </h2>
        {!notFound && (
          <Alert
            tone="danger"
            text={t('common.loadFailed')}
            action={{
              label: t('common.retry'),
              onClick: () => {
                if (product.isError) void product.refetch();
                if (meta.isError) void meta.refetch();
              },
            }}
          />
        )}
      </div>
    );
  }

  if (!product.data || !meta.data || showSkeleton) {
    return (
      <DetailSkeleton
        titleId={titleId}
        withOptions={product.data ? product.data.category === 'PIZZA' : true}
        visible={showSkeleton}
      />
    );
  }

  return (
    <DetailContent
      product={product.data}
      pizza={meta.data.pizza}
      titleId={titleId}
      onClose={onClose}
    />
  );
}

export function ProductDetail({ productId, onClose }: ProductDetailProps) {
  const titleId = useId();
  const [previousId, setPreviousId] = useState(productId);
  const [shown, setShown] = useState(productId === null ? null : { id: productId, session: 0 });
  if (productId !== previousId) {
    setPreviousId(productId);
    if (productId !== null) setShown({ id: productId, session: (shown?.session ?? 0) + 1 });
  }

  return (
    <Dialog
      open={productId !== null}
      onClose={onClose}
      size="lg"
      aria-labelledby={titleId}
    >
      {shown && (
        <DetailBody
          key={`${shown.id}:${shown.session}`}
          productId={shown.id}
          titleId={titleId}
          onClose={onClose}
        />
      )}
    </Dialog>
  );
}
