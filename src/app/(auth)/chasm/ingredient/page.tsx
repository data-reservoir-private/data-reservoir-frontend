import { Metadata } from 'next';
import { cacheLife } from 'next/cache';
import { API_ROUTE } from '@/constant/api-route';
import { BREADCRUMBS } from '@/constant/breadcrumb';
import Section from '@/components/common/paper/Section';
import SimpleGrid from '@/components/common/simple-grid/SimpleGrid';
import { IChasmResponse } from '@/model/response/chasm';
import { grabData } from '@/utilities/http';

export const metadata: Metadata = {
  title: 'Chasm Ingredient - Data Reservoir'
};

export default async function ChasmIngredient() {
  'use cache';
  cacheLife('days');
  const { data } = await grabData<IChasmResponse['ingredient'][]>(API_ROUTE.CHASM.INGREDIENT.BASE, {
    pageSize: 0,
  });

  return (
    <Section name='Chasm Ingredient' variant='h4' breadcrumbs={BREADCRUMBS['chasm-ingredient']}>
      <SimpleGrid data={data} link='/chasm/ingredient' unoptimizedImage />
    </Section>
  );
}
