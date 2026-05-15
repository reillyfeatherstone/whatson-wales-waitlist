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
      className="mx-auto"
    >
      <div className="justify-center flex mx-auto">
        <header className="flex p-5">
          <Logo />
        </header>
      </div>

      <section className="w-full py-20">
        <div className="max-w-2xl mx-auto">
          <h1 className="text-6xl text-foreground font-bold pb-2">Join the Waitlist</h1>

          <div className="max-w-2xl mx-auto pt-4 px-15">
            <h2 className="text-lg text-muted-foreground font-medium pb-5">
              Connecting theatre in Wales with its audiences. Making it effortless to discover
              what's on, and impossible to miss a show worth seeing. <b>Free for everyone.</b>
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
              <FieldGroup className="flex flex-row pt-4">
                <Field>
                  <Input
                    name="email"
                    placeholder="Enter your email address"
                    className="size-12 rounded-sm border border-muted-foreground bg-white text-sm!"
                    disabled={isPending}
                  />
                </Field>
                <Button
                  className="w-40 h-12 text-base rounded-sm"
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
      <p
        style={{
          marginTop: '4rem',
          fontSize: 12,
          color: '#999',
          letterSpacing: '0.06em',
          textTransform: 'uppercase',
        }}
      >
        © What&apos;s On Cymru | Wales
      </p>
    </main>
  )
}
