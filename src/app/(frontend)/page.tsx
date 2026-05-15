'use client'

import Logo from '@/components/Logo'
import { Button } from '@/components/ui/button'
import { Field, FieldGroup } from '@/components/ui/field'
import { Input } from '@/components/ui/input'
import { FormState, submitWaitlistForm, UserType } from '@/app/(frontend)/actions/addToWaitlist'
import { useActionState, useState } from 'react'
import { cn } from '@/lib/utils'

export default function Page() {
  const [currentState, formAction, isPending] = useActionState<FormState, FormData>(
    submitWaitlistForm,
    {},
  )

  const [buttonState, setButton] = useState<UserType | null>(null)
  const selectedButton = 'bg-primary text-white hover:text-white hover:bg-primary'

  return (
    <main
      style={{
        minHeight: '100vh',
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        textAlign: 'center',
      }}
      className="mx-auto px-10"
    >
      <div className="justify-center flex mx-auto">
        <header className="flex p-5">
          <Logo />
        </header>
      </div>

      <section className="w-full pb-20 pt-30">
        <div className="max-w-2xl mx-auto">
          <h1 className="text-4xl sm:text-5xl md:text-6xl text-foreground font-bold pb-2">
            Join the Waitlist
          </h1>

          <div className="max-w-2xl mx-auto pt-4 sm:px-15">
            <h2 className="text-lg text-muted-foreground font-medium pb-5">
              Connecting theatre and audiences across Wales. Making it effortless to discover what's on,
              and impossible to miss a show worth seeing. <b>Free for everyone.</b>
            </h2>
          </div>

          <div className="min-h-25 pt-5">
            <form action={formAction} className="max-w-lg mx-auto">
              <div className="w-full h-12 rounded-sm flex items-center gap-1 p-1 mx-auto bg-gray-200 mt-2">
                <input type="hidden" name="userType" value={buttonState ?? ''} />
                <Button
                  type="button"
                  variant="ghost"
                  className={cn(
                    'flex-1 h-10 rounded-sm text-sm',
                    buttonState === 'audience' && selectedButton,
                  )}
                  onClick={() => setButton('audience')}
                >
                  Audience Member
                </Button>

                <Button
                  type="button"
                  variant="ghost"
                  className={cn(
                    'flex-1 h-10 rounded-sm text-sm',
                    buttonState === 'both' && selectedButton,
                  )}
                  onClick={() => setButton('both')}
                >
                  Both
                </Button>

                <Button
                  type="button"
                  variant="ghost"
                  className={cn(
                    'flex-1 h-10 rounded-sm text-sm',
                    buttonState === 'creative' && selectedButton,
                  )}
                  onClick={() => setButton('creative')}
                >
                  Creative
                </Button>
              </div>
              <FieldGroup className="flex flex-col sm:flex-row pt-4">
                <Field>
                  <Input
                    name="email"
                    placeholder="Enter your email address"
                    className="size-12 rounded-sm border border-muted-foreground bg-white text-sm!"
                    disabled={isPending}
                  />
                </Field>
                <Button
                  className="w-full sm:w-40 h-12 text-base rounded-sm"
                  size="lg"
                  type="submit"
                  disabled={isPending}
                >
                  {isPending ? 'Submitting...' : 'Join Waitlist'}
                </Button>
              </FieldGroup>
              <div className="pt-3 text-left">
                {currentState.success && currentState.message && (
                  <p className="text-sm text-green-600">{currentState.message}</p>
                )}

                {currentState.error && <p className="text-sm text-red-600">{currentState.error}</p>}
              </div>
            </form>
          </div>
        </div>
      </section>

      <div className="w-full flex justify-center mt-10 mb-6">
        <div className="w-75 h-px bg-muted-foreground/20" />
      </div>

      <section className="max-w-5xl w-full mx-auto mt-18 mb-50 space-y-16">
        {/* Mission */}
        <div className="text-center max-w-3xl mx-auto">
          <h2 className="text-2xl sm:text-3xl font-bold mb-6">Our Mission</h2>

          <p className="text-base sm:text-lg text-muted-foreground leading-relaxed">
            To raise the visibility of performance across Wales so no show is overlooked, no matter
            the size of the stage, the names in the cast, or the budget of the show.
            <br />
            <br />
            Connecting audiences and creatives through one simple, unified platform.
          </p>
        </div>

        <div className="w-full flex justify-center mt-35 mb-35">
          <div className="w-75 h-px bg-muted-foreground/20" />
        </div>

        <div className="flex flex-col md:flex-row gap-16 md:gap-20 text-left">
          <div className="flex-1 space-y-4">
            <h2 className="text-2xl sm:text-3xl font-bold">For Creatives</h2>

            <p className="text-base text-muted-foreground leading-relaxed">
              Whether you're performing at a national theatre, or above a pub, it can be difficult
              and expensive to get bums on seats.
            </p>

            <p className="text-base text-muted-foreground leading-relaxed">
              <b>What's On Wales | Cymru</b> is a free platform that helps raise visibility across
              Wales, ensuring every show gets the visibility it deserves. Allowing you to spend more
              of your budget on the work itself.
            </p>
          </div>

          <div className="flex-1 space-y-4">
            <h2 className="text-2xl sm:text-3xl font-bold">For Audiences</h2>

            <p className="text-base text-muted-foreground leading-relaxed">
              Tired of finding out about great shows after they&#39;ve already happened?
            </p>

            <p className="text-base text-muted-foreground leading-relaxed">
              <b>What's On Wales | Cymru</b> helps you discover theatre, performances, and live
              events happening near you—before they sell out or slip by.
            </p>

            <p className="text-base text-muted-foreground leading-relaxed">
              Find what&#39;s on, what&#39;s nearby, and what&#39;s worth seeing. All in one place.
            </p>
          </div>
        </div>
      </section>
      <p
        style={{
          marginTop: '4rem',
          fontSize: 12,
          color: '#999',
          letterSpacing: '0.06em',
          textTransform: 'uppercase',
        }}
        className="h-8"
      >
        © What&apos;s On Cymru | Wales
      </p>
    </main>
  )
}
