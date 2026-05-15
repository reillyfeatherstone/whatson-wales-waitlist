import { Button } from '@/components/ui/button'
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from '@/components/ui/dialog'
import { Field, FieldGroup } from '@/components/ui/field'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'

export default function WaitlistForm() {
  return (
    <Dialog>
      <form>
        <Button size="xl" className="mt-6 hover:cursor-pointer" asChild>
          <DialogTrigger>Join the Waitlist</DialogTrigger>
        </Button>

        <DialogContent className="w-100 rounded-xs p-5">
          <DialogHeader>
            <DialogTitle className="text-xl">Join the Waitlist</DialogTitle>
            {/* <DialogDescription className="text-lg">
              This action cannot be undone. This will permanently delete your account and remove
              your data from our servers.
            </DialogDescription> */}
          </DialogHeader>
          <FieldGroup className="flex flex-row">
            <Field>
              <Input className="h-8 rounded-none border border-muted-foreground" />
            </Field>
            <Button className="w-20 h-8 text-base" size="lg">
              Join
            </Button>
          </FieldGroup>
        </DialogContent>
      </form>
    </Dialog>
  )
}
