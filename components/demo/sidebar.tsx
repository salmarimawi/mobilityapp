// ─── Demo flow data ───────────────────────────────────────────────────────
// Pure data — the sidebar UI lives inside app/demo/page.tsx so it can share
// `active` state with the phone preview.

export type FlowKind = 'ent' | 'scr' | 'err' | 'sys';

export interface FlowNodeShape {
  id: string;
  num: string;
  title: string;
  kind: FlowKind;
  children?: FlowNodeShape[];
}

export interface FlowGroup {
  id: string;
  num: string;
  title: string;
  screens: FlowNodeShape[];
}

export const FLOW_GROUPS: FlowGroup[] = [
  {
    id: 'onboarding',
    num: '1',
    title: 'Onboarding',
    screens: [
      { id: 'splash',  num: '1.1', title: 'Splash',           kind: 'ent' },
      { id: 'restore', num: '1.2', title: 'Returning user',   kind: 'sys' },
      {
        id: 'phone',   num: '1.3', title: 'Phone number',     kind: 'scr',
        children: [
          { id: 'phone-invalid', num: '1.3.1', title: 'Invalid phone', kind: 'err' },
        ],
      },
      {
        id: 'otp',     num: '1.4', title: 'OTP entry',         kind: 'scr',
        children: [
          { id: 'otp-wrong',  num: '1.4.1', title: 'Wrong code',     kind: 'err' },
          { id: 'otp-resend', num: '1.4.2', title: 'Resending code', kind: 'sys' },
        ],
      },
      { id: 'name',   num: '1.5', title: 'Display name',       kind: 'scr' },
      { id: 'create', num: '1.6', title: 'Account creation',   kind: 'sys' },
    ],
  },
];

export const ALL_SCREEN_IDS = FLOW_GROUPS.flatMap((g) =>
  g.screens.flatMap((s) => [s.id, ...(s.children?.map((c) => c.id) ?? [])]),
);
