import { cacheLife } from 'next/cache';
import { API_ROUTE } from '@/constant/api-route';
import { grabData } from '@/utilities/http';
import Paper from '@/components/common/paper/Paper';
import TableDetail from '@/components/common/table-detail/TableDetail';
import Box from '@mui/material/Box';
import { cache } from 'react';
import Section from '@/components/common/paper/Section';
import { BREADCRUMBS } from '@/constant/breadcrumb';
import { notFound } from 'next/navigation';
import { IChasmResponse } from '@/model/response/chasm';
import { getStaticParams } from '@/utilities/static';
import SimpleImage from '@/components/common/SimpleImage';
import DetailGrid from '@/components/common/detail-grid/DetailGrid';

interface ChasmIngredientDetailProps {
  params: Promise<{ id: string }>
}

const grabDetail = cache(async (id: string) => await grabData<IChasmResponse['ingredient-complete'] | null>(API_ROUTE.CHASM.INGREDIENT.ID(id)));

export async function generateMetadata(props: ChasmIngredientDetailProps) {
  const post = await grabDetail((await props.params).id);
  if (!post.data) return { title: 'Not Found - Data Reservoir' };
  return {
    title: `Chasm Ingredient - ${post.data.name} - Data Reservoir`
  };
}

export default async function ChasmIngredientDetail(props: ChasmIngredientDetailProps) {
  'use cache';
  cacheLife('days');
  const { id } = await props.params;
  const { data } = await grabDetail(id);
  if (!data) return notFound();

  return (
    <Section name={data.name} variant='h4' className='flex flex-col gap-3' breadcrumbs={[...BREADCRUMBS['chasm-ingredient-detail'], { label: data.name }]}>
      <Paper className='w-full flex justify-center py-5'>
        <Box className='w-50 h-50 relative items-center object-center'>
          <SimpleImage src={data.image} alt={data.name} unoptimized />
        </Box>
      </Paper>

      <Section variant='h6' name='Information'>
        <TableDetail data={{
          ID: data.id,
          Name: data.name,
          Rarity: data.rarity,
          Description: data.description,
          "Alternate Description": data.descriptionAlt,
        }} />
      </Section>

      {data.usage.length > 0 && (
        <DetailGrid name='Used In' data={data.usage.map((cooking) => ({
          id: cooking.id,
          image: cooking.image,
          title: cooking.name,
          quantity: cooking.quantity,
          link: `/chasm/cooking/${cooking.id}`
        }))} />
      )}
    </Section>
  );
}
