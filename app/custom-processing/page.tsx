import { permanentRedirect } from 'next/navigation'

export default function CustomProcessingRedirectPage() {
  permanentRedirect('/oem')
}
