// RADimpression — Production (Shoot) service page.
// Built from the Figma frame "Production — service page (RAD mono)" in Rad_website.
// Colors, fonts and sizes come from the RAD mono theme (src/themes/rad); grey
// boxes are stand-ins for photos and video that are not in the design yet.

import type {ComponentType, SVGProps} from 'react';
import {VStack, HStack, Layout, LayoutContent} from '@astryxdesign/core/Layout';
import {Grid, GridSpan} from '@astryxdesign/core/Grid';
import {Text, Heading} from '@astryxdesign/core/Text';
import {Button} from '@astryxdesign/core/Button';
import {Icon} from '@astryxdesign/core/Icon';
import {Token} from '@astryxdesign/core/Token';
import {Divider} from '@astryxdesign/core/Divider';
import {Link} from '@astryxdesign/core/Link';
import {Tooltip} from '@astryxdesign/core/Tooltip';
import {Theme} from '@astryxdesign/core/theme';
import {AspectRatio} from '@astryxdesign/core/AspectRatio';
import {Section} from '@astryxdesign/core/Section';
import {Card} from '@astryxdesign/core/Card';
import {rtlStyles} from '@astryxdesign/core/utils';
import {
  ArrowRightIcon,
  CameraIcon,
  CubeIcon,
  MagnifyingGlassIcon,
  PlayIcon,
  PresentationChartLineIcon,
} from '@heroicons/react/24/outline';
import {themes, defaultThemeSlug} from '../../astryx-themes.js';

const CONTACT_EMAIL = 'connect@radimpression.com';
const PLAN_A_SHOOT = `mailto:${CONTACT_EMAIL}?subject=Plan%20a%20shoot`;

type IconComponent = ComponentType<SVGProps<SVGSVGElement>>;

// Filled dot on the process rail.
function RailDot(props: SVGProps<SVGSVGElement>) {
  return (
    <svg viewBox="0 0 14 14" aria-hidden="true" {...props}>
      <circle cx="7" cy="7" r="7" fill="currentColor" />
    </svg>
  );
}

function Arrow() {
  return (
    <Icon icon={ArrowRightIcon} size="sm" color="inherit" xstyle={rtlStyles.mirror} />
  );
}

function PlanButton({size = 'lg'}: {size?: 'md' | 'lg'}) {
  return (
    <Button
      label="Plan a shoot"
      variant="primary"
      size={size}
      href={PLAN_A_SHOOT}
      endContent={<Arrow />}
    />
  );
}

// A display heading with an Instrument Serif italic tail, e.g. "PLAN IT. SHOOT IT. Shape it."
function SplitHeading({
  level,
  type,
  lead,
  serif,
  id,
  justify,
  hasBreak = false,
}: {
  hasBreak?: boolean;
  level: 1 | 2;
  type: 'rad-hero' | 'rad-section' | 'rad-reels' | 'rad-cta';
  lead: string;
  serif: string;
  id?: string;
  justify?: 'start' | 'center';
}) {
  return (
    <Heading level={level} type={type} id={id} justify={justify}>
      {lead}
      {hasBreak ? <br /> : ' '}
      <Text type="rad-serif">{serif}</Text>
    </Heading>
  );
}

function SectionIntro({
  lead,
  serif,
  body,
  id,
}: {
  lead: string;
  serif: string;
  body: string;
  id?: string;
}) {
  return (
    <VStack gap={4}>
      <SplitHeading level={2} type="rad-section" lead={lead} serif={serif} id={id} />
      <Text type="rad-body">{body}</Text>
    </VStack>
  );
}

// ---------------------------------------------------------------- Nav

function Nav() {
  return (
    <Section variant="rad-nav">
      <HStack justify="between" align="center">
        <Text type="rad-brand">RADimpression</Text>
        <HStack gap={8} align="center">
          <Link href="#process">
            <Text type="rad-nav">Services</Text>
          </Link>
          <Link href="#work">
            <Text type="rad-nav">Work</Text>
          </Link>
          <Link href="#crew">
            <Text type="rad-nav">About</Text>
          </Link>
        </HStack>
        <PlanButton />
      </HStack>
    </Section>
  );
}

// ---------------------------------------------------------------- Hero

const SHOOT_TYPES = [
  'Product & tabletop',
  'Lifestyle & model shoots',
  'Brand films',
  'Corporate & team',
  'Interiors & locations',
  'Aerial / drone',
  'Podcast & webinar sets',
  'BTS',
];

function PlayButton({label, size = 'lg'}: {label: string; size?: 'md' | 'lg'}) {
  return (
    <Button
      label={label}
      variant="rad-play"
      size={size}
      isIconOnly
      icon={<Icon icon={PlayIcon} color="inherit" />}
    />
  );
}

function Hero() {
  return (
    <Section variant="rad-band">
      <VStack gap={10}>
        <SplitHeading
          level={1}
          type="rad-hero"
          lead="Our crew, our kit,"
          serif="your location."
          hasBreak
        />
        <HStack gap={10} align="end" justify="between" wrap="wrap">
          <VStack gap={6} maxWidth={520}>
            <Text type="rad-lead">
              Product, lifestyle and brand films shot by our own crew with our own
              kit, then edited, coloured and captioned in-house. Nothing gets lost
              between teams.
            </Text>
            <HStack gap={3}>
              <PlanButton />
              <Button
                label="See the work"
                variant="secondary"
                size="lg"
                href="#work"
                endContent={<Arrow />}
              />
            </HStack>
          </VStack>
          <HStack gap={2} wrap="wrap" justify="end" maxWidth={700}>
            {SHOOT_TYPES.map((type) => (
              <Token key={type} label={type} size="lg" />
            ))}
          </HStack>
        </HStack>
        <Card variant="rad-media" padding={0}>
          <AspectRatio ratio={1312 / 738}>
            <VStack height="100%" justify="between" padding={6}>
              <Text type="rad-meta">
                Production showreel — AIORA, Vista Lights, Basil Spaces
              </Text>
              <HStack justify="center">
                <PlayButton label="Play the production showreel" />
              </HStack>
              <HStack>
                <Token label="Showreel · sound on" size="sm" />
              </HStack>
            </VStack>
          </AspectRatio>
        </Card>
      </VStack>
    </Section>
  );
}

// ---------------------------------------------------------------- Process

const STEPS: {number: string; title: string; body: string; icon: IconComponent}[] = [
  {number: '01', title: 'Research', body: 'Based on the client brief and Brand requirement.', icon: MagnifyingGlassIcon},
  {number: '02', title: 'Pitch', body: 'Brand visual identity presentation and pricing.', icon: PresentationChartLineIcon},
  {number: '03', title: 'Shoot', body: 'Production on location, with our crew and kit.', icon: CameraIcon},
  {number: '04', title: 'Deliver', body: 'Finished raw/logged files.', icon: CubeIcon},
];

function Process() {
  return (
    <Section variant="rad-band">
      <VStack gap={10}>
        <SectionIntro
          id="process"
          lead="Plan it. Shoot it."
          serif="Shape it."
          body="Evidence over instinct. Every shoot starts with research and ends with assets cut for where they will be used."
        />
        <Grid columns={4} gap={0}>
          {STEPS.map((step) => (
            <VStack key={step.number} gap={8}>
              <HStack align="center">
                <Icon icon={RailDot} size="xsm" color="primary" />
                <StackItemRule />
              </HStack>
              <VStack gap={6} paddingInlineEnd={8}>
                <HStack justify="between" align="start">
                  <Text type="rad-numeral">{step.number}</Text>
                  <Icon icon={step.icon} size="lg" color="primary" />
                </HStack>
                <Heading level={3} type="rad-title">
                  {step.title}
                </Heading>
                <Text type="rad-small">{step.body}</Text>
              </VStack>
            </VStack>
          ))}
        </Grid>
      </VStack>
    </Section>
  );
}

// The rail line that runs from one step's dot to the next.
function StackItemRule() {
  return (
    <VStack width="100%">
      <Divider variant="strong" />
    </VStack>
  );
}

// ---------------------------------------------------------------- Crew

// Widths and heights of the six silhouettes as drawn in Figma (they sit edge to edge).
const CREW: {role: string; src: string; width: number}[] = [
  {role: 'Director & producer', src: '/crew/crew-1.svg', width: 278},
  {role: 'Director of photography', src: '/crew/crew-2.svg', width: 200},
  {role: 'Gaffer', src: '/crew/crew-3.svg', width: 208},
  {role: 'Sound recordist', src: '/crew/crew-4.svg', width: 198},
  {role: 'Stylist & art', src: '/crew/crew-5.svg', width: 179},
  {role: 'Editor & colourist', src: '/crew/crew-6.svg', width: 248},
];
const CREW_TOTAL = CREW.reduce((sum, member) => sum + member.width, 0);

function Crew() {
  return (
    <Section variant="rad-band">
      <VStack gap={10}>
        <SectionIntro
          id="crew"
          lead="Our own crew."
          serif="One team on set."
          body="Shoots, edits and colour happen in-house, so nothing gets lost between teams. One producer owns your shoot from brief to delivery."
        />
        <Text type="rad-hint" justify="center" display="block">
          Hover over the crew to meet them.
        </Text>
        <HStack align="end">
          {CREW.map((member) => (
            <Tooltip
              key={member.role}
              content={`${member.role} · [Name]`}
              hasHoverIndication={false}>
              <img
                src={member.src}
                alt={member.role}
                tabIndex={0}
                style={{width: `${(member.width / CREW_TOTAL) * 100 + 0.1}%`, height: 'auto', display: 'block', marginInlineEnd: '-0.1%'}}
              />
            </Tooltip>
          ))}
        </HStack>
      </VStack>
    </Section>
  );
}

// ---------------------------------------------------------------- Kit

const KIT_SLOTS = ['Cameras', 'Lighting', 'Audio', 'Showroom', 'Store', 'Office'];

function Kit() {
  return (
    <Section variant="rad-band">
      <VStack gap={10}>
        <SectionIntro
          lead="We bring the kit."
          serif="You bring the place."
          body="Our cameras, lights and audio, set up wherever your product lives: a showroom, a store, an office or a home."
        />
        <Grid columns={6} gap={4}>
          {KIT_SLOTS.map((slot) => (
            <Card key={slot} variant="rad-media" padding={0}>
              <AspectRatio ratio={224 / 264}>
                <img alt={`${slot} — photo to come`} src={EMPTY_IMAGE} />
              </AspectRatio>
            </Card>
          ))}
        </Grid>
      </VStack>
    </Section>
  );
}

// Transparent 1×1 image: keeps the grey placeholder box while photos are missing.
const EMPTY_IMAGE =
  'data:image/gif;base64,R0lGODlhAQABAAAAACH5BAEKAAEALAAAAAABAAEAAAICTAEAOw==';

// ---------------------------------------------------------------- Reels

const BUYERS = [
  {number: '01', title: 'Trade partner', who: 'For architects, designers and hotels', cta: 'DM “PROJECT”'},
  {number: '02', title: 'Curated range', who: 'For homeowners', cta: 'Book a showroom visit'},
  {number: '03', title: 'Statement pieces', who: 'For design-led buyers', cta: 'DM to order'},
];

const MOODS = [
  {name: 'Gemstone Night', feel: 'High energy, after dark'},
  {name: 'Cozy Christmas', feel: 'Slower, warm, festive'},
];

function ReelTile({mood, cta}: {mood: string; cta: string}) {
  return (
    <Card variant="rad-media" padding={0}>
      <AspectRatio ratio={236 / 356}>
        <VStack height="100%" justify="between" padding={3}>
          <HStack justify="between" align="center">
            <Token label={mood.toUpperCase()} size="sm" />
            <Text type="rad-eyebrow">9:16 · 4K</Text>
          </HStack>
          <HStack justify="center">
            <PlayButton label={`Play ${mood} reel: ${cta}`} size="md" />
          </HStack>
          <Text weight="semibold">{cta}</Text>
        </VStack>
      </AspectRatio>
    </Card>
  );
}

function Reels() {
  return (
    <Section variant="rad-paper">
      <VStack gap={10}>
        <VStack gap={4}>
          <SplitHeading level={2} type="rad-reels" lead="Six reels," serif="two moods." />
          <Text type="rad-body">
            One showroom shoot, cut for three kinds of buyer. Each reel has its own
            caption, call to action and target metric.
          </Text>
        </VStack>
        <Grid columns={10} columnGap={6} rowGap={6}>
          <GridSpan columns={4}>
            <VStack gap={4}>
              <VStack gap={2}>
                <Text weight="semibold">Format</Text>
                <Text type="rad-small">6 vertical reels in 4K, with on-screen product captions</Text>
              </VStack>
              <Divider variant="strong" />
              <VStack gap={2}>
                <Text weight="semibold">Two moods</Text>
                <Text type="rad-small">Gemstone Night and Cozy Christmas, three reels each</Text>
              </VStack>
            </VStack>
          </GridSpan>
          {BUYERS.map((buyer) => (
            <GridSpan key={buyer.number} columns={2}>
              <VStack gap={2} hAlign="start">
                <Text type="rad-meta">{buyer.number}</Text>
                <Heading level={3} type="rad-card">
                  {buyer.title}
                </Heading>
                <Text type="rad-meta">{buyer.who}</Text>
                <Token label={buyer.cta} size="md" />
              </VStack>
            </GridSpan>
          ))}
          {MOODS.map((mood) => (
            <MoodRow key={mood.name} name={mood.name} feel={mood.feel} />
          ))}
        </Grid>
      </VStack>
    </Section>
  );
}

function MoodRow({name, feel}: {name: string; feel: string}) {
  return (
    <>
      <GridSpan columns={4}>
        <VStack gap={1} hAlign="end">
          <Text type="rad-mood">{name}</Text>
          <Text type="rad-meta">{feel}</Text>
          <Text type="rad-eyebrow">3 reels</Text>
        </VStack>
      </GridSpan>
      {BUYERS.map((buyer) => (
        <GridSpan key={buyer.number} columns={2}>
          <ReelTile mood={name} cta={buyer.cta} />
        </GridSpan>
      ))}
    </>
  );
}

// ---------------------------------------------------------------- Portfolio (dark band)

function WorkCard({title, ratio}: {title: string; ratio: number}) {
  return (
    <VStack gap={3}>
      <Card variant="rad-media" padding={0}>
        <AspectRatio ratio={ratio}>
          <img alt={`${title} — work sample to come`} src={EMPTY_IMAGE} />
        </AspectRatio>
      </Card>
      <Heading level={3} type="rad-card">
        {title}
      </Heading>
    </VStack>
  );
}

function Portfolio() {
  return (
    <Theme theme={themes[defaultThemeSlug]} mode="dark">
      <Section variant="rad-band">
        <VStack gap={10}>
          <SplitHeading
            level={2}
            type="rad-section"
            id="work"
            lead="Shot by us."
            serif="Live on client sites."
          />
          <Grid columns={2} gap={4}>
            <WorkCard title="Product & Tabletop" ratio={640 / 420} />
            <WorkCard title="Lifestyle & Modelshoot" ratio={640 / 420} />
          </Grid>
          <Grid columns={4} gap={6}>
            <WorkCard title="Brand Films" ratio={310 / 420} />
            <WorkCard title="Corporate & Teams" ratio={310 / 420} />
            <WorkCard title="Interiors & locations" ratio={310 / 420} />
            <WorkCard title="Aerial / Drone" ratio={310 / 420} />
          </Grid>
          <HStack justify="end">
            <Button
              label="See all work"
              variant="secondary"
              size="md"
              href="#work"
              endContent={<Arrow />}
            />
          </HStack>
        </VStack>
      </Section>
    </Theme>
  );
}

// ---------------------------------------------------------------- Call to action + footer

function CallToAction() {
  return (
    <Section variant="rad-cta">
      <VStack gap={10}>
        <Divider variant="strong" />
        <VStack gap={4} hAlign="center">
          <Text type="rad-meta">(07) Let’s talk</Text>
          <SplitHeading
            level={2}
            type="rad-cta"
            lead="Let’s make something"
            serif="people stop for."
            justify="center"
            hasBreak
          />
        </VStack>
        <HStack justify="between" align="center" wrap="wrap" gap={4}>
          <Text type="rad-nav" color="secondary">
            <Link href={`mailto:${CONTACT_EMAIL}`}>{CONTACT_EMAIL}</Link>
            {'  ·  '}
            <Link href="tel:+917666232291">+91 76662 32291</Link>
            {'  ·  '}Mumbai, India
          </Text>
          <PlanButton size="md" />
        </HStack>
      </VStack>
    </Section>
  );
}

function Footer() {
  return (
    <Section variant="rad-footer">
      <VStack gap={6}>
        <Divider variant="strong" />
        <HStack justify="between">
          <Text type="rad-meta">RADimpression — Production</Text>
          <Text type="rad-meta">Strategy · Media · Communication</Text>
          <Text type="rad-meta">© 2026</Text>
        </HStack>
      </VStack>
    </Section>
  );
}

export default function ProductionPage() {
  return (
    <Layout
      content={
        <LayoutContent role="main" padding={0} isScrollable={false}>
          <VStack gap={0}>
            <Nav />
            <Hero />
            <Process />
            <Crew />
            <Kit />
            <Reels />
            <Portfolio />
            <CallToAction />
            <Footer />
          </VStack>
        </LayoutContent>
      }
    />
  );
}
