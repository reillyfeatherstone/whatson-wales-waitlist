// 'use server'

// import { Resend } from 'resend'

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
