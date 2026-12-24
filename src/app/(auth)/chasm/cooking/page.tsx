import { Metadata } from 'next';
import { cacheLife } from 'next/cache';
import { API_ROUTE } from '@/constant/api-route';
import { BREADCRUMBS } from '@/constant/breadcrumb';
import Section from '@/components/common/paper/Section';
import SimpleGrid from '@/components/common/simple-grid/SimpleGrid';
import { IChasmResponse } from '@/model/response/chasm';
import { grabData } from '@/utilities/http';

export const metadata: Metadata = {
  title: 'Chasm Cooking - Data Reservoir'
};

export default async function ChasmCooking() {
  'use cache';
  cacheLife('days');
  const { data } = await grabData<IChasmResponse['cooking'][]>(API_ROUTE.CHASM.COOKING.BASE, {
    pageSize: 0,
  });

  return (
    <Section name='Chasm Cooking' variant='h4' breadcrumbs={BREADCRUMBS['chasm-cooking']}>
      <SimpleGrid data={data} link='/chasm/cooking' unoptimizedImage />
    </Section>
  );
}
