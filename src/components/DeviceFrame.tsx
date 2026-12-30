import type { ComponentType, ReactNode } from 'react';
import type { CaseId, CaseStudy } from '../data/portfolio';
import {
  EKissanScreen,
  FourteenVScreen,
  KounterScreen,
  MagiquipScreen,
  MoqaBrewScreen,
  OmnivaScreen,
  PetMojoScreen,
} from './DeviceScreens';

const screens: Record<CaseId, ComponentType> = {
  magiquip: MagiquipScreen,
  kounter: KounterScreen,
  omniva: OmnivaScreen,
  ekissan: EKissanScreen,
  petmojo: PetMojoScreen,
  moqabrew: MoqaBrewScreen,
  '14vgames': FourteenVScreen,
};

interface DeviceFrameProps {
  study: CaseStudy;
  /** Optional mobile-only screen override (e.g. Info view inside the phone). Desktop never passes this. */
  customScreen?: ReactNode;
  screenKey?: string;
}

export default function DeviceFrame({ study, customScreen, screenKey }: DeviceFrameProps) {
  const Screen = screens[study.id];

  return (
    <div className="device" role="group" aria-label={`Interactive preview: ${study.previewLabel}`}>
      <div className="device-body">
        <span className="device-key device-key-action" aria-hidden="true" />
        <span className="device-key device-key-up" aria-hidden="true" />
        <span className="device-key device-key-down" aria-hidden="true" />
        <span className="device-key device-key-power" aria-hidden="true" />
        <div className="device-glass">
          <div className="device-status" aria-hidden="true">
            <span>9:41</span>
            <span className="device-capsule" />
            <span className="device-battery" />
          </div>
          <div key={screenKey ?? study.id} className="screen">
            {customScreen ?? <Screen />}
          </div>
          <span className="device-home" aria-hidden="true" />
        </div>
      </div>
    </div>
  );
}
