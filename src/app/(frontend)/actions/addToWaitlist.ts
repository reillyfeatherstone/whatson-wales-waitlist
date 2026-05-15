'use server'

import { Resend } from 'resend'

// export async function addToWaitlist(email: string) {
//   const resend = new Resend(process.env.SMTP_PASS)

//   const { data, error } = await resend.contacts.create({
//     email: email,
//     segments: [{ id: process.env.WAITLIST_SEGMENT_ID || '' }],
//   })

//   console.log('data id: ' + data?.id)
//   console.log('data obj: ' + data?.object)
//   console.log('error name: ' + error?.name)
//   console.log('error status code: ' + error?.statusCode)
//   console.log('error message: ' + error?.message)
// }

import * as z from 'zod'

const resend = new Resend(process.env.SMTP_PASS)

export type FormState = {
  success?: boolean
  error?: string
  message?: string
}

const formSchema = z.object({
  email: z.email({ message: 'Please enter a valid email address' }),
  userType: z.enum(['audience', 'both', 'creative'], {
    message: 'Please select Audience, Creative or Both',
  }),
})

export type UserType = 'audience' | 'both' | 'creative'

export async function submitWaitlistForm(
  _prevState: FormState,
  formData: FormData,
): Promise<FormState> {
  try {
    const rawData = {
      email: formData.get('email'),
      userType: formData.get('userType'),
    }

    const parsed = formSchema.safeParse(rawData)

    if (!parsed.success) {
      const issues = z.flattenError(parsed.error)

      if (issues.fieldErrors.userType) {
        return {
          success: false,
          error: issues.fieldErrors.userType[0],
        }
      } else if (issues.fieldErrors.email) {
        return {
          success: false,
          error: issues.fieldErrors.email[0],
        }
      } else {
        return {
          success: false,
          error: 'Something went wrong',
        }
      }
    }

    const { error } = await resend.contacts.create({
      email: parsed.data.email,
      segments: [{ id: process.env.WAITLIST_SEGMENT_ID || '' }],
      properties: {
        userType: parsed.data.userType,
      },
    })

    if (error) {
      console.error('Resend error: ' + error)
      return {
        success: false,
        error: 'Failed to add email to waitlist. Please try again.',
      }
    }

    return {
      success: true,
      message: 'Success! You have now joined the waitlist!',
    }
  } catch (e) {
    console.error('Server action error: ' + e)
    return {
      success: false,
      error: 'Something went wrong. Please try again.',
    }
  }
}
