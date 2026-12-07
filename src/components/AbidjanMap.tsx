import {useCallback, useRef, useState} from 'react';
import {
  APIProvider,
  APILoadingStatus,
  AdvancedMarker,
  InfoWindow,
  Map as GoogleMap,
  Pin,
  useAdvancedMarkerRef,
  useApiLoadingStatus,
} from '@vis.gl/react-google-maps';
import {MapPin} from 'lucide-react';
import {COMPANY_INFO} from '../config/company';
import {useLanguage} from '../i18n/LanguageContext';

function AbidjanHubMarker() {
  const [markerRef, marker] = useAdvancedMarkerRef();
  const [infoOpen, setInfoOpen] = useState(true);
  const {t} = useLanguage();

  const handleMarkerClick = useCallback(() => {
    setInfoOpen((prev) => !prev);
  }, []);

  return (
    <>
      <AdvancedMarker
        ref={markerRef}
        position={COMPANY_INFO.abidjanCenter}
        onClick={handleMarkerClick}
        title={COMPANY_INFO.name}
      >
        <Pin background="#D94E0B" borderColor="#0B1F3A" glyphColor="#FFFFFF" scale={1.15} />
      </AdvancedMarker>

      {infoOpen && marker && (
        <InfoWindow anchor={marker} onCloseClick={() => setInfoOpen(false)} maxWidth={250}>
          <div className="p-1 font-sans text-[#0B1F3A]">
            <p className="text-xs font-extrabold tracking-tight">{COMPANY_INFO.name}</p>
            <p className="mt-1 text-xs text-slate-600">{t.meta.companyLocation}</p>
            <p className="mt-1 text-[11px] text-slate-500">{t.meta.addressPlaceholder}</p>
          </div>
        </InfoWindow>
      )}
    </>
  );
}

function MapViewportContent() {
  const status = useApiLoadingStatus();
  const {t} = useLanguage();

  if (status === APILoadingStatus.FAILED || status === APILoadingStatus.AUTH_FAILURE) {
    return (
      <div className="flex h-full w-full flex-col items-center justify-center bg-slate-100 p-6 text-center">
        <MapPin className="h-8 w-8 text-[#C2410C]" aria-hidden="true" />
        <p className="mt-3 text-sm font-bold text-[#0B1F3A]">{t.contact.mapFailedTitle}</p>
        <p className="mt-1 max-w-sm text-xs text-slate-600">{t.contact.mapFailedBody}</p>
      </div>
    );
  }

  return (
    <GoogleMap
      defaultCenter={COMPANY_INFO.abidjanCenter}
      defaultZoom={12}
      mapId="DEMO_MAP_ID"
      gestureHandling="cooperative"
      internalUsageAttributionIds={['gmp_mcp_codeassist_v1_aistudio']}
      style={{width: '100%', height: '100%'}}
    >
      <AbidjanHubMarker />
    </GoogleMap>
  );
}

export function AbidjanMap() {
  const apiKey = import.meta.env.VITE_GOOGLE_MAPS_API_KEY as string | undefined;
  const {lang, t} = useLanguage();
  // Lock APIProvider script language on initial mount so changing UI language never reloads the Maps SDK
  const initialMapLangRef = useRef<string>(lang === 'zh' ? 'zh-CN' : lang);

  if (!apiKey) {
    return (
      <div className="flex h-[380px] w-full flex-col items-center justify-center rounded-xl border border-slate-200 bg-slate-100 p-6 text-center sm:h-[420px]">
        <MapPin className="h-8 w-8 text-[#C2410C]" aria-hidden="true" />
        <p className="mt-3 text-sm font-bold text-[#0B1F3A]">{t.contact.mapMissingKeyTitle}</p>
        <p className="mt-1 max-w-md text-xs leading-relaxed text-slate-600">
          {t.contact.mapMissingKeyBody}
        </p>
      </div>
    );
  }

  return (
    <div className="h-[380px] w-full overflow-hidden rounded-xl border border-slate-200 bg-slate-100 sm:h-[420px]">
      <APIProvider
        apiKey={apiKey}
        libraries={['marker']}
        language={initialMapLangRef.current}
        region="CI"
      >
        <MapViewportContent />
      </APIProvider>
    </div>
  );
}
