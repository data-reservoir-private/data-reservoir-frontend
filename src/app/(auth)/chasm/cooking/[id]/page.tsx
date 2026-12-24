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
import Grid from '@mui/material/Grid';
import Typography from '@mui/material/Typography';

interface ChasmCookingDetailProps {
  params: Promise<{ id: string }>
}

const grabDetail = cache(async (id: string) => await grabData<IChasmResponse['cooking-complete'] | null>(API_ROUTE.CHASM.COOKING.ID(id)));

export async function generateMetadata(props: ChasmCookingDetailProps) {
  const post = await grabDetail((await props.params).id);
  if (!post.data) return { title: 'Not Found - Data Reservoir' };
  return {
    title: `Chasm Cooking - ${post.data.name} - Data Reservoir`
  };
}

export default async function ChasmCookingDetail(props: ChasmCookingDetailProps) {
  'use cache';
  cacheLife('days');
  const { id } = await props.params;
  const { data } = await grabDetail(id);
  if (!data) return notFound();

  return (
    <Section name={data.name} variant='h4' className='flex flex-col gap-3' breadcrumbs={[...BREADCRUMBS['chasm-cooking-detail'], { label: data.name }]}>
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
          Category: data.category,
          Version: data.version,
        }} />
      </Section>

      {data.specialty && (
        <Section variant='h6' name='Specialty'>
          <Paper className='flex flex-col sm:flex-row gap-4 p-4'>
            <Box className='w-32 h-32 shrink-0 relative'>
              <SimpleImage src={data.specialty.image} alt={data.specialty.name} unoptimized />
            </Box>
            <Box className='grow'>
              <TableDetail data={{
                Name: data.specialty.name,
                Description: data.specialty.description,
                Effect: data.specialty.effect,
                Version: data.specialty.version,
              }} />
            </Box>
          </Paper>
        </Section>
      )}

      {data.quality.length > 0 && (
        <Section variant='h6' name='Quality'>
          <Grid container columns={{ xs: 1, md: 3 }} spacing={'.5rem'}>
            {data.quality.map((quality) => (
              <Grid size={1} key={quality.quality}>
                <Paper className='h-full p-4 flex flex-col gap-2'>
                  <Typography fontWeight='bold'>Quality {quality.quality}</Typography>
                  <Typography>{quality.effect}</Typography>
                  <Typography variant='body2' className='text-white/70'>{quality.description}</Typography>
                </Paper>
              </Grid>
            ))}
          </Grid>
        </Section>
      )}

      {data.recipe.length > 0 && (
        <DetailGrid name='Recipe' data={data.recipe.map((ingredient) => ({
          id: ingredient.id,
          image: ingredient.image,
          title: ingredient.name,
          quantity: ingredient.quantity,
          link: `/chasm/ingredient/${ingredient.id}`
        }))} />
      )}
    </Section>
  );
}
