import { EMAIL_CONFIG, INVITE_SUBJECT, INVITE_TEXT, LINK_IN_MESSAGE } from "../constants"

export const isEmail = (value: string) => /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value)

export interface InviteDetails {
  /** The personal invitation link that continues the chain. */
  link: string
  /** Sender's name from their profile, if they set one. */
  fromName: string
  /** How many plantings the chain will have once the sender's is counted. */
  chainLength: number
}

export const inviteMessage = (link: string) =>
  LINK_IN_MESSAGE ? `${INVITE_TEXT}\n\nPlant your seed here: ${link}` : INVITE_TEXT

export async function sendOneEmail(to: string, invite: InviteDetails): Promise<boolean> {
  const controller = new AbortController()
  const timer = window.setTimeout(() => controller.abort(), 10000)
  try {
    const response = await fetch("https://api.emailjs.com/api/v1.0/email/send", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        service_id: EMAIL_CONFIG.serviceId,
        template_id: EMAIL_CONFIG.templateId,
        user_id: EMAIL_CONFIG.publicKey,
        template_params: {
          to_email: to,
          subject: INVITE_SUBJECT,
          message: inviteMessage(invite.link),
          link: invite.link,
          invite_link: invite.link,
          from_name: invite.fromName || "A friend",
          chain_length: String(invite.chainLength),
        },
      }),
      signal: controller.signal,
    })
    return response.ok
  } catch {
    return false
  } finally {
    window.clearTimeout(timer)
  }
}

export const mailtoHref = (recipients: string[], link: string) =>
  `mailto:?bcc=${encodeURIComponent(recipients.join(","))}&subject=${encodeURIComponent(
    INVITE_SUBJECT,
  )}&body=${encodeURIComponent(`${INVITE_TEXT}\n\nPlant your seed here: ${link}`)}`
