'use client';

import { useState } from 'react';
import { PageHeading, SubHeading } from '@/components/docs/section-heading';
import {
  Button,
  Field,
  Input,
  PageIntro,
  AppBar,
  CountryPicker,
  OTPInput,
  ResendButton,
} from '@/components/rehal/primitives';
import { PatternTile } from '@/components/rehal/pattern-tile';

// Each specimen renders a live component on a "phone canvas" background
// (var(--neutral-1)) so it previews exactly how it looks inside the app.

export default function ComponentsPage() {
  return (
    <>
      <PageHeading title="Components" />
      <p className="mb-10 text-sm leading-relaxed text-muted-foreground">
        Reusable building blocks composed onto Rehal design tokens. Every
        component reads its colours, fonts, and sizes from the token system,
        so the same React component renders correctly in light and dark
        modes and stays in sync if a designer updates a token.
      </p>

      <SubHeading title="Buttons" />
      <Specimen>
        <div className="flex flex-col gap-3">
          <Button full>Send code</Button>
          <Button full variant="secondary">Restart onboarding</Button>
          <Button full disabled>Send code</Button>
        </div>
      </Specimen>

      <SubHeading title="Inputs" />
      <Specimen>
        <div className="flex flex-col gap-4">
          <Field label="Mobile number">
            <div className="flex gap-2">
              <CountryPicker value="+971" />
              <Input placeholder="50 123 4567" inputMode="tel" />
            </div>
          </Field>
          <Field
            label="Verification code"
            error="That code isn't right. Try again."
          >
            <OTPInputDemo error />
          </Field>
        </div>
      </Specimen>

      <SubHeading title="App bar" />
      <Specimen>
        <AppBar title="Sign in" onBack={() => {}} />
      </Specimen>

      <SubHeading title="Page intro" />
      <Specimen>
        <PageIntro
          title="Enter your mobile number"
          body="We'll text you a 6-digit code to verify it's you."
        />
      </Specimen>

      <SubHeading title="Resend control" />
      <Specimen>
        <div className="flex flex-col gap-6">
          <ResendButton cooldown={42} />
          <ResendButton cooldown={0} />
          <ResendButton cooldown={0} sending />
        </div>
      </Specimen>

      <SubHeading title="Loading tile" />
      <p className="-mt-3 mb-3 text-[13px]" style={{ color: 'var(--text-caption)' }}>
        One tile of the master polyline — full width, embedded into a screen
        as a moving accent. The splash screen pairs the first tile (yellow ·
        pink-noodle) with a huge shimmering wordmark; transition screens
        (returning user, account creation) put the sky tile in the middle
        with a typewriter status message at the bottom.
      </p>
      <div className="mb-12 grid grid-cols-3 gap-3">
        <PatternTile index={0} bg="var(--primary)" noodle="var(--accent-pink)" className="aspect-square rounded-lg" />
        <PatternTile index={1} bg="var(--accent-sky)" noodle="var(--accent-lime)" className="aspect-square rounded-lg" />
        <PatternTile index={5} bg="var(--accent-mint)" noodle="var(--secondary)" className="aspect-square rounded-lg" />
      </div>
    </>
  );
}

function OTPInputDemo({ error }: { error?: boolean }) {
  const [v, setV] = useState<string[]>(['1', '2', '3', '4']);
  return <OTPInput value={v} onChange={setV} error={error} />;
}

function Specimen({ children }: { children: React.ReactNode }) {
  return (
    <div
      className="mb-10 rounded-xl p-6"
      style={{ background: 'var(--neutral-1)', border: '1px solid var(--border-primary)' }}
    >
      {children}
    </div>
  );
}
