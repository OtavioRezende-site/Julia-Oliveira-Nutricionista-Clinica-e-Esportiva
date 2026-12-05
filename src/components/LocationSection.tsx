import { useState } from 'react';
import { ArrowUpRight, MapPin } from 'lucide-react';
import { CONTACT_CONFIG, getWhatsAppAnchorProps } from '../config/contact';
import { GoogleMapsIcon } from './GoogleMapsIcon';
import { Reveal } from './Reveal';
import { WazeIcon } from './WazeIcon';
import { WhatsAppIcon } from './WhatsAppIcon';

type CityId = 'paulista' | 'olinda' | 'recife';

interface LocationCity {
  id: CityId;
  name: string;
  region: string;
  description: string;
  mapQuery: string;
}

const CITIES: LocationCity[] = [
  {
    id: 'paulista',
    name: 'Paulista',
    region: 'Paulista, PE',
    description:
      'Atendimento presencial em Paulista, na Região Metropolitana do Recife. O endereço exato é enviado após a confirmação do horário.',
    mapQuery: 'Paulista, Pernambuco, Brasil',
  },
  {
    id: 'olinda',
    name: 'Olinda',
    region: 'Olinda, PE',
    description:
      'Atendimento presencial em Olinda, com fácil acesso pela Região Metropolitana. O endereço completo é compartilhado no agendamento.',
    mapQuery: 'Olinda, Pernambuco, Brasil',
  },
  {
    id: 'recife',
    name: 'Recife',
    region: 'Recife, PE',
    description:
      'Atendimento presencial no Recife para consultas clínicas e esportivas. As orientações de chegada são enviadas diretamente pelo WhatsApp.',
    mapQuery: 'Recife, Pernambuco, Brasil',
  },
];

export function LocationSection() {
  const [selectedCityId, setSelectedCityId] = useState<CityId>('recife');

  const activeCity = CITIES.find((city) => city.id === selectedCityId) ?? CITIES[0];

  const embedUrl = `https://maps.google.com/maps?q=${encodeURIComponent(
    activeCity.mapQuery
  )}&t=&z=13&ie=UTF8&iwloc=&output=embed`;

  const googleMapsRouteUrl = `https://www.google.com/maps/dir/?api=1&destination=${encodeURIComponent(
    activeCity.mapQuery
  )}`;

  const wazeRouteUrl = `https://waze.com/ul?q=${encodeURIComponent(
    activeCity.mapQuery
  )}&navigate=yes`;

  return (
    <section
      id="localizacao"
      className="section-bg-location pt-32 pb-20 sm:pt-36 sm:pb-24 lg:pt-40 lg:pb-32"
    >
      <div className="mx-auto max-w-[1200px] px-5 sm:px-8">
        <div className="grid grid-cols-1 items-start gap-12 lg:grid-cols-12 lg:gap-14">
          {/* Left info & route actions */}
          <Reveal className="lg:col-span-5">
            <p className="text-sm font-medium text-[#3A5347]">Localização</p>
            <h2 className="mt-4 font-display text-[clamp(2rem,3.6vw,3rem)] font-medium leading-[1.12] tracking-[-0.015em] text-[#183528]">
              Onde acontecem os atendimentos
            </h2>
            <p className="mt-5 text-base leading-[1.7] text-[#34413A] sm:text-lg">
              Julia Oliveira realiza atendimentos presenciais em <strong>Paulista</strong>,{' '}
              <strong>Olinda</strong> e <strong>Recife</strong>, além de consultas{' '}
              <strong>on-line</strong>.
            </p>

            {/* City selector */}
            <div className="mt-8">
              <p className="mb-3 text-xs font-medium tracking-wide text-[#4B5850]">
                Selecione a cidade para visualizar no mapa e traçar a rota:
              </p>
              <div
                role="tablist"
                aria-label="Cidades de atendimento presencial"
                className="grid grid-cols-3 gap-2 rounded-2xl border border-[#D8CEBE] bg-[#F9F7F2] p-1.5"
              >
                {CITIES.map((city) => {
                  const isActive = city.id === selectedCityId;
                  return (
                    <button
                      key={city.id}
                      type="button"
                      role="tab"
                      aria-selected={isActive}
                      onClick={() => setSelectedCityId(city.id)}
                      className={`min-h-[44px] rounded-xl px-3 py-2 text-sm font-medium transition-colors duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#183528] ${
                        isActive
                          ? 'bg-[#183528] text-[#F9F7F2]'
                          : 'text-[#34413A] hover:bg-[#EFEAE0] hover:text-[#183528]'
                      }`}
                    >
                      {city.name}
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Selected city summary */}
            <div className="mt-6 rounded-2xl border border-[#D8CEBE] bg-[#F9F7F2] p-6">
              <div className="flex items-center gap-2 text-sm font-semibold text-[#183528]">
                <MapPin className="h-4 w-4 shrink-0 text-[#3A5347]" aria-hidden="true" />
                <span>{activeCity.region}</span>
              </div>
              <p className="mt-2.5 text-sm leading-[1.7] text-[#34413A]">
                {activeCity.description}
              </p>

              <div className="mt-5 border-t border-[#D8CEBE] pt-4">
                <a
                  {...getWhatsAppAnchorProps(
                    `Olá, Julia! Gostaria de consultar os horários e o endereço para atendimento presencial em ${activeCity.name}.`
                  )}
                  className="inline-flex min-h-[40px] items-center gap-2 text-sm font-semibold text-[#183528] underline decoration-[#C6B89E] underline-offset-4 transition-colors hover:decoration-[#183528] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#183528] rounded-sm"
                >
                  <WhatsAppIcon className="h-4 w-4 shrink-0 text-[#3A5347]" />
                  <span>Solicitar endereço em {activeCity.name}</span>
                  <ArrowUpRight className="h-4 w-4 shrink-0" aria-hidden="true" />
                </a>
                <p className="mt-1 text-xs text-[#4B5850]">{CONTACT_CONFIG.whatsappNotice}</p>
              </div>
            </div>

            {/* Google Maps & Waze route buttons */}
            <div className="mt-6 grid grid-cols-1 gap-3 sm:grid-cols-2">
              <a
                href={googleMapsRouteUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-[48px] w-full items-center justify-center gap-2.5 rounded-xl border border-[#D8CEBE] bg-[#F9F7F2] px-4 py-3 text-sm font-semibold text-[#183528] transition-colors duration-150 hover:border-[#183528] hover:bg-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#183528]"
              >
                <GoogleMapsIcon className="h-5 w-5 shrink-0" />
                <span>Rota no Google Maps</span>
              </a>

              <a
                href={wazeRouteUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-[48px] w-full items-center justify-center gap-2.5 rounded-xl border border-[#D8CEBE] bg-[#F9F7F2] px-4 py-3 text-sm font-semibold text-[#183528] transition-colors duration-150 hover:border-[#183528] hover:bg-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#183528]"
              >
                <WazeIcon className="h-5 w-5 shrink-0" />
                <span>Rota no Waze</span>
              </a>
            </div>
          </Reveal>

          {/* Right Google Maps embed */}
          <Reveal delay={0.1} className="lg:col-span-7">
            <div className="overflow-hidden rounded-2xl border border-[#D8CEBE] bg-[#F9F7F2] p-2 sm:p-3">
              <div className="relative aspect-[4/3] w-full overflow-hidden rounded-xl bg-[#E7DEC9] sm:aspect-[16/10]">
                <iframe
                  key={activeCity.id}
                  title={`Mapa de atendimento em ${activeCity.region}`}
                  src={embedUrl}
                  loading="lazy"
                  referrerPolicy="no-referrer-when-downgrade"
                  className="h-full w-full border-0"
                  allowFullScreen
                />
              </div>
              <div className="flex flex-wrap items-center justify-between gap-2 px-2 pt-3 pb-1 text-xs text-[#4B5850]">
                <span>Região de atendimento: {activeCity.region}</span>
                <span>Consultas também no formato on-line</span>
              </div>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
