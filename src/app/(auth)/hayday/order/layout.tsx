import Section from '@/components/common/paper/Section';
import { BREADCRUMBS } from '@/constant/breadcrumb';

export default function HaydayOrderLayout(props: LayoutProps<'/hayday/order'>) {
  return (
    <Section name='Hayday Orders' variant='h4' breadcrumbs={BREADCRUMBS['hayday-order']}>
      {props.children}

      <Section name='Summary' variant='h6' caption='Smaller number on XP and coin cards are revenue without accounting event or ad bonus'>
        {props.summary}
      </Section>

      {props.monthly}
      {props.weekly}
      {props.daily}

      <Section name='Distribution' variant='h6' caption='Only pure revenue'>
        {props.distribution}
      </Section>

      <Section name='Clients' variant='h6' caption='Smaller and transluscent number is revenue without accounting event or ad bonus'>
        {props.client}
      </Section>

      <Section name='Top 10 Orders' variant='h6' caption='Value in brackets is revenue without accounting event or ad bonus'>
        {props.valuable}
      </Section>

      <Section name='Composition' variant='h6' caption='Essentials used inside the order. Large number is combination of two smaller numbers, which are quantity used for order and quantity to produce another essential.'>
        {props.composition}
      </Section>

      <Section name='Top 50 Products' variant='h6'>
        {props.product}
      </Section>

      {props.level}
    </Section>
  );
}
